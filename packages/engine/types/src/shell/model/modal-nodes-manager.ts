import type { IPublicModelNode } from './'

export interface IPublicModelModalNodesManager<Node = IPublicModelNode> {
  /**
   * get modal nodes
   */
  getModalNodes(): Node[]

  /**
   * get current visible modal node
   */
  getVisibleModalNode(): Node | null

  /**
   * hide modal nodes
   */
  hideModalNodes(): void

  /**
   * set specfic model node as visible
   * @param node Node
   */
  setVisible(node: Node): void

  /**
   * set specfic model node as invisible
   * @param node Node
   */
  setInvisible(node: Node): void
}
