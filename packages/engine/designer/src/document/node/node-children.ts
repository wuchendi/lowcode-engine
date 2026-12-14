import type { IEventBus } from '@cdlab996/lowcode-editor-core'
import { createModuleEventBus } from '@cdlab996/lowcode-editor-core'
import type {
  IPublicModelNodeChildren,
  IPublicTypeDisposable,
  IPublicTypeNodeData,
} from '@cdlab996/lowcode-types'
import { IPublicEnumTransformStage } from '@cdlab996/lowcode-types'
import { isNodeSchema, shallowEqual } from '@cdlab996/lowcode-utils'
import { shallowReactive } from '@vue/reactivity'
import type { NodeRemoveOptions } from '../../types'
import { foreachReverse } from '../../utils/tree'
import type { INode } from './node'

export interface IOnChangeOptions {
  type: string
  node: INode
}

export class NodeChildren
  implements
    Omit<
      IPublicModelNodeChildren<INode>,
      'importSchema' | 'exportSchema' | 'isEmpty' | 'notEmpty'
    >
{
  readonly children: INode[] = shallowReactive([])

  private emitter: IEventBus = createModuleEventBus('NodeChildren')

  /**
   * Number of elements
   */
  get size(): number {
    return this.children.length
  }

  get isEmptyNode(): boolean {
    return this.size < 1
  }
  get notEmptyNode(): boolean {
    return this.size > 0
  }

  get length(): number {
    return this.children.length
  }

  private purged = false

  get [Symbol.toStringTag]() {
    // Keep backward compatibility
    return 'Array'
  }

  constructor(
    readonly owner: INode,
    data: IPublicTypeNodeData | IPublicTypeNodeData[],
  ) {
    for (const child of Array.isArray(data) ? data : [data]) {
      if (child)
        this.children.push(this.owner.document?.createNode(child) as INode)
    }
  }

  internalInitParent() {
    this.children.forEach((child) => child.internalSetParent(this.owner))
  }

  /**
   * Export the schema
   */
  export(
    stage: IPublicEnumTransformStage = IPublicEnumTransformStage.Save,
  ): IPublicTypeNodeData[] {
    return this.children.map((node) => {
      const data = node.export(stage)
      if (node.isLeafNode && IPublicEnumTransformStage.Save === stage) {
        // FIXME: filter empty
        return data.children as IPublicTypeNodeData
      }
      return data
    })
  }

  import(data?: IPublicTypeNodeData | IPublicTypeNodeData[], checkId = false) {
    data = (data ? (Array.isArray(data) ? data : [data]) : []).filter(
      (d) => !!d,
    )

    const originChildren = this.children.slice()
    this.children.forEach((child) => child.internalSetParent(null))

    const children = new Array<INode>(data.length)
    for (let i = 0, l = data.length; i < l; i++) {
      const child = originChildren[i]
      const item = data[i]

      let node: INode | undefined | null
      if (
        isNodeSchema(item) &&
        !checkId &&
        child &&
        child.componentName === item.componentName
      ) {
        node = child
        node.import(item)
      } else {
        node = this.owner.document?.createNode(item)
        child?.purge()
      }

      if (node) {
        children[i] = node
      }
    }

    for (let i = data.length; i < originChildren.length; i++) {
      originChildren[i].purge()
    }

    this.children.splice(0, this.children.length, ...children)
    this.internalInitParent()
    if (!shallowEqual(children, originChildren)) {
      this.emitter.emit('change')
    }
  }

  /**
   * Internal method, do not use: sets the children to nodes that left their
   * old parents or were just created
   */
  internalSetChildren(nodes: INode[]) {
    this.children.splice(0, this.children.length, ...nodes)
    this.internalInitParent()
    this.emitter.emit('change')
  }

  /**
   *
   */
  isEmpty() {
    return this.isEmptyNode
  }

  notEmpty() {
    return this.notEmptyNode
  }

  /**
   * Purge and destroy
   */
  purge() {
    if (this.purged) {
      return
    }
    this.purged = true
    this.children.forEach((child) => {
      child.purge()
    })
  }

  unlinkChild(node: INode) {
    const i = this.children.map((d) => d.id).indexOf(node.id)
    if (i < 0) {
      return false
    }
    this.children.splice(i, 1)
    this.emitter.emit('change', {
      type: 'unlink',
      node,
    })
  }

  /**
   * Delete a node
   */
  delete(node: INode): boolean {
    return this.internalDelete(node)
  }

  /**
   * Delete a node
   */
  internalDelete(
    node: INode,
    purge = false,
    useMutator = true,
    options: NodeRemoveOptions = {},
  ): boolean {
    node.internalPurgeStart()
    if (node.isParentalNode) {
      foreachReverse(
        node.children!,
        (subNode: INode) => {
          subNode.remove(useMutator, purge, options)
        },
        (iterable, idx) => (iterable as NodeChildren).get(idx),
      )
      foreachReverse(
        node.slots,
        (slotNode: INode) => {
          slotNode.remove(useMutator, purge)
        },
        (iterable, idx) => (iterable as [])[idx],
      )
    }
    // Record the index before removing node from children; internalSetParent performs the removal (unlink)
    const i = this.children.map((d) => d.id).indexOf(node.id)
    if (purge) {
      // should set parent null
      node.internalSetParent(null, useMutator)
      try {
        node.purge()
      } catch (err) {
        console.error(err)
      }
    }
    const { document } = node
    /* istanbul ignore next */
    const editor = node.document?.designer.editor
    editor?.eventBus.emit('node.remove', { node, index: i })
    document?.unlinkNode(node)
    document?.selection.remove(node.id)
    document?.destroyNode(node)
    this.emitter.emit('change', {
      type: 'delete',
      node,
    })
    if (useMutator) {
      this.reportModified(node, this.owner, {
        type: 'remove',
        propagated: false,
        isSubDeleting: this.owner.isPurging,
        removeIndex: i,
        removeNode: node,
      })
    }
    // When purge is true, internalSetParent has already removed the child
    if (i > -1 && !purge) {
      this.children.splice(i, 1)
    }
    return false
  }

  insert(node: INode, at?: number | null): void {
    this.internalInsert(node, at, true)
  }

  /**
   * Insert a node and return the new length
   */
  internalInsert(node: INode, at?: number | null, useMutator = true): void {
    const { children } = this
    let index = at == null || at === -1 ? children.length : at

    const i = children.map((d) => d.id).indexOf(node.id)

    if (node.parent) {
      const editor = node.document?.designer.editor
      editor?.eventBus.emit('node.remove.topLevel', {
        node,
        index: node.index,
      })
    }

    if (i < 0) {
      if (index < children.length) {
        children.splice(index, 0, node)
      } else {
        children.push(node)
      }
      node.internalSetParent(this.owner, useMutator)
    } else {
      if (index > i) {
        index -= 1
      }

      if (index === i) {
        return
      }

      children.splice(i, 1)
      children.splice(index, 0, node)
    }

    this.emitter.emit('change', {
      type: 'insert',
      node,
    })
    this.emitter.emit('insert', node)
    /* istanbul ignore next */
    const editor = node.document?.designer.editor
    editor?.eventBus.emit('node.add', { node })
    if (useMutator) {
      this.reportModified(node, this.owner, { type: 'insert' })
    }

    // check condition group
    if (node.conditionGroup) {
      if (
        !(
          // just sort at condition group
          (node.prevSibling &&
            node.prevSibling.conditionGroup === node.conditionGroup) ||
          (node.nextSibling &&
            node.nextSibling.conditionGroup === node.conditionGroup)
        )
      ) {
        node.setConditionGroup(null)
      }
    }
    if (node.prevSibling && node.nextSibling) {
      const { conditionGroup } = node.prevSibling
      // insert at condition group
      if (
        conditionGroup &&
        conditionGroup === node.nextSibling.conditionGroup
      ) {
        node.setConditionGroup(conditionGroup)
      }
    }
  }

  /**
   * Get the node's index
   */
  indexOf(node: INode): number {
    return this.children.map((d) => d.id).indexOf(node.id)
  }

  /**
   *
   */
  splice(start: number, deleteCount: number, node?: INode): INode[] {
    let removedNode: INode[]
    if (node) {
      removedNode = this.children.splice(start, deleteCount, node)
      node.internalSetParent(this.owner)
    } else {
      removedNode = this.children.splice(start, deleteCount)
    }

    removedNode.forEach((d) => d?.purge())

    return removedNode
  }

  /**
   * Get the node at an index
   */
  get(index: number): INode | null {
    return this.children.length > index ? this.children[index] : null
  }

  /**
   * Whether the node exists
   */
  has(node: INode) {
    return this.indexOf(node) > -1
  }

  /**
   * Iterator
   */
  [Symbol.iterator](): { next(): { value: INode } } {
    let index = 0
    const { children } = this
    const length = children.length || 0
    return {
      next() {
        if (index < length) {
          return {
            value: children[index++],
            done: false,
          }
        }
        return {
          value: undefined as any,
          done: true,
        }
      },
    }
  }

  /**
   * Iterate
   */
  forEach(fn: (item: INode, index: number) => void): void {
    this.children.forEach((child, index) => {
      return fn(child, index)
    })
  }

  /**
   * Iterate
   */
  map<T>(fn: (item: INode, index: number) => T): T[] | null {
    return this.children.map((child, index) => {
      return fn(child, index)
    })
  }

  every(fn: (item: INode, index: number) => any): boolean {
    return this.children.every((child, index) => fn(child, index))
  }

  some(fn: (item: INode, index: number) => any): boolean {
    return this.children.some((child, index) => fn(child, index))
  }

  filter(fn: (item: INode, index: number) => any): any {
    return this.children.filter(fn)
  }

  find(fn: (item: INode, index: number) => boolean): INode | undefined {
    return this.children.find(fn)
  }

  reduce(fn: (acc: any, cur: INode) => any, initialValue: any): void {
    return this.children.reduce(fn, initialValue)
  }

  reverse() {
    return this.children.reverse()
  }

  mergeChildren(
    remover: (node: INode, idx: number) => boolean,
    adder: (children: INode[]) => IPublicTypeNodeData[] | null,
    sorter: (firstNode: INode, secondNode: INode) => number,
  ): any {
    let changed = false
    if (remover) {
      const willRemove = this.children.filter(remover)
      if (willRemove.length > 0) {
        willRemove.forEach((node) => {
          const i = this.children.map((d) => d.id).indexOf(node.id)
          if (i > -1) {
            this.children.splice(i, 1)
            node.remove(false)
          }
        })
        changed = true
      }
    }
    if (adder) {
      const items = adder(this.children)
      if (items && items.length > 0) {
        items.forEach((child: IPublicTypeNodeData) => {
          const node: INode | null = this.owner.document?.createNode(child)
          node && this.children.push(node)
          node?.internalSetParent(this.owner)
          /* istanbul ignore next */
          const editor = node?.document?.designer.editor
          editor?.eventBus.emit('node.add', { node })
        })
        changed = true
      }
    }
    if (sorter) {
      this.children.sort(sorter)
      changed = true
    }
    if (changed) {
      this.emitter.emit('change')
    }
  }

  onChange(fn: (info?: IOnChangeOptions) => void): IPublicTypeDisposable {
    this.emitter.on('change', fn)
    return () => {
      this.emitter.removeListener('change', fn)
    }
  }

  onInsert(fn: (node: INode) => void) {
    this.emitter.on('insert', fn)
    return () => {
      this.emitter.removeListener('insert', fn)
    }
  }

  private reportModified(node: INode, owner: INode, options = {}) {
    if (!node) {
      return
    }
    if (node.isRootNode) {
      return
    }
    const callbacks = owner.componentMeta?.advanced.callbacks
    if (callbacks?.onSubtreeModified) {
      try {
        callbacks?.onSubtreeModified.call(
          node.internalToShellNode(),
          owner.internalToShellNode()!,
          options,
        )
      } catch (e) {
        console.error(
          'error when execute advanced.callbacks.onSubtreeModified',
          e,
        )
      }
    }

    if (owner.parent && !owner.parent.isRootNode) {
      this.reportModified(node, owner.parent, { ...options, propagated: true })
    }
  }
}

export interface INodeChildren extends NodeChildren {}
