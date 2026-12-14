import type { NodeSchema } from './node'
import type { Reactivity } from './reactivity'

/** The designer node of a schema node, as the canvas sees it. */
export interface DesignNode {
  readonly id: string
  /** Listeners return their disposer. */
  onPropChange(listener: () => void): unknown
  onChildrenChange(listener: () => void): unknown
}

export interface DesignStore {
  /**
   * The current schema of a node, read reactively: the canvas renders it
   * again when the node's props or children change.
   */
  schemaOf(node: DesignNode): NodeSchema
  /** Forgets the nodes: a later read exports a node anew. */
  dispose(): void
}

/**
 * The live schemas of the designer nodes on a canvas. The designer's state
 * lives in another frame, so the canvas follows the node events and keeps
 * each node's exported schema in its own reactive state.
 */
export function createDesignStore(
  reactivity: Reactivity,
  exportSchema: (node: DesignNode) => NodeSchema,
): DesignStore {
  const entries = new Map<DesignNode, { schema: NodeSchema }>()
  const disposers: unknown[] = []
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
      for (const dispose of disposers) {
        if (typeof dispose === 'function') dispose()
      }
      disposers.length = 0
      entries.clear()
    },
  }
}
