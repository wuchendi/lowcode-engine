import type { ISettingTopEntry } from '@cdlab996/lowcode-designer'
import type { IEventBus } from '@cdlab996/lowcode-engine-core'
import {
  createModuleEventBus,
  wrapWithEventSwitch,
} from '@cdlab996/lowcode-engine-core'
import type {
  GlobalEvent,
  IBaseModelNode,
  IPublicModelNode,
  IPublicTypeComponentAction,
  IPublicTypeComponentSchema,
  IPublicTypeCompositeValue,
  IPublicTypeDisposable,
  IPublicTypeI18nData,
  IPublicTypeNodeData,
  IPublicTypeNodeSchema,
  IPublicTypePageSchema,
  IPublicTypePropsList,
  IPublicTypePropsMap,
  IPublicTypeSlotSchema,
} from '@cdlab996/lowcode-types'
import { IPublicEnumTransformStage } from '@cdlab996/lowcode-types'
import {
  isDOMText,
  isJSExpression,
  isNode,
  isNodeSchema,
} from '@cdlab996/lowcode-utils'
import { computed, shallowReactive, shallowRef, toRaw } from '@vue/reactivity'
import type { ReactElement } from 'react'
import type { IComponentMeta } from '../../component-meta'
import type { NodeRemoveOptions } from '../../types'
import { EDITOR_EVENT } from '../../types'
import { includeSlot, removeSlot } from '../../utils/slot'
import { foreachReverse } from '../../utils/tree'
import type { IDocumentModel } from '../document-model'
import type { IExclusiveGroup } from './exclusive-group'
import { ExclusiveGroup, isExclusiveGroup } from './exclusive-group'
import type { INodeChildren } from './node-children'
import { NodeChildren } from './node-children'

/** The node whose snapshot is being built: other nodes give theirs */
let snapshotting: unknown = null

import type { IProp } from './props/prop'
import type { IProps } from './props/props'
import { getConvertedExtraKey, Props } from './props/props'

export interface NodeStatus {
  locking: boolean
  pseudo: boolean
  inPlaceEditing: boolean
}

export interface IBaseNode extends Node {}

/**
 * Base node
 *
 * [Node Properties]
 *  componentName: Page/Block/Component
 *  props
 *  children
 *
 * [Directives]
 *  loop
 *  loopArgs
 *  condition
 *  ------- addition support -----
 *  conditionGroup use for condition, for exclusive
 *  title          display on outline
 *  ignored        ignore this node will not publish to render, but will store
 *  isLocked       can not select/hover/ item on canvas and outline
 *  hidden         not visible on canvas
 *  slotArgs       like loopArgs, for slot node
 *
 * Root container node
 *
 * [Node Properties]
 *  componentName: Page/Block/Component
 *  props
 *  children
 *
 * [Root Container Extra Properties]
 *  fileName
 *  meta
 *  state
 *  defaultProps
 *  dataSource
 *  lifeCycles
 *  methods
 *  css
 *
 * [Directives **not used**]
 *  loop
 *  loopArgs
 *  condition
 *  ------- future support -----
 *  conditionGroup
 *  title
 *  ignored
 *  isLocked
 *  hidden
 */
