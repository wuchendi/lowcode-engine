import type { IEventBus } from '@cdlab996/lowcode-engine-core'
import { createModuleEventBus } from '@cdlab996/lowcode-engine-core'
import type { IPublicModelSelection } from '@cdlab996/lowcode-types'
import { ref } from '@vue/reactivity'
import type { DocumentModel } from './document-model'
import type { INode } from './node/node'
import { comparePosition, PositionNO } from './node/node'

export interface ISelection extends Omit<IPublicModelSelection<INode>, 'node'> {
  containsNode(node: INode, excludeRoot: boolean): boolean
}

export class Selection implements ISelection {
  private emitter: IEventBus = createModuleEventBus('Selection')

  private readonly _selected = ref<string[]>([])

  constructor(readonly doc: DocumentModel) {}

  /**
   * Ids of the selected nodes
   */
  get selected(): string[] {
    return this._selected.value
  }

  /**
   * Select
   */
  select(id: string) {
    if (
      this._selected.value.length === 1 &&
      this._selected.value.indexOf(id) > -1
    ) {
      // avoid cause reaction
      return
    }

    const node = this.doc.getNode(id)

    if (!node?.canSelect()) {
      return
    }

    this._selected.value = [id]
    this.emitter.emit('selectionchange', this._selected.value)
  }

  /**
   * Select in batch
   */
  selectAll(ids: string[]) {
    const selectIds: string[] = []

    ids.forEach((d) => {
      const node = this.doc.getNode(d)

      if (node?.canSelect()) {
        selectIds.push(d)
      }
    })

    this._selected.value = selectIds

    this.emitter.emit('selectionchange', this._selected.value)
  }

  /**
   * Clear the selection
   */
  clear() {
    if (this._selected.value.length < 1) {
      return
    }
    this._selected.value = []
    this.emitter.emit('selectionchange', this._selected.value)
  }

  /**
   * Normalize the selection
   */
  dispose() {
    const l = this._selected.value.length
    let i = l
    while (i-- > 0) {
      const id = this._selected.value[i]
      if (!this.doc.hasNode(id)) {
        this._selected.value.splice(i, 1)
      }
    }
    if (this._selected.value.length !== l) {
      this.emitter.emit('selectionchange', this._selected.value)
    }
  }

  /**
   * Add to the selection
   */
  add(id: string) {
    if (this._selected.value.indexOf(id) > -1) {
      return
    }

    this._selected.value.push(id)
    this.emitter.emit('selectionchange', this._selected.value)
  }

  /**
   * Whether it is selected
   */
  has(id: string) {
    return this._selected.value.indexOf(id) > -1
  }

  /**
   * Remove from the selection
   */
  remove(id: string) {
    const i = this._selected.value.indexOf(id)
    if (i > -1) {
      this._selected.value.splice(i, 1)
      this.emitter.emit('selectionchange', this._selected.value)
    }
  }

  /**
   * Whether the selection contains the node
   */
  containsNode(node: INode, excludeRoot = false) {
    for (const id of this._selected.value) {
      const parent = this.doc.getNode(id)
      if (excludeRoot && parent?.contains(this.doc.focusNode!)) {
        continue
      }
      if (parent?.contains(node)) {
        return true
      }
    }
    return false
  }

  /**
   * Get the selected nodes
   */
  getNodes(): INode[] {
    const nodes: INode[] = []
    for (const id of this._selected.value) {
      const node = this.doc.getNode(id)
      if (node) {
        nodes.push(node)
      }
    }
    return nodes
  }

  /**
   * Get the top-level selected nodes. Use case: when dragging, the mask covers only the top-most layer
   */
  getTopNodes(includeRoot = false) {
    const nodes: INode[] = []
    for (const id of this._selected.value) {
      const node = this.doc.getNode(id)
      // Exclude the root node
      if (!node || (!includeRoot && node.contains(this.doc.focusNode!))) {
        continue
      }
      let i = nodes.length
      let isTop = true
      while (i-- > 0) {
        const n = comparePosition(nodes[i], node)
        // nodes[i] contains node
        if (n === PositionNO.Contains || n === PositionNO.TheSame) {
          isTop = false
          break
        } else if (n === PositionNO.ContainedBy) {
          // node contains nodes[i], delete nodes[i]
          nodes.splice(i, 1)
        }
      }
      // node is top item, push to nodes
      if (isTop) {
        nodes.push(node)
      }
    }
    return nodes
  }

  onSelectionChange(fn: (ids: string[]) => void): () => void {
    this.emitter.on('selectionchange', fn)
    return () => {
      this.emitter.removeListener('selectionchange', fn)
    }
  }
}
