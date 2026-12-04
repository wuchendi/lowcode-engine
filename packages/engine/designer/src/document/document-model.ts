import type { IEventBus } from '@cdlab996/lowcode-editor-core'
import {
  action,
  createModuleEventBus,
  engineConfig,
  makeObservable,
  runWithGlobalEventOff,
  wrapWithEventSwitch,
  observableRef,
  observableShallow,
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
import type { IDropLocation } from '@cdlab996/lowcode-designer'
import {
  isDOMText,
  isDragNodeDataObject,
  isDragNodeObject,
  isJSExpression,
  isNode,
  isNodeSchema,
  uniqueId,
} from '@cdlab996/lowcode-utils'
import type { IProject } from '../project'
import type { ISimulatorHost } from '../simulator'
import type { IComponentMeta } from '../component-meta'
import type { IDesigner, IHistory } from '../designer'
import type { INode, IRootNode } from './node/node'
import { insertChild, insertChildren } from './node/node'
import type { ISelection } from './selection'
import { Selection } from './selection'
import { History } from './history'
import type { IModalNodesManager } from './node'
import { ModalNodesManager, Node } from './node'
import { EDITOR_EVENT } from '../types'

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
      // 以下属性在内部的 document 中不存在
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
   * 根节点 类型有：Page/Component/Block
   */
  rootNode: IRootNode | null

  /**
   * 文档编号
   */
  id: string = uniqueId('doc')

  /**
   * 选区控制
   */
  readonly selection: ISelection = new Selection(this)

  /**
   * 操作记录控制
   */
  readonly history: IHistory

  /**
   * 模态节点管理
   */
  modalNodesManager: IModalNodesManager

  private _nodesMap = new Map<string, INode>()

  readonly project: IProject

  readonly designer: IDesigner

  private nodes = new Set<INode>()

  private seqId = 0

  private emitter: IEventBus

  /**
   * 模拟器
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
    if (this._drillDownNode) {
      return this._drillDownNode
    }
    const selector = engineConfig.get('focusNodeSelector')
    if (selector && typeof selector === 'function') {
      return selector(this.rootNode!)
    }
    return this.rootNode
  }

  private _drillDownNode: INode | null = null

  private _modalNode?: INode

  private _blank?: boolean

  private inited = false

  private willPurgeSpace: INode[] = []

  get modalNode() {
    return this._modalNode
  }

  get currentRoot() {
    return this.modalNode || this.focusNode
  }

  private activeNodes?: INode[]

  private _dropLocation: IDropLocation | null = null

  set dropLocation(loc: IDropLocation | null) {
    this._dropLocation = loc
    // pub event
    this.designer.editor.eventBus.emit('document.dropLocation.changed', {
      document: this,
      location: loc,
    })
  }

  /**
   * 投放插入位置标记
   */
  get dropLocation() {
    return this._dropLocation
  }

  /**
   * 导出 schema 数据
   */
  get schema(): IPublicTypeRootSchema {
    return this.rootNode?.schema as any
  }

  private _opened = false

  private _suspensed = false

  /**
   * 是否为非激活状态
   */
  get suspensed(): boolean {
    return this._suspensed || !this._opened
  }

  /**
   * 与 suspensed 相反，是否为激活状态，这个函数可能用的更多一点
   */
  get active(): boolean {
    return !this._suspensed
  }

  /**
   * 是否打开
   */
  get opened() {
    return this._opened
  }

  get root() {
    return this.rootNode
  }

  constructor(project: IProject, schema?: IPublicTypeRootSchema) {
    makeObservable<
      this,
      | 'nodes'
      | '_drillDownNode'
      | 'willPurgeSpace'
      | 'activeNodes'
      | '_dropLocation'
      | '_opened'
      | '_suspensed'
    >(this, {
      nodes: observableShallow,
      _drillDownNode: observableRef,
      willPurgeSpace: observableShallow,
      activeNodes: observableShallow,
      _dropLocation: observableRef,
      _opened: observableRef,
      _suspensed: observableRef,
      createNode: action,
      import: action,
    })
    this.project = project
    this.designer = this.project?.designer
    this.emitter = createModuleEventBus('DocumentModel')

    if (!schema) {
      this._blank = true
    }

    // 兼容 vision
    this.id = project.getSchema()?.id || this.id

    this.rootNode = this.createNode<IRootNode, IPublicTypeRootSchema>(
      schema || {
        componentName: 'Page',
        id: 'root',
        fileName: '',
      },
    )

    this.history = new History(
      () => this.export(IPublicEnumTransformStage.Serilize),
      (schema) => {
        this.import(schema as IPublicTypeRootSchema, true)
        this.simulator?.rerender()
      },
      this,
    )

    this.setupListenActiveNodes()
    this.modalNodesManager = new ModalNodesManager(this)
    this.inited = true
  }

  drillDown(node: INode | null) {
    this._drillDownNode = node
  }

  onChangeNodeVisible(
    fn: (node: INode, visible: boolean) => void,
  ): IPublicTypeDisposable {
    this.designer.editor?.eventBus.on(EDITOR_EVENT.NODE_VISIBLE_CHANGE, fn)

    return () => {
      this.designer.editor?.eventBus.off(EDITOR_EVENT.NODE_VISIBLE_CHANGE, fn)
    }
  }

  onChangeNodeChildren(
    fn: (info: IPublicTypeOnChangeOptions<INode>) => void,
  ): IPublicTypeDisposable {
    this.designer.editor?.eventBus.on(EDITOR_EVENT.NODE_CHILDREN_CHANGE, fn)

    return () => {
      this.designer.editor?.eventBus.off(EDITOR_EVENT.NODE_CHILDREN_CHANGE, fn)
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
   * 生成唯一 id
   */
  nextId(possibleId: string | undefined): string {
    let id = possibleId
    while (!id || this.nodesMap.get(id)) {
      id = `node_${(String(this.id).slice(-10) + (++this.seqId).toString(36)).toLocaleLowerCase()}`
    }

    return id
  }

  /**
   * 根据 id 获取节点
   */
  getNode(id: string): INode | null {
    return this._nodesMap.get(id) || null
  }

  /**
   * 根据 id 获取节点
   */
  getNodeCount(): number {
    return this._nodesMap?.size
  }

  /**
   * 是否存在节点
   */
  hasNode(id: string): boolean {
    const node = this.getNode(id)
    return node ? !node.isPurged : false
  }

  onMountNode(fn: (payload: { node: INode }) => void) {
    this.designer.editor.eventBus.on('node.add', fn as any)

    return () => {
      this.designer.editor.eventBus.off('node.add', fn as any)
    }
  }

  /**
   * 根据 schema 创建一个节点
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
      // TODO: 底下这几段代码似乎永远都进不去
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
   * 插入一个节点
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
   * 插入多个节点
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
   * 移除一个节点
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
   * 内部方法，请勿调用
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
   * 包裹当前选区中的节点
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
    const drillDownNodeId = this._drillDownNode?.id
    runWithGlobalEventOff(() => {
      // TODO: 暂时用饱和式删除，原因是 Slot 节点并不是树节点，无法正常递归删除
      this.nodes.forEach((node) => {
        if (node.isRoot()) return
        this.internalRemoveAndPurgeNode(node, true)
      })
      this.rootNode?.import(schema as any, checkId)
      this.modalNodesManager = new ModalNodesManager(this)
      // todo: select added and active track added
      if (drillDownNodeId) {
        this.drillDown(this.getNode(drillDownNodeId))
      }
    })
  }

  export(
    stage: IPublicEnumTransformStage = IPublicEnumTransformStage.Serilize,
  ): IPublicTypeRootSchema | undefined {
    return this.rootNode?.export<IPublicTypeRootSchema>(stage)
  }

  /**
   * 导出节点数据
   */
  getNodeSchema(id: string): IPublicTypeNodeData | null {
    const node = this.getNode(id)
    if (node) {
      return node.schema
    }
    return null
  }

  /**
   * 是否已修改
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
   * 切换激活，只有打开的才能激活
   * 不激活，打开之后切换到另外一个时发生，比如 tab 视图，切换到另外一个标签页
   */
  private setSuspense(flag: boolean) {
    if (!this._opened && !flag) {
      return
    }
    this._suspensed = flag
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
   * 打开，已载入，默认建立时就打开状态，除非手动关闭
   */
  open(): DocumentModel {
    const originState = this._opened
    this._opened = true
    if (originState === false) {
      this.designer.postEvent('document-open', this)
    }
    if (this._suspensed) {
      this.setSuspense(false)
    } else {
      this.project.checkExclusive(this)
    }
    return this
  }

  /**
   * 关闭，相当于 sleep，仍然缓存，停止一切响应，如果有发生的变更没被保存，仍然需要去取数据保存
   */
  close(): void {
    this.setSuspense(true)
    this._opened = false
  }

  /**
   * 从项目中移除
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
   * 检查对象对父级的要求，涉及配置 parentWhitelist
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
   * 检查投放位置对子级的要求，涉及配置 childWhitelist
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
    // 组件去重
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
    // 合并外界传入的自定义渲染的组件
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
   * 获取 schema 中的 utils 节点，当前版本不判断页面中使用了哪些 utils，直接返回资产包中所有的 utils
   * @returns
   */
  getUtilsMap() {
    return this.designer?.editor?.get('assets')?.utils?.map((item: any) => ({
      name: item.name,
      type: item.type || 'npm',
      // TODO 当前只有 npm 类型，content 直接设置为 item.npm，有 function 类型之后需要处理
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
