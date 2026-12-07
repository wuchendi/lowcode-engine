import type { IPublicEnumTransformStage } from '../enum'
import type { IPublicTypeNodeData, IPublicTypeNodeSchema } from '../type'
import type { IPublicModelNode } from './'

export interface IPublicModelNodeChildren<Node = IPublicModelNode> {
  /**
   * get owner node of this nodeChildren
   */
  get owner(): Node | null

  /**
   * get count of child nodes
   */
  get size(): number

  /**
   * Whether it is empty
   *
   * @returns
   */
  get isEmptyNode(): boolean

  /**
   * judge if it is not empty
   */
  get notEmptyNode(): boolean

  /**
   * delete the node
   * @param node
   */
  delete(node: Node): boolean

  /**
   * insert a node at specific position
   * @param node node to insert
   * @param at insertion index
   * @returns
   */
  insert(node: Node, at?: number | null): void

  /**
   * get index of node in current children
   * @param node
   * @returns
   */
  indexOf(node: Node): number

  /**
   * provide the same function with {Array.prototype.splice}
   * @param start
   * @param deleteCount
   * @param node
   */
  splice(start: number, deleteCount: number, node?: Node): Node[]

  /**
   * get node with index
   * @param index
   * @returns
   */
  get(index: number): Node | null

  /**
   * check if node exists in current children
   * @param node
   * @returns
   */
  has(node: Node): boolean

  /**
   * provide the same function with {Array.prototype.forEach}
   * @param fn
   */
  forEach(fn: (node: Node, index: number) => void): void

  /**
   * provide the same function with {Array.prototype.reverse}
   */
  reverse(): Node[]

  /**
   * provide the same function with {Array.prototype.map}
   * @param fn
   */
  map<T = any>(fn: (node: Node, index: number) => T): T[] | null

  /**
   * provide the same function with {Array.prototype.every}
   * @param fn
   */
  every(fn: (node: Node, index: number) => boolean): boolean

  /**
   * provide the same function with {Array.prototype.some}
   * @param fn
   */
  some(fn: (node: Node, index: number) => boolean): boolean

  /**
   * provide the same function with {Array.prototype.filter}
   * @param fn
   */
  filter(fn: (node: Node, index: number) => boolean): any

  /**
   * provide the same function with {Array.prototype.find}
   * @param fn
   */
  find(fn: (node: Node, index: number) => boolean): Node | null | undefined

  /**
   * provide the same function with {Array.prototype.reduce}
   * @param fn
   */
  reduce(fn: (acc: any, cur: Node) => any, initialValue: any): void

  /**
   * import schema
   * @param data
   */
  importSchema(data?: IPublicTypeNodeData | IPublicTypeNodeData[]): void

  /**
   * export schema
   * @param stage
   */
  exportSchema(stage: IPublicEnumTransformStage): IPublicTypeNodeSchema

  /**
   * excute remove/add/sort operations
   * @param remover
   * @param adder
   * @param sorter
   */
  mergeChildren(
    remover: (node: Node, idx: number) => boolean,
    adder: (children: Node[]) => IPublicTypeNodeData[] | null,
    sorter: (firstNode: Node, secondNode: Node) => number,
  ): any
}
