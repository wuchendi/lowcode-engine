import type { ReactElement } from 'react'
import type { IPublicEnumTransformStage } from '../enum'
import type {
  IPublicTypeCompositeValue,
  IPublicTypeI18nData,
  IPublicTypeIconType,
  IPublicTypeNodeSchema,
  IPublicTypePropsList,
  IPublicTypePropsMap,
} from '../type'
import type {
  IPublicModelComponentMeta,
  IPublicModelDocumentModel,
  IPublicModelExclusiveGroup,
  IPublicModelNodeChildren,
  IPublicModelProp,
  IPublicModelProps,
  IPublicModelSettingTopEntry,
} from './'

export interface IBaseModelNode<
  Document = IPublicModelDocumentModel,
  Node = IPublicModelNode,
  NodeChildren = IPublicModelNodeChildren,
  ComponentMeta = IPublicModelComponentMeta,
  SettingTopEntry = IPublicModelSettingTopEntry,
  Props = IPublicModelProps,
  Prop = IPublicModelProp,
  ExclusiveGroup = IPublicModelExclusiveGroup,
> {
  /**
   * node id
   */
  id: string

  /**
   * title of node
   */
  get title(): string | IPublicTypeI18nData | ReactElement

  /**
   * check if node is a container type node
   * @since v1.1.0
   */
  get isContainerNode(): boolean

  /**
   * check if node is root in the tree
   * @since v1.1.0
   */
  get isRootNode(): boolean

  /**
   * check if current node is empty, which means no children or children is empty
   * @since v1.1.0
   */
  get isEmptyNode(): boolean

  /**
   * check if node is Page
   * @since v1.1.0
   */
  get isPageNode(): boolean

  /**
   * check if node is Component
   * @since v1.1.0
   */
  get isComponentNode(): boolean

  /**
   * check if node is Modal
   * @since v1.1.0
   */
  get isModalNode(): boolean

  /**
   * check if node is a Slot
   * @since v1.1.0
   */
  get isSlotNode(): boolean

  /**
   * check if node a parental node
   * @since v1.1.0
   */
  get isParentalNode(): boolean

  /**
   * check if node is a leaf node in tree
   * @since v1.1.0
   */
  get isLeafNode(): boolean

  /**
   * check if current node is locked
   * @since v1.0.16
   */
  get isLocked(): boolean

  /**
   * Mark as a tile (RGL) layout container node
   * @since v1.1.0
   */
  set isRGLContainerNode(flag: boolean)

  /**
   * Get whether this is a tile (RGL) layout container node
   * @returns Boolean
   * @since v1.1.0
   */
  get isRGLContainerNode()

  /**
   * index
   */
  get index(): number | undefined

  /**
   * get icon of this node
   */
  get icon(): IPublicTypeIconType

  /**
   * depth level of this node, value of root node is 0
   */
  get zLevel(): number

  /**
   * componentName
   */
  get componentName(): string

  /**
   * get component meta of this node
   */
  get componentMeta(): ComponentMeta | null

  /**
   * get documentModel of this node
   */
  get document(): Document | null

  /**
   * get previous sibling of this node
   */
  get prevSibling(): Node | null | undefined

  /**
   * get next sibling of this node
   */
  get nextSibling(): Node | null | undefined

  /**
   * get parent of this node
   */
  get parent(): Node | null

  /**
   * get children of this node
   */
  get children(): NodeChildren | null

  /**
   * get slots of this node
   */
  get slots(): Node[]

  /**
   * return coresponding prop when this node is a slot node
   */
  get slotFor(): Prop | null | undefined

  /**
   * get props
   */
  get props(): Props | null

  /**
   * get props data
   */
  get propsData(): IPublicTypePropsMap | IPublicTypePropsList | null

  /**
   * get conditionGroup
   */
  get conditionGroup(): ExclusiveGroup | null

  /**
   * get schema of this node
   * @since v1.1.0
   */
  get schema(): IPublicTypeNodeSchema

  /**
   * get setting entry of this node
   * @since v1.1.0
   */
  get settingEntry(): SettingTopEntry

  /**
   * get rect information for this node
   */
  getRect(): DOMRect | null

  /**
   * check if current node has slots
   */
  hasSlots(): boolean

  /**
   * check if current node has condition value set
   */
  hasCondition(): boolean

  /**
   * check if loop is set for this node
   */
  hasLoop(): boolean

  /**
   * get prop by path
   * @param path prop path, e.g. a / a.b / a.0
   * @param createIfNone whether to create the prop if it does not exist, defaults to true
   */
  getProp(path: string | number, createIfNone?: boolean): Prop | null

  /**
   * get prop value by path
   * @param path prop path, e.g. a / a.b / a.0
   */
  getPropValue(path: string): any

  /**
   * get extra prop by path, an extra prop means a prop not exists in the `props`
   * but as siblint of the `props`
   * @param path prop path, e.g. a / a.b / a.0
   * @param createIfNone whether to create the prop if it does not exist
   */
  getExtraProp(path: string, createIfNone?: boolean): Prop | null

  /**
   * get extra prop value by path, an extra prop means a prop not exists in the `props`
   * but as siblint of the `props`
   * @param path prop path, e.g. a / a.b / a.0
   * @returns
   */
  getExtraPropValue(path: string): any

  /**
   * set value for prop with path
   * @param path prop path, e.g. a / a.b / a.0
   * @param value value
   */
  setPropValue(path: string | number, value: IPublicTypeCompositeValue): void

  /**
   * set value for extra prop with path
   * @param path prop path, e.g. a / a.b / a.0
   * @param value value
   */
  setExtraPropValue(path: string, value: IPublicTypeCompositeValue): void

  /**
   * import node schema
   * @param data
   */
  importSchema(data: IPublicTypeNodeSchema): void

  /**
   * export schema from this node
   * @param stage
   * @param options
   */
  exportSchema(
    stage: IPublicEnumTransformStage,
    options?: any,
  ): IPublicTypeNodeSchema

  /**
   * insert a node befor current node
   * @param node
   * @param ref
   * @param useMutator
   */
  insertBefore(node: Node, ref?: Node | undefined, useMutator?: boolean): void

  /**
   * insert a node after this node
   * @param node
   * @param ref
   * @param useMutator
   */
  insertAfter(node: Node, ref?: Node | undefined, useMutator?: boolean): void

  /**
   * replace a child node with data provided
   * @param node child node to replace
   * @param data replacement node object or node schema
   * @returns
   */
  replaceChild(node: Node, data: any): Node | null

  /**
   * replace current node with a new node schema
   * @param schema
   */
  replaceWith(schema: IPublicTypeNodeSchema): any

  /**
   * select current node
   */
  select(): void

  /**
   * set hover value for current node
   * @param flag
   */
  hover(flag: boolean): void

  /**
   * set lock value for current node
   * @param flag
   * @since v1.0.16
   */
  lock(flag?: boolean): void

  /**
   * remove current node
   */
  remove(): void

  /**
   * excute remove/add/sort operations on node`s children
   *
   * @since v1.1.0
   */
  mergeChildren(
    remover: (node: Node, idx: number) => boolean,
    adder: (children: Node[]) => any,
    sorter: (firstNode: Node, secondNode: Node) => number,
  ): any

  /**
   * check if current node contains another node as a child
   * @param node
   * @since v1.1.0
   */
  contains(node: Node): boolean

  /**
   * check if current node can perform certain aciton with actionName
   * @param actionName action name
   * @since v1.1.0
   */
  canPerformAction(actionName: string): boolean

  /**
   * check if current node is visible
   * @since v1.1.0
   */
  get visible(): boolean

  /**
   * set visible value for current node
   * @since v1.1.0
   */
  set visible(value: boolean)

  /**
   * check if current node ConditionalVisible
   * @since v1.1.0
   */
  isConditionalVisible(): boolean | undefined

  /**
   * make this node as conditionalVisible === true
   * @since v1.1.0
   */
  setConditionalVisible(): void

  /**
   * Get the DOM node of this node instance
   */
  getDOMNode(): HTMLElement

  /**
   * Get tile (RGL) layout info
   */
  getRGL(): {
    isContainerNode: boolean
    isEmptyNode: boolean
    isRGLContainerNode: boolean
    isRGLNode: boolean
    isRGL: boolean
    rglNode: Node | null
  }
}

export interface IPublicModelNode
  extends IBaseModelNode<IPublicModelDocumentModel, IPublicModelNode> {}
