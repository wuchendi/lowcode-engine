import type {
  IPublicTypeNodeData,
  IPublicTypeNodeSchema,
  IPublicTypeOnChangeOptions,
} from '@cdlab996/lowcode-types'
import type { IPublicApiProject } from '../api'
import type { IPublicEnumTransformStage } from '../enum'
import type {
  IPublicTypeDisposable,
  IPublicTypeDragNodeDataObject,
  IPublicTypeDragNodeObject,
  IPublicTypePropChangeOptions,
  IPublicTypeRootSchema,
} from '../type'
import type {
  IPublicModelDetecting,
  IPublicModelDropLocation,
  IPublicModelHistory,
  IPublicModelModalNodesManager,
  IPublicModelNode,
  IPublicModelSelection,
} from './'

export interface IPublicModelDocumentModel<
  Selection = IPublicModelSelection,
  History = IPublicModelHistory,
  Node = IPublicModelNode,
  DropLocation = IPublicModelDropLocation,
  ModalNodesManager = IPublicModelModalNodesManager,
  Project = IPublicApiProject,
> {
  /**
   * instance of selection
   */
  selection: Selection

  /**
   * instance of detecting
   */
  detecting: IPublicModelDetecting

  /**
   * instance of history
   */
  history: History

  /**
   * id
   */
  get id(): string

  set id(id)

  /**
   * get project which this documentModel belongs to
   * @returns
   */
  get project(): Project

  /**
   * root node of this documentModel
   * @returns
   */
  get root(): Node | null

  get focusNode(): Node | null

  set focusNode(node: Node | null)

  /**
   * Get all nodes in the document
   * @returns
   */
  get nodesMap(): Map<string, Node>

  /**
   * get instance of modalNodesManager
   */
  get modalNodesManager(): ModalNodesManager | null

  /**
   * get node by nodeId
   * @param nodeId
   * @returns
   */
  getNodeById(nodeId: string): Node | null

  /**
   * import schema data
   * @param schema
   */
  importSchema(schema: IPublicTypeRootSchema): void

  /**
   * export schema
   * @param stage
   * @returns
   */
  exportSchema(
    stage: IPublicEnumTransformStage,
  ): IPublicTypeRootSchema | undefined

  /**
   * insert a node
   */
  insertNode(
    parent: Node,
    thing: Node | IPublicTypeNodeData,
    at?: number | null | undefined,
    copy?: boolean | undefined,
  ): Node | null

  /**
   * create a node
   * @param data
   * @returns
   */
  createNode<T = Node, S = IPublicTypeNodeSchema>(data: S): T | null

  /**
   * remove a node by node instance or nodeId
   * @param idOrNode
   */
  removeNode(idOrNode: string | Node): void

  /**
   * componentsMap of documentModel
   * @param extraComps
   * @returns
   */
  getComponentsMap(extraComps?: string[]): any

  /**
   * check if dragOjbect can be put in this dragTarget
   * @param dropTarget the target node to drop onto
   * @param dragObject the dragged object
   * @returns boolean whether it can be dropped
   * @since v1.0.16
   */
  checkNesting(
    dropTarget: Node,
    dragObject: IPublicTypeDragNodeObject | IPublicTypeDragNodeDataObject,
  ): boolean

  /**
   * set callback for event on node is created for a document
   */
  onAddNode(fn: (node: Node) => void): IPublicTypeDisposable

  /**
   * set callback for event on node is mounted to canvas
   */
  onMountNode(fn: (payload: { node: Node }) => void): IPublicTypeDisposable

  /**
   * set callback for event on node is removed
   */
  onRemoveNode(fn: (node: Node) => void): IPublicTypeDisposable

  /**
   * set callback for event on detecting changed
   */
  onChangeDetecting(fn: (node: Node) => void): IPublicTypeDisposable

  /**
   * set callback for event on selection changed
   */
  onChangeSelection(fn: (ids: string[]) => void): IPublicTypeDisposable

  /**
   * set callback for event on visibility changed for certain node
   * @param fn
   */
  onChangeNodeVisible(
    fn: (node: Node, visible: boolean) => void,
  ): IPublicTypeDisposable

  /**
   * Node children change event of the current document
   * @param fn
   */
  onChangeNodeChildren(
    fn: (info: IPublicTypeOnChangeOptions<Node>) => void,
  ): IPublicTypeDisposable

  /**
   * Node prop change event of the current document
   * @param fn
   */
  onChangeNodeProp(
    fn: (info: IPublicTypePropChangeOptions<Node>) => void,
  ): IPublicTypeDisposable

  /**
   * import schema event
   * @param fn
   * @since v1.0.15
   */
  onImportSchema(
    fn: (schema: IPublicTypeRootSchema) => void,
  ): IPublicTypeDisposable

  /**
   * check is node being detected
   * @param node
   * @since v1.1.0
   */
  isDetectingNode(node: Node): boolean

  /**
   * get current drop location
   * @since v1.1.0
   */
  get dropLocation(): DropLocation | null

  /**
   * set current drop location
   * @since v1.1.0
   */
  set dropLocation(loc: DropLocation | null)

  /**
   * triggered focused node is set mannually from plugin
   * @param fn
   * @since v1.1.0
   */
  onFocusNodeChanged(
    fn: (doc: IPublicModelDocumentModel, focusNode: Node) => void,
  ): IPublicTypeDisposable

  /**
   * triggered when drop location changed
   * @param fn
   * @since v1.1.0
   */
  onDropLocationChanged(
    fn: (doc: IPublicModelDocumentModel) => void,
  ): IPublicTypeDisposable
}
