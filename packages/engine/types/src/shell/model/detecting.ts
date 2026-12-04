import type { IPublicTypeDisposable } from '../type'
import type { IPublicModelNode } from './'

export interface IPublicModelDetecting<Node = IPublicModelNode> {
  /**
   * check if current detecting is enabled
   * @since v1.1.0
   */
  get enable(): boolean

  /**
   * get current hovering node
   * @since v1.0.16
   */
  get current(): Node | null

  /**
   * capture node with nodeId
   * @param id node id
   */
  capture(id: string): void

  /**
   * release node with nodeId
   * @param id node id
   */
  release(id: string): void

  /**
   * clear all hover state
   */
  leave(): void

  /**
   * set callback which will be called when hovering object changed.
   * @since v1.1.0
   */
  onDetectingChange(fn: (node: Node | null) => void): IPublicTypeDisposable
}
