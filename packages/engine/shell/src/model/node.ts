import type {
  IDocumentModel as InnerDocumentModel,
  INode as InnerNode,
} from '@cdlab996/lowcode-designer'
import type {
  IPublicModelComponentMeta,
  IPublicModelDocumentModel,
  IPublicModelExclusiveGroup,
  IPublicModelNode,
  IPublicModelNodeChildren,
  IPublicModelProp,
  IPublicModelProps,
  IPublicModelSettingTopEntry,
  IPublicTypeCompositeValue,
  IPublicTypeI18nData,
  IPublicTypeIconType,
  IPublicTypeNodeSchema,
  IPublicTypePropsList,
  IPublicTypePropsMap,
} from '@cdlab996/lowcode-types'
import { IPublicEnumTransformStage } from '@cdlab996/lowcode-types'
import type { ReactElement } from 'react'
import { documentSymbol, nodeSymbol } from '../symbols'
import { ComponentMeta as ShellComponentMeta } from './component-meta'
import { ConditionGroup } from './condition-group'
import { DocumentModel as ShellDocumentModel } from './document-model'
import { NodeChildren as ShellNodeChildren } from './node-children'
import { Prop as ShellProp } from './prop'
import { Props as ShellProps } from './props'
import { SettingTopEntry as ShellSettingTopEntry } from './setting-top-entry'

const shellNodeSymbol = Symbol('shellNodeSymbol')

function isShellNode(node: any): node is IPublicModelNode {
  return node[shellNodeSymbol]
}

export class Node implements IPublicModelNode {
  private readonly [documentSymbol]: InnerDocumentModel | null
  private readonly [nodeSymbol]: InnerNode

  private _id: string

  /**
   * Node id
   */
  get id() {
    return this._id
  }

  /**
   * set id
   */
  set id(id: string) {
    this._id = id
  }

  /**
   * Node title
   */
  get title(): string | IPublicTypeI18nData | ReactElement {
    return this[nodeSymbol].title
  }

  /**
   * Whether this is a container node
   */
  get isContainerNode(): boolean {
    return this[nodeSymbol].isContainerNode
  }

  /**
   * Whether this is the root node
   */
  get isRootNode(): boolean {
    return this[nodeSymbol].isRootNode
  }

  /**
   * Whether this is an empty node (no children, or empty children)
   */
  get isEmptyNode(): boolean {
    return this[nodeSymbol].isEmptyNode
  }

  /**
   * Whether this is a Page node
   */
  get isPageNode(): boolean {
    return this[nodeSymbol].isPageNode
  }

  /**
   * Whether this is a Component node
   */
  get isComponentNode(): boolean {
    return this[nodeSymbol].isComponentNode
  }

  /**
   * Whether this is a modal node
   */
  get isModalNode(): boolean {
    return this[nodeSymbol].isModalNode
  }

  /**
   * Whether this is a slot node
   */
  get isSlotNode(): boolean {
    return this[nodeSymbol].isSlotNode
  }

  /**
   * Whether this is a parental / branch node
   */
  get isParentalNode(): boolean {
    return this[nodeSymbol].isParentalNode
  }

  /**
   * Whether this is a leaf node
   */
  get isLeafNode(): boolean {
    return this[nodeSymbol].isLeafNode
  }

  /**
   * judge if it is a node or not
   */
  readonly isNode = true

  /**
   * Get the lock state of the node
   */
  get isLocked(): boolean {
    return this[nodeSymbol].isLocked
  }

  /**
   * Index
   */
  get index() {
    return this[nodeSymbol].index
  }

  /**
   * Icon
   */
  get icon(): IPublicTypeIconType {
    return this[nodeSymbol].icon
  }

  /**
   * Depth of the node in the tree; the root has depth 0
   */
  get zLevel(): number {
    return this[nodeSymbol].zLevel
  }

  /**
   * Node componentName
   */
  get componentName(): string {
    return this[nodeSymbol].componentName
  }

  /**
   * Component metadata of the node
   */
  get componentMeta(): IPublicModelComponentMeta | null {
    return ShellComponentMeta.create(this[nodeSymbol].componentMeta)
  }

  /**
   * Get the document model the node belongs to
   * @returns
   */
  get document(): IPublicModelDocumentModel | null {
    return ShellDocumentModel.create(this[documentSymbol])
  }

  /**
   * Get the previous sibling
   * @returns
   */
  get prevSibling(): IPublicModelNode | null {
    return Node.create(this[nodeSymbol].prevSibling)
  }

  /**
   * Get the next sibling
   * @returns
   */
  get nextSibling(): IPublicModelNode | null {
    return Node.create(this[nodeSymbol].nextSibling)
  }

