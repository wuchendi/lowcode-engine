import type { ActiveTarget } from '../type'
import type { DocumentNode } from './node'

export interface ActiveTracker {
  /**
   * @since 1.1.7
   */
  target: ActiveTarget | null

  onChange(fn: (target: ActiveTarget) => void): () => void

  track(node: DocumentNode): void
}
