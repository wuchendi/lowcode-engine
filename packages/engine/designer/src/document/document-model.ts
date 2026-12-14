import type { IDropLocation } from '@cdlab996/lowcode-designer'
import type { IEventBus } from '@cdlab996/lowcode-editor-core'
import {
  createModuleEventBus,
  engineConfig,
  runWithGlobalEventOff,
  wrapWithEventSwitch,
} from '@cdlab996/lowcode-editor-core'
import type {
  IPublicModelDocumentModel,
  IPublicTypeComponentsMap,
  IPublicTypeDisposable,
  IPublicTypeDragNodeDataObject,
  IPublicTypeDragNodeObject,
  IPublicTypeNodeData,
  IPublicTypeNodeSchema,
  IPublicTypeOnChangeOptions,
  IPublicTypePageSchema,
  IPublicTypeRootSchema,
} from '@cdlab996/lowcode-types'
import { IPublicEnumTransformStage } from '@cdlab996/lowcode-types'
import {
  isDOMText,
  isDragNodeDataObject,
  isDragNodeObject,
  isJSExpression,
  isNode,
  isNodeSchema,
  uniqueId,
} from '@cdlab996/lowcode-utils'
import { shallowReactive, shallowRef } from '@vue/reactivity'
import type { IComponentMeta } from '../component-meta'
import type { IDesigner, IHistory } from '../designer'
import type { IProject } from '../project'
import type { ISimulatorHost } from '../simulator'
import { EDITOR_EVENT } from '../types'
import { History } from './history'
import type { IModalNodesManager } from './node'
import { ModalNodesManager, Node } from './node'
import type { INode, IRootNode } from './node/node'
import { insertChild, insertChildren } from './node/node'
import type { ISelection } from './selection'
import { Selection } from './selection'
import { applySnapshot } from './snapshot'

export type GetDataType<T, NodeType> = T extends undefined
  ? NodeType extends {
      schema: infer R
    }
    ? R
    : any
  : T