export class Node<Schema extends IPublicTypeNodeSchema = IPublicTypeNodeSchema>
  implements
    Omit<
      IBaseModelNode<
        IDocumentModel,
        IBaseNode,
        INodeChildren,
        IComponentMeta,
        ISettingTopEntry,
        IProps,
        IProp,
        IExclusiveGroup
      >,
      | 'isRoot'
      | 'isPage'
      | 'isComponent'
      | 'isModal'
      | 'isSlot'
      | 'isParental'
      | 'isLeaf'
      | 'settingEntry'
      // Does not exist in the internal node model
      | 'getExtraPropValue'
      | 'setExtraPropValue'
      | 'exportSchema'
      | 'visible'
      | 'importSchema'
      // The internal and external implementations differ
      | 'isContainer'
      | 'isEmpty'
    >
{
  private emitter: IEventBus

  /**
   * Is a node instance
   */
  readonly isNode = true

  /**
   * Node id
   */
  readonly id: string

  /**
   * Node component type
   * Special nodes:
   *  * Page: page
   *  * Block: block
   *  * Component: component
   *  * Fragment: fragment node, no props, has directives
   *  * Leaf: text or expression node, no props, no directives?
   *  * Slot: slot node, no props, regular children, has slotArgs, has directives
   */
  readonly componentName: string

  /**
   * Props abstraction
   */
  props: IProps

  protected _children?: INodeChildren

  private readonly _parent = shallowRef<INode | null>(null)
  /**
   * Parent node
   */
  get parent(): INode | null {
    return this._parent.value
  }

  /**
   * Children of the current node
   */
  get children(): INodeChildren | null {
    return this._children || null
  }

  /**
   * Depth of the current node
   */
  get zLevel(): number {
    if (this._parent.value) {
      return this._parent.value.zLevel + 1
    }
    return 0
  }

  get title(): string | IPublicTypeI18nData | ReactElement {
    let t = this.getExtraProp('title')
    // TODO: this branch is unreachable for now
    // if (!t && this.componentMeta.descriptor) {
    //   t = this.getProp(this.componentMeta.descriptor, false);
    // }
    if (t) {
      const v = t.getAsString()
      if (v) {
        return v
      }
    }
    return this.componentMeta.title
  }

  get icon() {
    return this.componentMeta.icon
  }

  isInited = false

  _settingEntry?: ISettingTopEntry

  get settingEntry(): ISettingTopEntry {
    if (this._settingEntry) return this._settingEntry
    this._settingEntry = this.document.designer.createSettingEntry([this])
    return this._settingEntry
  }

  private _isRGLContainer = false

  set isRGLContainer(status: boolean) {
    this._isRGLContainer = status
  }

  get isRGLContainer(): boolean {
    return !!this._isRGLContainer
  }

  set isRGLContainerNode(status: boolean) {
    this._isRGLContainer = status
  }

  get isRGLContainerNode(): boolean {
    return !!this._isRGLContainer
  }

  get isEmptyNode() {
    return this.isEmpty()
  }

  private _slotFor?: IProp | null | undefined = null

  readonly _slots: INode[] = shallowReactive([])

  get slots(): INode[] {
    return this._slots
  }

  /* istanbul ignore next */
  private readonly _conditionGroup = shallowRef<IExclusiveGroup | null>(null)
  /* istanbul ignore next */
  get conditionGroup(): IExclusiveGroup | null {
    return this._conditionGroup.value
  }

  private purged = false

  /**
   * Whether it has been destroyed
   */
  get isPurged() {
    return this.purged
  }

  private purging: boolean = false

  /**
   * Whether it is being destroyed
   */
  get isPurging() {
    return this.purging
  }

  readonly status: NodeStatus = shallowReactive({
    inPlaceEditing: false,
    locking: false,
    pseudo: false,
  })

  constructor(
    readonly document: IDocumentModel,
    nodeSchema: Schema,
  ) {
    const { componentName, id, children, props, ...extras } = nodeSchema
    this.id = document.nextId(id)
    this.componentName = componentName
    if (this.componentName === 'Leaf') {
      this.props = new Props(this, {
        children:
          isDOMText(children) || isJSExpression(children) ? children : '',
      })
    } else {
      this.props = new Props(this, props, extras)
      this._children = new NodeChildren(
        this as INode,
        this.initialChildren(children),
      )
      this._children.internalInitParent()
      this.props.merge(
        this.upgradeProps(this.initProps(props || {})),
        this.upgradeProps(extras),
      )
    }

    this.initBuiltinProps()

    this.isInited = true
    this.emitter = createModuleEventBus('Node')
    const { editor } = this.document.designer
    this.onVisibleChange((visible: boolean) => {
      editor?.eventBus.emit(EDITOR_EVENT.NODE_VISIBLE_CHANGE, this, visible)
    })
    this.onChildrenChange((info?: { type: string; node: INode }) => {
      editor?.eventBus.emit(EDITOR_EVENT.NODE_CHILDREN_CHANGE, {
        type: info?.type,
        node: this,
      })
    })
  }

  /**
   * Initialize the built-in props during node initialization to avoid repeatedly constructing instances, which would run reactions multiple times
   */
  private initBuiltinProps() {
    this.props.has(getConvertedExtraKey('hidden')) ||
      this.props.add(false, getConvertedExtraKey('hidden'))
    this.props.has(getConvertedExtraKey('title')) ||
      this.props.add('', getConvertedExtraKey('title'))
    this.props.has(getConvertedExtraKey('isLocked')) ||
      this.props.add(false, getConvertedExtraKey('isLocked'))
    this.props.has(getConvertedExtraKey('condition')) ||
      this.props.add(true, getConvertedExtraKey('condition'))
    this.props.has(getConvertedExtraKey('conditionGroup')) ||
      this.props.add('', getConvertedExtraKey('conditionGroup'))
    this.props.has(getConvertedExtraKey('loop')) ||
      this.props.add(undefined, getConvertedExtraKey('loop'))
  }

  private initProps(props: any): any {
    return this.document.designer.transformProps(
      props,
      this,
      IPublicEnumTransformStage.Init,
    )
  }

  private upgradeProps(props: any): any {
    return this.document.designer.transformProps(
      props,
      this,
      IPublicEnumTransformStage.Upgrade,
    )
  }

  private initialChildren(
    children: IPublicTypeNodeData | IPublicTypeNodeData[] | undefined,
  ): IPublicTypeNodeData[] {
    const { initialChildren } = this.componentMeta.advanced

    if (children == null) {
      if (initialChildren) {
        if (typeof initialChildren === 'function') {
          return initialChildren(this.internalToShellNode()!) || []
        }
        return initialChildren
      }
      return []
    }

    if (Array.isArray(children)) {
      return children
    }

    return [children]
  }

  isContainer(): boolean {
    return this.isContainerNode
  }

  get isContainerNode(): boolean {
    return this.isParentalNode && this.componentMeta.isContainer
  }

  isModal(): boolean {
    return this.isModalNode
  }

  get isModalNode(): boolean {
    return this.componentMeta.isModal
  }

  isRoot(): boolean {
    return this.isRootNode
  }

  get isRootNode(): boolean {
    return this.document.rootNode === (this as any)
  }

  isPage(): boolean {
    return this.isPageNode
  }

  get isPageNode(): boolean {
    return this.isRootNode && this.componentName === 'Page'
  }

  isComponent(): boolean {
    return this.isComponentNode
  }

  get isComponentNode(): boolean {
    return this.isRootNode && this.componentName === 'Component'
  }

  isSlot(): boolean {
    return this.isSlotNode
  }

  get isSlotNode(): boolean {
    return this._slotFor != null && this.componentName === 'Slot'
  }

  /**
   * Whether it is a parental node
   */
  isParental(): boolean {
    return this.isParentalNode
  }

  get isParentalNode(): boolean {
    return !this.isLeafNode
  }

  /**
   * Leaf node, whose content is usually text or an expression
   */
  isLeaf(): boolean {
    return this.isLeafNode
  }
  get isLeafNode(): boolean {
    return this.componentName === 'Leaf'
  }

  internalSetWillPurge() {
    this.internalSetParent(null)
    this.document.addWillPurge(this)
  }

  didDropIn(dragment: INode) {
    const { callbacks } = this.componentMeta.advanced
    if (callbacks?.onNodeAdd) {
      const cbThis = this.internalToShellNode()
      callbacks?.onNodeAdd.call(cbThis, dragment.internalToShellNode(), cbThis)
    }
    if (this._parent.value) {
      this._parent.value.didDropIn(dragment)
    }
  }

  didDropOut(dragment: INode) {
    const { callbacks } = this.componentMeta.advanced
    if (callbacks?.onNodeRemove) {
      const cbThis = this.internalToShellNode()
      callbacks?.onNodeRemove.call(
        cbThis,
        dragment.internalToShellNode(),
        cbThis,
      )
    }
    if (this._parent.value) {
      this._parent.value.didDropOut(dragment)
    }
  }

  /**
   * Internal method, do not use
   * @param useMutator whether to trigger the linkage logic
   */
  internalSetParent(parent: INode | null, useMutator = false) {
    if (this._parent.value === parent) {
      return
    }

    // Break the old parent-child relation without actually deleting the node
    if (this._parent.value) {
      if (this.isSlot()) {
        this._parent.value.unlinkSlot(this)
      } else {
        this._parent.value.children?.unlinkChild(this)
      }
    }
    if (useMutator) {
      this._parent.value?.didDropOut(this)
    }
    if (parent) {
      // Establish the new parent-child relation. Note: when parent is null it is not assigned, because events such as subtreeModified may need the node's parent-child relation from before removal
      this._parent.value = parent
      this.document.removeWillPurge(this)
      /* istanbul ignore next */
      if (!this.conditionGroup) {
        // initial conditionGroup
        const grp = this.getExtraProp('conditionGroup', false)?.getAsString()
        if (grp) {
          this.setConditionGroup(grp)
        }
      }

      if (useMutator) {
        parent.didDropIn(this)
      }
    }
  }

  internalSetSlotFor(slotFor: IProp | null | undefined) {
    this._slotFor = slotFor
  }

  internalToShellNode(): IPublicModelNode | null {
    return this.document.designer.shellModelFactory.createNode(this)
  }

  /**
   * Related props
   */
  get slotFor(): IProp | null | undefined {
    return this._slotFor
  }

  /**
   * Remove the current node
   */
  remove(
    useMutator = true,
    purge = true,
    options: NodeRemoveOptions = { suppressRemoveEvent: false },
  ) {
    if (this.parent) {
      if (!options.suppressRemoveEvent) {
        this.document.designer.editor?.eventBus.emit('node.remove.topLevel', {
          node: this,
          index: this.parent?.children?.indexOf(this),
        })
      }
      if (this.isSlot()) {
        this.parent.removeSlot(this)
        this.parent.children?.internalDelete(this, purge, useMutator, {
          suppressRemoveEvent: true,
        })
      } else {
        this.parent.children?.internalDelete(this, purge, useMutator, {
          suppressRemoveEvent: true,
        })
      }
    }
  }

  /**
   * Lock the current node
   */
  lock(flag = true) {
    this.setExtraProp('isLocked', flag)
  }

  /**
   * Get the lock state of the current node
   */
  get isLocked(): boolean {
    return !!this.getExtraProp('isLocked')?.getValue()
  }

  canSelect(): boolean {
    const onSelectHook = this.componentMeta?.advanced?.callbacks?.onSelectHook
    const canSelect =
      typeof onSelectHook === 'function'
        ? onSelectHook(this.internalToShellNode()!)
        : true
    return canSelect
  }

  /**
   * Select the current node
   */
  select() {
    this.document.selection.select(this.id)
  }

  /**
   * Hover highlight
   */
  hover(flag = true) {
    if (flag) {
      this.document.designer.detecting.capture(this)
    } else {
      this.document.designer.detecting.release(this)
    }
  }

  /**
   * Node component meta
   */
  get componentMeta(): IComponentMeta {
    return this.document.getComponentMeta(this.componentName)
  }

  get propsData(): IPublicTypePropsMap | IPublicTypePropsList | null {
    if (!this.isParental() || this.componentName === 'Fragment') {
      return null
    }
    return this.props.export(IPublicEnumTransformStage.Serilize).props || null
  }

  hasSlots() {
    return this._slots.length > 0
  }

  /* istanbul ignore next */
  setConditionGroup(grp: IExclusiveGroup | string | null) {
    let _grp: IExclusiveGroup | null = null
    if (!grp) {
      this.getExtraProp('conditionGroup', false)?.remove()
      if (this._conditionGroup.value) {
        this._conditionGroup.value.remove(this)
        this._conditionGroup.value = null
      }
      return
    }
    if (!isExclusiveGroup(grp)) {
      if (this.prevSibling?.conditionGroup?.name === grp) {
        _grp = this.prevSibling.conditionGroup
      } else if (this.nextSibling?.conditionGroup?.name === grp) {
        _grp = this.nextSibling.conditionGroup
      } else if (typeof grp === 'string') {
        _grp = new ExclusiveGroup(grp)
      }
    }
    if (_grp && this._conditionGroup.value !== _grp) {
      this.getExtraProp('conditionGroup', true)?.setValue(_grp.name)
      if (this._conditionGroup.value) {
        this._conditionGroup.value.remove(this)
      }
      this._conditionGroup.value = _grp
      _grp?.add(this)
    }
  }

  /* istanbul ignore next */
  isConditionalVisible(): boolean | undefined {
    return this._conditionGroup.value?.isVisible(this)
  }

  /* istanbul ignore next */
  setConditionalVisible() {
    this._conditionGroup.value?.setVisible(this)
  }

  hasCondition() {
    const v = this.getExtraProp('condition', false)?.getValue()
    return v != null && v !== '' && v !== true
  }

  /**
   * has loop when 1. loop is validArray with length > 1 ; OR  2. loop is variable object
   * @return boolean, has loop config or not
   */
  hasLoop() {
    const value = this.getExtraProp('loop', false)?.getValue()
    if (value === undefined || value === null) {
      return false
    }

    if (Array.isArray(value)) {
      return true
    }
    if (isJSExpression(value)) {
      return true
    }
    return false
  }

  /* istanbul ignore next */
  wrapWith(schema: Schema) {
    const wrappedNode = this.replaceWith({
      ...schema,
      children: [this.export()],
    })
    return wrappedNode.children!.get(0)
  }

  replaceWith(schema: Schema, migrate = false): any {
    // reuse the same id? or replaceSelection
    schema = Object.assign({}, migrate ? this.export() : {}, schema)
    return this.parent?.replaceChild(this, schema)
  }

  /**
   * Replace a child node
   *
   * @param {INode} node
   * @param {object} data
   */
  replaceChild(node: INode, data: any): INode | null {
    if (this.children?.has(node)) {
      const selected = this.document.selection.has(node.id)

      // biome-ignore lint/performance/noDelete: the key must be absent, not undefined
      delete data.id
      const newNode = this.document.createNode(data)

      if (!isNode(newNode)) {
        return null
      }

      this.insertBefore(newNode, node, false)
      node.remove(false)

      if (selected) {
        this.document.selection.select(newNode.id)
      }
      return newNode
    }
    return node
  }

  setVisible(flag: boolean): void {
    this.getExtraProp('hidden')?.setValue(!flag)
    this.emitter.emit('visibleChange', flag)
  }

  getVisible(): boolean {
    return !this.getExtraProp('hidden')?.getValue()
  }

  onVisibleChange(func: (flag: boolean) => any): () => void {
    const wrappedFunc = wrapWithEventSwitch(func)
    this.emitter.on('visibleChange', wrappedFunc)
    return () => {
      this.emitter.removeListener('visibleChange', wrappedFunc)
    }
  }

  getProp(path: string, createIfNone = true): IProp | null {
    return this.props.query(path, createIfNone) || null
  }

  getExtraProp(key: string, createIfNone = true): IProp | null {
    return this.props.get(getConvertedExtraKey(key), createIfNone) || null
  }

  setExtraProp(key: string, value: IPublicTypeCompositeValue) {
    this.getProp(getConvertedExtraKey(key), true)?.setValue(value)
  }

  /**
   * Get a single prop value
   */
  getPropValue(path: string): any {
    return this.getProp(path, false)?.value
  }

  /**
   * Set a single prop value
   */
  setPropValue(path: string, value: any) {
    this.getProp(path, true)!.setValue(value)
  }

  /**
   * Clear the set value
   */
  clearPropValue(path: string): void {
    this.getProp(path, false)?.unset()
  }

  /**
   * Set multiple prop values, merging with the existing ones
   */
  mergeProps(props: IPublicTypePropsMap) {
    this.props.merge(props)
  }

  /**
   * Set multiple prop values, replacing the existing ones
   */
  setProps(props?: IPublicTypePropsMap | IPublicTypePropsList | Props | null) {
    if (props instanceof Props) {
      this.props = props
      return
    }
    this.props.import(props)
  }

  /**
   * Get the node's index in its parent container
   */
  get index(): number | undefined {
    if (!this.parent) {
      return -1
    }
    return this.parent.children?.indexOf(this)
  }

  /**
   * Get the next sibling node
   */
  get nextSibling(): INode | null | undefined {
    if (!this.parent) {
      return null
    }
    const { index } = this
    if (typeof index !== 'number') {
      return null
    }
    if (index < 0) {
      return null
    }
    return this.parent.children?.get(index + 1)
  }

  /**
   * Get the previous sibling node
   */
  get prevSibling(): INode | null | undefined {
    if (!this.parent) {
      return null
    }
    const { index } = this
    if (typeof index !== 'number') {
      return null
    }
    if (index < 1) {
      return null
    }
    return this.parent.children?.get(index - 1)
  }

  /**
   * Get the node schema structure conforming to the building protocol
   */
  get schema(): Schema {
    return this.export(IPublicEnumTransformStage.Save)
  }

  set schema(data: Schema) {
    this.import(data)
  }

  import(data: Schema, checkId = false) {
    const { componentName, id, children, props, ...extras } = data
    if (this.isSlot()) {
      foreachReverse(
        this.children!,
        (subNode: INode) => {
          subNode.remove(true, true)
        },
        (iterable, idx) => (iterable as INodeChildren).get(idx),
      )
    }
    if (this.isParental()) {
      this.props.import(props, extras)
      this._children?.import(children, checkId)
    } else {
      this.props
        .get('children', true)!
        .setValue(
          isDOMText(children) || isJSExpression(children) ? children : '',
        )
    }
  }

  toData() {
    return this.export()
  }

  private readonly _snapshot = computed(() => {
    const outer = snapshotting
    snapshotting = this
    try {
      return this.export(IPublicEnumTransformStage.Serilize)
    } finally {
      snapshotting = outer
    }
  })

  /**
   * The serialized schema, built from the snapshots of the children and
   * slots: an edit rebuilds the snapshots of the node and its ancestors only.
   * It is shared with the history and must not be mutated.
   */
  get snapshot(): IPublicTypeNodeSchema {
    return this._snapshot.value
  }

  /**
   * Export the schema
   */
  export<T = IPublicTypeNodeSchema>(
    stage: IPublicEnumTransformStage = IPublicEnumTransformStage.Save,
    options: any = {},
  ): T {
    if (
      snapshotting &&
      stage === IPublicEnumTransformStage.Serilize &&
      snapshotting !== toRaw(this)
    ) {
      return this.snapshot as T
    }
    const baseSchema: any = {
      componentName: this.componentName,
    }

    if (stage !== IPublicEnumTransformStage.Clone) {
      baseSchema.id = this.id
    }
    if (stage === IPublicEnumTransformStage.Render) {
      baseSchema.docId = this.document.id
    }

    if (this.isLeaf()) {
      if (!options.bypassChildren) {
        baseSchema.children = this.props.get('children')?.export(stage)
      }
      return baseSchema
    }

    const { props = {}, extras } = this.props.export(stage) || {}
    const _extras_: { [key: string]: any } = {
      ...extras,
    }

    const schema: any = {
      ...baseSchema,
      props: this.document.designer.transformProps(props, this, stage),
      ...this.document.designer.transformProps(_extras_, this, stage),
    }

    if (
      this.isParental() &&
      this.children &&
      this.children.size > 0 &&
      !options.bypassChildren
    ) {
      schema.children = this.children.export(stage)
    }

    return schema
  }

  /**
   * Check whether it contains a specific node
   */
  contains(node: INode): boolean {
    return contains(this, node)
  }

  /**
   * Get the ancestor node at a specific depth
   */
  getZLevelTop(zLevel: number): INode | null {
    return getZLevelTop(this, zLevel)
  }

  /**
   * Compare the position relative to another node
   *
   *  16 thisNode contains otherNode
   *  8  thisNode contained_by otherNode
   *  2  thisNode before or after otherNode
   *  0  thisNode same as otherNode
   */
  comparePosition(otherNode: INode): PositionNO {
    return comparePosition(this, otherNode)
  }

  unlinkSlot(slotNode: INode) {
    const i = this._slots.indexOf(slotNode)
    if (i < 0) {
      return false
    }
    this._slots.splice(i, 1)
  }

  /**
   * Remove a Slot node
   */
  removeSlot(slotNode: INode): boolean {
    const i = this._slots.indexOf(slotNode)
    if (i < 0) {
      return false
    }
    this._slots.splice(i, 1)
    return true
  }

  addSlot(slotNode: INode) {
    const slotName = slotNode?.getExtraProp('name')?.getAsString()
    // Among all slots of a component, slots with the same slotName should be unique
    if (includeSlot(this, slotName)) {
      removeSlot(this, slotName)
    }
    slotNode.internalSetParent(this as INode, true)
    this._slots.push(slotNode)
  }

  /**
   * Whether the component of the current node is registered and available
   */
  isValidComponent() {
    const allComponents = this.document?.designer?.componentsMap
    if (allComponents && allComponents[this.componentName]) {
      return true
    }
    return false
  }

  /**
   * Delete a node
   * @param node
   */
  removeChild(node: INode) {
    this.children?.delete(node)
  }

  /**
   * Destroy
   */
  purge() {
    if (this.purged) {
      return
    }
    this.purged = true
    this.document?.designer?.detecting?.release(this)
    this.props.purge()
    this.settingEntry?.purge()
    this.children?.purge()
    this._settingEntry = undefined
  }

  internalPurgeStart() {
    this.purging = true
  }

  /**
   * Whether an action can be performed
   */
  canPerformAction(actionName: string): boolean {
    const availableActions =
      this.componentMeta?.availableActions
        ?.filter((action: IPublicTypeComponentAction) => {
          const { condition } = action
          return typeof condition === 'function'
            ? condition(this) !== false
            : condition !== false
        })
        .map((action: IPublicTypeComponentAction) => action.name) || []

    return availableActions.indexOf(actionName) >= 0
  }

  // ======= compatible apis ====
  isEmpty(): boolean {
    return this.children ? this.children.isEmpty() : true
  }

  getChildren() {
    return this.children
  }

  getComponentName() {
    return this.componentName
  }

  insert(node: INode, ref?: INode, useMutator = true) {
    this.insertAfter(node, ref, useMutator)
  }

  insertBefore(node: INode, ref?: INode, useMutator = true) {
    const nodeInstance = ensureNode(node, this.document)
    this.children?.internalInsert(
      nodeInstance,
      ref ? ref.index : null,
      useMutator,
    )
  }

  insertAfter(node: any, ref?: INode, useMutator = true) {
    const nodeInstance = ensureNode(node, this.document)
    this.children?.internalInsert(
      nodeInstance,
      ref ? (ref.index || 0) + 1 : null,
      useMutator,
    )
  }

  getParent() {
    return this.parent
  }

  getId() {
    return this.id
  }

  getIndex() {
    return this.index
  }

  getNode() {
    return this
  }

  getRoot() {
    return this.document.rootNode
  }

  getProps() {
    return this.props
  }

  onChildrenChange(
    fn: (param?: { type: string; node: INode }) => void,
  ): IPublicTypeDisposable | undefined {
    const wrappedFunc = wrapWithEventSwitch(fn)
    return this.children?.onChange(wrappedFunc)
  }

  mergeChildren(
    remover: (node: INode, idx: number) => any,
    adder: (children: INode[]) => IPublicTypeNodeData[] | null,
    sorter: (firstNode: INode, secondNode: INode) => any,
  ) {
    this.children?.mergeChildren(remover, adder, sorter)
  }

  getDOMNode(): any {
    const instance = this.document.simulator?.getComponentInstances(this)?.[0]
    if (!instance) {
      return
    }
    return this.document.simulator?.findDOMNodes(instance)?.[0]
  }

  /**
   * Get tile-related info
   */
  getRGL(): {
    isContainerNode: boolean
    isEmptyNode: boolean
    isRGLContainerNode: boolean
    isRGLNode: boolean
    isRGL: boolean
    rglNode: Node | null
  } {
    const isContainerNode = this.isContainer()
    const isEmptyNode = this.isEmpty()
    const isRGLContainerNode = this.isRGLContainer
    const isRGLNode = this.getParent()?.isRGLContainer as boolean
    const isRGL =
      isRGLContainerNode || (isRGLNode && (!isContainerNode || !isEmptyNode))
    let rglNode = isRGLContainerNode ? this : isRGL ? this?.getParent() : null
    return {
      isContainerNode,
      isEmptyNode,
      isRGLContainerNode,
      isRGLNode,
      isRGL,
      rglNode,
    }
  }

  getRect(): DOMRect | null {
    if (this.isRoot()) {
      return this.document.simulator?.viewport.contentBounds || null
    }
    return this.document.simulator?.computeRect(this) || null
  }

  getIcon() {
    return this.icon
  }

  toString() {
    return this.id
  }

  emitPropChange(val: IPublicTypePropChangeOptions) {
    this.emitter?.emit('propChange', val)
  }

  onPropChange(
    func: (info: IPublicTypePropChangeOptions) => void,
  ): IPublicTypeDisposable {
    const wrappedFunc = wrapWithEventSwitch(func)
    this.emitter.on('propChange', wrappedFunc)
    return () => {
      this.emitter.removeListener('propChange', wrappedFunc)
    }
  }
}