  /**
   * Get the parent node
   * @returns
   */
  get parent(): IPublicModelNode | null {
    return Node.create(this[nodeSymbol].parent)
  }

  /**
   * Get the children model of the node
   * @returns
   */
  get children(): IPublicModelNodeChildren | null {
    return ShellNodeChildren.create(this[nodeSymbol].children)
  }

  /**
   * Slot nodes mounted on the node
   */
  get slots(): IPublicModelNode[] {
    return this[nodeSymbol].slots.map((node: InnerNode) => Node.create(node)!)
  }

  /**
   * For a slot node, the prop instance it belongs to
   */
  get slotFor(): IPublicModelProp | null | undefined {
    return ShellProp.create(this[nodeSymbol].slotFor)
  }

  /**
   * The props of the node
   */
  get props(): IPublicModelProps | null {
    return ShellProps.create(this[nodeSymbol].props)
  }

  /**
   * The props of the node
   */
  get propsData(): IPublicTypePropsMap | IPublicTypePropsList | null {
    return this[nodeSymbol].propsData
  }

  /**
   * Get the node schema as defined by the building protocol
   */
  get schema(): IPublicTypeNodeSchema {
    return this[nodeSymbol].schema
  }

  get settingEntry(): IPublicModelSettingTopEntry {
    return ShellSettingTopEntry.create(this[nodeSymbol].settingEntry as any)
  }

  constructor(node: InnerNode) {
    this[nodeSymbol] = node
    this[documentSymbol] = node.document

    this._id = this[nodeSymbol].id
  }

  static create(
    node: InnerNode | IPublicModelNode | null | undefined,
  ): IPublicModelNode | null {
    if (!node) {
      return null
    }
    if (isShellNode(node)) {
      return (node as any)[shellNodeSymbol]
    }
    const shellNode = new Node(node)
    // eslint-disable-next-line no-param-reassign
    node[shellNodeSymbol] = shellNode
    return shellNode
  }

  /**
   * Get the DOM node of the node instance
   */
  getDOMNode() {
    return this[nodeSymbol].getDOMNode()
  }

  /**
   * Apply add, remove, sort and similar operations
   * @param remover
   * @param adder
   * @param sorter
   */
  mergeChildren(
    remover: (node: IPublicModelNode, idx: number) => boolean,
    adder: (children: IPublicModelNode[]) => any,
    sorter: (
      firstNode: IPublicModelNode,
      secondNode: IPublicModelNode,
    ) => number,
  ): any {
    return this.children?.mergeChildren(remover, adder, sorter)
  }

  /**
   * Get the size and position of the node
   * @returns
   */
  getRect(): DOMRect | null {
    return this[nodeSymbol].getRect()
  }

  /**
   * Whether slot nodes are mounted
   * @returns
   */
  hasSlots(): boolean {
    return this[nodeSymbol].hasSlots()
  }

  /**
   * Whether a render condition is set
   * @returns
   */
  hasCondition(): boolean {
    return this[nodeSymbol].hasCondition()
  }

  /**
   * Whether loop data is set
   * @returns
   */
  hasLoop(): boolean {
    return this[nodeSymbol].hasLoop()
  }

  get visible(): boolean {
    return this[nodeSymbol].getVisible()
  }

  set visible(value: boolean) {
    this[nodeSymbol].setVisible(value)
  }

  getVisible(): boolean {
    return this[nodeSymbol].getVisible()
  }

  setVisible(flag: boolean): void {
    this[nodeSymbol].setVisible(flag)
  }

  isConditionalVisible(): boolean | undefined {
    return this[nodeSymbol].isConditionalVisible()
  }

  /**
   * Set the lock state of the node
   * @param flag
   */
  lock(flag?: boolean): void {
    this[nodeSymbol].lock(flag)
  }

  contains(node: IPublicModelNode): boolean {
    return this[nodeSymbol].contains((node as any)[nodeSymbol])
  }

  /**
   * Get the prop instance at the given path
   * @param path prop path, e.g. a / a.b / a.0
   * @returns
   */
  getProp(path: string, createIfNone = true): IPublicModelProp | null {
    return ShellProp.create(this[nodeSymbol].getProp(path, createIfNone))
  }

  /**
   * Get the value of the prop at the given path
   * @param path prop path, e.g. a / a.b / a.0
   * @returns
   */
  getPropValue(path: string) {
    return this.getProp(path, false)?.getValue()
  }

