import type { IPublicTypeActiveTarget } from '../type'
import type { IPublicModelNode } from './node'

export interface IPublicModelActiveTracker {
  /**
   * @since 1.1.7
   */
  target: IPublicTypeActiveTarget | null

  onChange(fn: (target: IPublicTypeActiveTarget) => void): () => void

  track(node: IPublicModelNode): void
}