function ensureNode(node: any, document: IDocumentModel): INode {
  let nodeInstance = node
  if (!isNode(node)) {
    if (node.getComponentName) {
      nodeInstance = document.createNode({
        componentName: node.getComponentName(),
      })
    } else {
      nodeInstance = document.createNode(node)
    }
  }
  return nodeInstance
}

export interface LeafNode extends Node {
  readonly children: null
}

export type IPublicTypePropChangeOptions = Omit<
  GlobalEvent.Node.Prop.ChangeOptions,
  'node'
>

export interface ISlotNode extends Node<IPublicTypeSlotSchema> {}
export interface IPageNode extends Node<IPublicTypePageSchema> {}
export interface IComponentNode extends Node<IPublicTypeComponentSchema> {}
export interface IRootNode
  extends Node<IPublicTypePageSchema | IPublicTypeComponentSchema> {}
export interface INode
  extends Node<
    | IPublicTypePageSchema
    | IPublicTypeSlotSchema
    | IPublicTypeComponentSchema
    | IPublicTypeNodeSchema
  > {}

export function isRootNode(node: INode): node is IRootNode {
  return node && node.isRootNode
}

export function isLowCodeComponent(node: INode): node is IComponentNode {
  return node.componentMeta?.getMetadata().devMode === 'lowCode'
}