export class DocumentModel
  implements
    Omit<
      IPublicModelDocumentModel<
        ISelection,
        IHistory,
        INode,
        IDropLocation,
        IModalNodesManager,
        IProject
      >,
      | 'detecting'
      | 'checkNesting'
      | 'getNodeById'
      // The following properties do not exist on the internal document
      | 'exportSchema'
      | 'importSchema'
      | 'onAddNode'
      | 'onRemoveNode'
      | 'onChangeDetecting'
      | 'onChangeSelection'
      | 'onChangeNodeProp'
      | 'onImportSchema'
      | 'isDetectingNode'
      | 'onFocusNodeChanged'
      | 'onDropLocationChanged'
    >
{
  /**
   * Root node; type is one of Page/Component/Block
   */
  rootNode: IRootNode | null

  /**
   * Document id
   */
  id: string = uniqueId('doc')

  /**
   * Selection control
   */
  readonly selection: ISelection = new Selection(this)

  /**
   * History control
   */
  readonly history: IHistory

  /**
   * Modal node management
   */
  modalNodesManager: IModalNodesManager

  private _nodesMap = new Map<string, INode>()

  readonly project: IProject

  readonly designer: IDesigner

  private readonly nodes = shallowReactive(new Set<INode>())

  private seqId = 0

  private emitter: IEventBus

  /**
   * Simulator
   */
  get simulator(): ISimulatorHost | null {
    return this.project.simulator
  }

  get nodesMap(): Map<string, INode> {
    return this._nodesMap
  }

  get fileName(): string {
    return (
      this.rootNode?.getExtraProp('fileName', false)?.getAsString() || this.id
    )
  }

  set fileName(fileName: string) {
    this.rootNode?.getExtraProp('fileName', true)?.setValue(fileName)
  }

  get focusNode(): INode | null {
    if (this._drillDownNode.value) {
      return this._drillDownNode.value
    }
    const selector = engineConfig.get('focusNodeSelector')
    if (selector && typeof selector === 'function') {
      return selector(this.rootNode!)
    }
    return this.rootNode
  }

  private readonly _drillDownNode = shallowRef<INode | null>(null)
  private _modalNode?: INode

  private _blank?: boolean

  private inited = false

  private readonly willPurgeSpace: INode[] = shallowReactive([])

  get modalNode() {
    return this._modalNode
  }

  get currentRoot() {
    return this.modalNode || this.focusNode
  }

  private activeNodes?: INode[]

  private readonly _dropLocation = shallowRef<IDropLocation | null>(null)
  set dropLocation(loc: IDropLocation | null) {
    this._dropLocation.value = loc
    // pub event
    this.designer.editor.eventBus.emit('document.dropLocation.changed', {
      document: this,
      location: loc,
    })
  }

  /**
   * Drop insertion location marker
   */
  get dropLocation() {
    return this._dropLocation.value
  }

  /**
   * Export the schema data
   */
  get schema(): IPublicTypeRootSchema {
    return this.rootNode?.schema as any
  }

  private readonly _opened = shallowRef(false)
  private readonly _suspensed = shallowRef(false)
  /**
   * Whether it is inactive
   */
  get suspensed(): boolean {
    return this._suspensed.value || !this._opened.value
  }

  /**
   * Opposite of suspensed: whether it is active. Probably used more often
   */
  get active(): boolean {
    return !this._suspensed.value
  }

  /**
   * Whether it is open
   */
  get opened() {
    return this._opened.value
  }

  get root() {
    return this.rootNode
  }

  constructor(project: IProject, schema?: IPublicTypeRootSchema) {
    this.project = project
    this.designer = this.project?.designer
    this.emitter = createModuleEventBus('DocumentModel')

    if (!schema) {
      this._blank = true
    }

    this.rootNode = this.createNode<IRootNode, IPublicTypeRootSchema>(
      schema || {
        componentName: 'Page',
        id: 'root',
        fileName: '',
      },
    )

    this.history = new History(
      () => this.rootNode?.snapshot ?? null,
      (schema) => {
        this.restore(schema as IPublicTypeRootSchema)
        this.simulator?.rerender()
      },
      this,
    )

    this.setupListenActiveNodes()
    this.modalNodesManager = new ModalNodesManager(this)
    this.inited = true
  }

  drillDown(node: INode | null) {
    this._drillDownNode.value = node
  }

  onChangeNodeVisible(
    fn: (node: INode, visible: boolean) => void,
  ): IPublicTypeDisposable {
    const listener = (node: INode, visible: boolean) => {
      if (node.document === this) fn(node, visible)
    }
    this.designer.editor?.eventBus.on(
      EDITOR_EVENT.NODE_VISIBLE_CHANGE,
      listener,
    )

    return () => {
      this.designer.editor?.eventBus.off(
        EDITOR_EVENT.NODE_VISIBLE_CHANGE,
        listener,
      )
    }
  }

  onChangeNodeChildren(
    fn: (info: IPublicTypeOnChangeOptions<INode>) => void,
  ): IPublicTypeDisposable {
    const listener = (info: IPublicTypeOnChangeOptions<INode>) => {
      if (info.node.document === this) fn(info)
    }
    this.designer.editor?.eventBus.on(
      EDITOR_EVENT.NODE_CHILDREN_CHANGE,
      listener,
    )

    return () => {
      this.designer.editor?.eventBus.off(
        EDITOR_EVENT.NODE_CHILDREN_CHANGE,
        listener,
      )
    }
  }

  addWillPurge(node: INode) {
    this.willPurgeSpace.push(node)
  }

  removeWillPurge(node: INode) {
    const i = this.willPurgeSpace.indexOf(node)
    if (i > -1) {
      this.willPurgeSpace.splice(i, 1)
    }
  }

  isBlank() {
    return !!(this._blank && !this.isModified())
  }

  /**
   * Generate a unique id
   */
  nextId(possibleId: string | undefined): string {
    let id = possibleId
    while (!id || this.nodesMap.get(id)) {
      id = `node_${(String(this.id).slice(-10) + (++this.seqId).toString(36)).toLocaleLowerCase()}`
    }

    return id
  }

  /**
   * Get a node by id
   */
  getNode(id: string): INode | null {
    return this._nodesMap.get(id) || null
  }

  /**
   * Get a node by id
   */
  getNodeCount(): number {
    return this._nodesMap?.size
  }

  /**
   * Whether the node exists
   */
  hasNode(id: string): boolean {
    const node = this.getNode(id)
    return node ? !node.isPurged : false
  }

  onMountNode(fn: (payload: { node: INode }) => void) {
    const listener = (payload: { node: INode }) => {
      if (payload.node.document === this) fn(payload)
    }
    this.designer.editor.eventBus.on('node.add', listener as any)

    return () => {
      this.designer.editor.eventBus.off('node.add', listener as any)
    }
  }

  /**
   * Create a node from a schema
   */
  createNode<T = INode, S = IPublicTypeNodeSchema>(data: S): T {
    let schema: any
    if (isDOMText(data) || isJSExpression(data)) {
      schema = {
        componentName: 'Leaf',
        children: data,
      }
    } else {
      schema = data
    }

    let node: INode | null = null
    if (this.hasNode(schema?.id)) {
      schema.id = null
    }
    /* istanbul ignore next */
    if (schema.id) {
      node = this.getNode(schema.id)
      // TODO: the code below seems to be unreachable
      if (node && node.componentName === schema.componentName) {
        if (node.parent) {
          node.internalSetParent(null, false)
          // will move to another position
          // todo: this.activeNodes?.push(node);
        }
        node.import(schema, true)
      } else if (node) {
        node = null
      }
    }
    if (!node) {
      node = new Node(this, schema)
      // will add
      // todo: this.activeNodes?.push(node);
    }

    this._nodesMap.set(node.id, node)
    this.nodes.add(node)

    this.emitter.emit('nodecreate', node)
    return node as any
  }

  public destroyNode(node: INode) {
    this.emitter.emit('nodedestroy', node)
  }

  /**
   * Insert a node
   */
  insertNode(
    parent: INode,
    thing: INode | IPublicTypeNodeData,
    at?: number | null,
    copy?: boolean,
  ): INode | null {
    return insertChild(parent, thing, at, copy)
  }

  /**
   * Insert multiple nodes
   */
  insertNodes(
    parent: INode,
    thing: INode[] | IPublicTypeNodeData[],
    at?: number | null,
    copy?: boolean,
  ) {
    return insertChildren(parent, thing, at, copy)
  }

  /**
   * Remove a node
   */
  removeNode(idOrNode: string | INode) {
    let id: string
    let node: INode | null = null
    if (typeof idOrNode === 'string') {
      id = idOrNode
      node = this.getNode(id)
    } else if (idOrNode.id) {
      id = idOrNode.id
      node = this.getNode(id)
    }
    if (!node) {
      return
    }
    this.internalRemoveAndPurgeNode(node, true)
  }

  /**
   * Internal method, do not call
   */
  internalRemoveAndPurgeNode(node: INode, useMutator = false) {
    if (!this.nodes.has(node)) {
      return
    }
    node.remove(useMutator)
  }

  unlinkNode(node: INode) {
    this.nodes.delete(node)
    this._nodesMap.delete(node.id)
  }

  /**
   * Wrap the nodes in the current selection
   */
  wrapWith(schema: IPublicTypeNodeSchema): INode | null {
    const nodes = this.selection.getTopNodes()
    if (nodes.length < 1) {
      return null
    }
    const wrapper = this.createNode(schema)
    if (wrapper?.isParental()) {
      const first = nodes[0]
      // TODO: check nesting rules x 2
      insertChild(first.parent!, wrapper, first.index)
      insertChildren(wrapper, nodes)
      this.selection.select(wrapper.id)
      return wrapper
    }

    wrapper && this.removeNode(wrapper)
    return null
  }

  import(schema: IPublicTypeRootSchema, checkId = false) {
    const drillDownNodeId = this._drillDownNode.value?.id
    runWithGlobalEventOff(() => {
      // TODO: remove exhaustively for now, because Slot nodes are not tree nodes and cannot be removed recursively
      this.nodes.forEach((node) => {
        if (node.isRoot()) return
        this.internalRemoveAndPurgeNode(node, true)
      })
      this.rootNode?.import(schema as any, checkId)
      this.modalNodesManager.setNodes()
      // todo: select added and active track added
      if (drillDownNodeId) {
        this.drillDown(this.getNode(drillDownNodeId))
      }
    })
  }

  /**
   * Brings the document to a history record: the nodes that stay keep their
   * instances. A record that cannot be applied that way is imported.
   */
  private restore(schema: IPublicTypeRootSchema) {
    const drillDownNodeId = this._drillDownNode.value?.id
    let applied = false
    try {
      runWithGlobalEventOff(() => {
        applied = applySnapshot(this, schema)
      })
    } catch (e) {
      console.error(e)
    }
    if (!applied) {
      this.import(schema, true)
      return
    }
    this.modalNodesManager.setNodes()
    if (this._drillDownNode.value?.isPurged) {
      this.drillDown(drillDownNodeId ? this.getNode(drillDownNodeId) : null)
    }
  }

  export(
    stage: IPublicEnumTransformStage = IPublicEnumTransformStage.Serilize,
  ): IPublicTypeRootSchema | undefined {
    return this.rootNode?.export<IPublicTypeRootSchema>(stage)
  }

  /**
   * Export node data
   */
  getNodeSchema(id: string): IPublicTypeNodeData | null {
    const node = this.getNode(id)
    if (node) {
      return node.schema
    }
    return null
  }

  /**
   * Whether it has been modified
   */
  isModified(): boolean {
    return this.history.isSavePoint()
  }

  // FIXME: does needed?
  getComponent(componentName: string): any {
    return this.simulator!.getComponent(componentName)
  }

  getComponentMeta(componentName: string): IComponentMeta {
    return this.designer.getComponentMeta(
      componentName,
      () => this.simulator?.generateComponentMetadata(componentName) || null,
    )
  }

  /**
   * Toggle activation; only an open document can be active
   * Deactivation happens when switching to another open document, e.g. another tab in a tab view
   */
  private setSuspense(flag: boolean) {
    if (!this._opened.value && !flag) {
      return
    }
    this._suspensed.value = flag
    this.simulator?.setSuspense(flag)
    if (!flag) {
      this.project.checkExclusive(this)
    }
  }

  suspense() {
    this.setSuspense(true)
  }

  activate() {
    this.setSuspense(false)
  }

  /**
   * Open (loaded); open by default on creation unless closed manually
   */
  open(): DocumentModel {
    const originState = this._opened.value
    this._opened.value = true
    if (originState === false) {
      this.designer.postEvent('document-open', this)
    }
    if (this._suspensed.value) {
      this.setSuspense(false)
    } else {
      this.project.checkExclusive(this)
    }
    return this
  }

  /**
   * Close, similar to sleep: still cached but stops responding; unsaved changes still need to be fetched and saved
   */
  close(): void {
    this.setSuspense(true)
    this._opened.value = false
  }

  /**
   * Remove from the project
   */
  remove() {
    this.designer.postEvent('document.remove', { id: this.id })
    this.purge()
    this.project.removeDocument(this)
  }

  purge() {
    this.rootNode?.purge()
    this.nodes.clear()
    this._nodesMap.clear()
    this.rootNode = null
    this.history.destroy()
    this.emitter.removeAllListeners('nodecreate')
    this.emitter.removeAllListeners('nodedestroy')
  }

  checkNesting(
    dropTarget: INode,
    dragObject:
      | IPublicTypeDragNodeObject
      | IPublicTypeNodeSchema
      | INode
      | IPublicTypeDragNodeDataObject,
  ): boolean {
    let items: Array<INode | IPublicTypeNodeSchema>
    if (isDragNodeDataObject(dragObject)) {
      items = Array.isArray(dragObject.data)
        ? dragObject.data
        : [dragObject.data]
    } else if (isDragNodeObject<INode>(dragObject)) {
      items = dragObject.nodes
    } else if (isNode<INode>(dragObject) || isNodeSchema(dragObject)) {
      items = [dragObject]
    } else {
      console.warn(
        'the dragObject is not in the correct type, dragObject:',
        dragObject,
      )
      return true
    }
    return items.every(
      (item) =>
        this.checkNestingDown(dropTarget, item) &&
        this.checkNestingUp(dropTarget, item),
    )
  }

  /**
   * Check the object's requirements on its parent (parentWhitelist config)
   */
  checkNestingUp(parent: INode, obj: IPublicTypeNodeSchema | INode): boolean {
    if (isNode(obj) || isNodeSchema(obj)) {
      const config = isNode(obj)
        ? obj.componentMeta
        : this.getComponentMeta(obj.componentName)
      if (config) {
        return config.checkNestingUp(obj, parent)
      }
    }

    return true
  }

  /**
   * Check the drop location's requirements on its children (childWhitelist config)
   */
  checkNestingDown(parent: INode, obj: IPublicTypeNodeSchema | INode): boolean {
    const config = parent.componentMeta
    return config.checkNestingDown(parent, obj)
  }

  getHistory(): IHistory {
    return this.history
  }

  getComponentsMap(extraComps?: string[]) {
    const componentsMap: IPublicTypeComponentsMap = []
    // Deduplicate components
    const exsitingMap: { [componentName: string]: boolean } = {}
    for (const node of this._nodesMap.values()) {
      const { componentName } = node || {}
      if (componentName === 'Slot') continue
      if (!exsitingMap[componentName]) {
        exsitingMap[componentName] = true
        if (node.componentMeta?.npm?.package) {
          componentsMap.push({
            ...node.componentMeta.npm,
            componentName,
          })
        } else {
          componentsMap.push({
            devMode: 'lowCode',
            componentName,
          })
        }
      }
    }
    // Merge the externally provided custom-rendered components
    if (Array.isArray(extraComps)) {
      extraComps.forEach((componentName) => {
        if (componentName && !exsitingMap[componentName]) {
          const meta = this.getComponentMeta(componentName)
          if (meta?.npm?.package) {
            componentsMap.push({
              ...meta?.npm,
              componentName,
            })
          } else {
            componentsMap.push({
              devMode: 'lowCode',
              componentName,
            })
          }
        }
      })
    }
    return componentsMap
  }

  /**
   * Get the utils node of the schema. This version does not check which utils the page uses; it returns all utils in the asset package
   * @returns
   */
  getUtilsMap() {
    return this.designer?.editor?.get('assets')?.utils?.map((item: any) => ({
      name: item.name,
      type: item.type || 'npm',
      // TODO: only the npm type exists now, so content is set to item.npm directly; handle it once a function type exists
      content: item.npm,
    }))
  }

  onNodeCreate(func: (node: INode) => void) {
    const wrappedFunc = wrapWithEventSwitch(func)
    this.emitter.on('nodecreate', wrappedFunc)
    return () => {
      this.emitter.removeListener('nodecreate', wrappedFunc)
    }
  }

  onNodeDestroy(func: (node: INode) => void) {
    const wrappedFunc = wrapWithEventSwitch(func)
    this.emitter.on('nodedestroy', wrappedFunc)
    return () => {
      this.emitter.removeListener('nodedestroy', wrappedFunc)
    }
  }

  onReady(fn: (...args: any[]) => void) {
    this.designer.editor.eventBus.on('document-open', fn)
    return () => {
      this.designer.editor.eventBus.off('document-open', fn)
    }
  }

  private setupListenActiveNodes() {
    // todo:
  }
}

export function isDocumentModel(obj: any): obj is IDocumentModel {
  return obj && obj.rootNode
}

export function isPageSchema(obj: any): obj is IPublicTypePageSchema {
  return obj?.componentName === 'Page'
}

export interface IDocumentModel extends DocumentModel {}