  /**
   * Get the extra prop instance at the given path.
   *  Note: on export, unlike regular props, it sits next to props instead of under it
   * @param path prop path, e.g. a / a.b / a.0
   * @param createIfNone whether to create the prop when it does not exist
   * @returns
   */
  getExtraProp(path: string, createIfNone?: boolean): IPublicModelProp | null {
    return ShellProp.create(this[nodeSymbol].getExtraProp(path, createIfNone))
  }

  /**
   * Get the value of the extra prop at the given path.
   *  Note: on export, unlike regular props, it sits next to props instead of under it
   * @param path prop path, e.g. a / a.b / a.0
   * @returns
   */
  getExtraPropValue(path: string): any {
    return this.getExtraProp(path)?.getValue()
  }

  /**
   * Set the value of the prop at the given path
   * @param path prop path, e.g. a / a.b / a.0
   * @param value value
   * @returns
   */
  setPropValue(path: string, value: IPublicTypeCompositeValue): void {
    return this.getProp(path)?.setValue(value)
  }

  /**
   * Set the value of the extra prop at the given path
   * @param path prop path, e.g. a / a.b / a.0
   * @param value value
   * @returns
   */
  setExtraPropValue(path: string, value: IPublicTypeCompositeValue): void {
    return this.getExtraProp(path)?.setValue(value)
  }

  /**
   * Import node data
   * @param data
   */
  importSchema(data: IPublicTypeNodeSchema): void {
    this[nodeSymbol].import(data)
  }

  /**
   * Export node data
   * @param stage
   * @param options
   * @returns
   */
  exportSchema(
    stage: IPublicEnumTransformStage = IPublicEnumTransformStage.Render,
    options?: any,
  ): IPublicTypeNodeSchema {
    return this[nodeSymbol].export(stage, options)
  }

  /**
   * Insert a node before the given position
   * @param node
   * @param ref
   * @param useMutator
   */
  insertBefore(
    node: IPublicModelNode,
    ref?: IPublicModelNode | undefined,
    useMutator?: boolean,
  ): void {
    this[nodeSymbol].insertBefore(
      (node as any)[nodeSymbol] || node,
      (ref as any)?.[nodeSymbol],
      useMutator,
    )
  }

  /**
   * Insert a node after the given position
   * @param node
   * @param ref
   * @param useMutator
   */
  insertAfter(
    node: IPublicModelNode,
    ref?: IPublicModelNode | undefined,
    useMutator?: boolean,
  ): void {
    this[nodeSymbol].insertAfter(
      (node as any)[nodeSymbol] || node,
      (ref as any)?.[nodeSymbol],
      useMutator,
    )
  }

  /**
   * Replace the given node
   * @param node the child node to replace
   * @param data the replacement node or node schema
   * @returns
   */
  replaceChild(node: IPublicModelNode, data: any): IPublicModelNode | null {
    return Node.create(
      this[nodeSymbol].replaceChild((node as any)[nodeSymbol], data),
    )
  }

  /**
   * Replace this node with the given node schema
   * @param schema
   */
  replaceWith(schema: IPublicTypeNodeSchema): any {
    this[nodeSymbol].replaceWith(schema)
  }

  /**
   * Select this node
   */
  select(): void {
    this[nodeSymbol].select()
  }

  /**
   * Set the hover state
   * @param flag
   */
  hover(flag = true): void {
    this[nodeSymbol].hover(flag)
  }

  /**
   * Remove this node
   */
  remove(): void {
    this[nodeSymbol].remove()
  }

  /**
   * Mark as an RGL (tile layout) node
   */
  set isRGLContainerNode(flag: boolean) {
    this[nodeSymbol].isRGLContainerNode = flag
  }

  /**
   * Get the RGL (tile layout) node setting
   * @returns Boolean
   */
  get isRGLContainerNode() {
    return this[nodeSymbol].isRGLContainerNode
  }

  internalToShellNode() {
    return this
  }

  canPerformAction(actionName: string): boolean {
    return this[nodeSymbol].canPerformAction(actionName)
  }

  /**
   * get conditionGroup
   * @since v1.1.0
   */
  get conditionGroup(): IPublicModelExclusiveGroup | null {
    return ConditionGroup.create(this[nodeSymbol].conditionGroup)
  }

  /**
   * set value for conditionalVisible
   * @since v1.1.0
   */
  setConditionalVisible(): void {
    this[nodeSymbol].setConditionalVisible()
  }

  getRGL() {
    const {
      isContainerNode,
      isEmptyNode,
      isRGLContainerNode,
      isRGLNode,
      isRGL,
      rglNode,
    } = this[nodeSymbol].getRGL()

    return {
      isContainerNode,
      isEmptyNode,
      isRGLContainerNode,
      isRGLNode,
      isRGL,
      rglNode: Node.create(rglNode),
    }
  }
}
