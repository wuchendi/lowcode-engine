import type { IPublicTypeDisposable } from '../type'
import type { IPublicModelNode } from './'

export interface IPublicModelSelection<Node = IPublicModelNode> {
  /**
   * get ids of selected nodes
   */
  get selected(): string[]

  /**
   * return selected Node instance，return the first one if multiple nodes are selected
   * @since v1.1.0
   */
  get node(): Node | null

  /**
   * select node with id, this will override current selection
   * @param id
   */
  select(id: string): void

  /**
   * select node with ids, this will override current selection
   *
   * @param ids
   */
  selectAll(ids: string[]): void

  /**
   * remove node from selection with node id
   * @param id
   */
  remove(id: string): void

  /**
   * clear current selection
   */
  clear(): void

  /**
   * check if node with specific id is selected
   * @param id
   */
  has(id: string): boolean

  /**
   * add node with specific id to selection
   * @param id
   */
  add(id: string): void

  /**
   * get selected nodes
   */
  getNodes(): Node[]

  /**
   * get seleted top nodes
   * for example:
   *  getNodes() returns [A, subA, B], then
   *  getTopNodes() will return [A, B], subA will be removed
   * @since v1.0.16
   */
  getTopNodes(includeRoot?: boolean): Node[]

  /**
   * set callback which will be called when selection is changed
   * @since v1.1.0
   */
  onSelectionChange(fn: (ids: string[]) => void): IPublicTypeDisposable
}