export function getZLevelTop(child: INode, zLevel: number): INode | null {
  let l = child.zLevel
  if (l < zLevel || zLevel < 0) {
    return null
  }
  if (l === zLevel) {
    return child
  }
  let r: any = child
  while (r && l-- > zLevel) {
    r = r.parent
  }
  return r
}

/**
 * Test whether one node contains another
 * @param node1 the parent node to test
 * @param node2 the node tested for containment
 * @returns whether it contains it
 */
export function contains(node1: INode, node2: INode): boolean {
  if (node1 === node2) {
    return true
  }

  if (!node1.isParentalNode || !node2.parent) {
    return false
  }

  const p = getZLevelTop(node2, node1.zLevel)
  if (!p) {
    return false
  }

  return node1 === p
}

// 16 node1 contains node2
// 8  node1 contained_by node2
// 2  node1 before or after node2
// 0  node1 same as node2
export enum PositionNO {
  Contains = 16,
  ContainedBy = 8,
  BeforeOrAfter = 2,
  TheSame = 0,
}
export function comparePosition(node1: INode, node2: INode): PositionNO {
  if (node1 === node2) {
    return PositionNO.TheSame
  }
  const l1 = node1.zLevel
  const l2 = node2.zLevel
  if (l1 === l2) {
    return PositionNO.BeforeOrAfter
  }

  let p: any
  if (l1 < l2) {
    p = getZLevelTop(node2, l1)
    if (p && p === node1) {
      return PositionNO.Contains
    }
    return PositionNO.BeforeOrAfter
  }

  p = getZLevelTop(node1, l2)
  if (p && p === node2) {
    return PositionNO.ContainedBy
  }

  return PositionNO.BeforeOrAfter
}

export function insertChild(
  container: INode,
  thing: INode | IPublicTypeNodeData,
  at?: number | null,
  copy?: boolean,
): INode | null {
  let node: INode | null | IRootNode | undefined
  let nodeSchema: IPublicTypeNodeSchema
  if (isNode<INode>(thing) && (copy || thing.isSlot())) {
    nodeSchema = thing.export(IPublicEnumTransformStage.Clone)
    node = container.document?.createNode(nodeSchema)
  } else if (isNode<INode>(thing)) {
    node = thing
  } else if (isNodeSchema(thing) || isDOMText(thing) || isJSExpression(thing)) {
    // text and expressions become a Leaf node
    node = container.document?.createNode(thing)
  }

  if (isNode<INode>(node)) {
    container.children?.insert(node, at)
    return node
  }

  return null
}

export function insertChildren(
  container: INode,
  nodes: INode[] | IPublicTypeNodeData[] | IPublicModelNode[],
  at?: number | null,
  copy?: boolean,
): INode[] {
  let index = at
  let node: any
  const results: INode[] = []
  // eslint-disable-next-line no-cond-assign
  while ((node = nodes.pop())) {
    node = insertChild(container, node, index, copy)
    results.push(node)
    index = node.index
  }
  return results
}
