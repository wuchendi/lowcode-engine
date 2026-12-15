import type { CanvasNode } from '@cdlab996/lowcode-shared/canvas'
import type { NodeSchema } from './node'
import type { Reactivity } from './reactivity'

export interface DesignStore {
  /**
   * The current schema of a node, read reactively: the canvas renders it
   * again when the node's props or children change.
   */
  schemaOf(node: CanvasNode): NodeSchema
  /** Forgets the nodes: a later read exports a node anew. */
  dispose(): void
}

/**
 * The live schemas of the designer nodes on a canvas. The designer's state
 * lives in another frame, so the canvas follows the node events and keeps
 * each node's exported schema in its own reactive state.
 */
export function createDesignStore(reactivity: Reactivity): DesignStore {
  const exportSchema = (node: CanvasNode) => node.export() as NodeSchema
  const entries = new Map<CanvasNode, { schema: NodeSchema }>()
  const disposers: Array<() => void> = []
  return {
    schemaOf(node) {
      let entry = entries.get(node)
      if (!entry) {
        const created = reactivity.shallowReactive({
          schema: exportSchema(node),
        })
        const update = () => {
          created.schema = exportSchema(node)
        }
        disposers.push(node.onPropChange(update), node.onChildrenChange(update))
        entries.set(node, created)
        entry = created
      }
      return entry.schema
    },
    dispose() {
      for (const dispose of disposers) dispose()
      disposers.length = 0
      entries.clear()
    },
  }
}
