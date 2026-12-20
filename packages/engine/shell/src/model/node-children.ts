import type {
  INode as InnerNode,
  NodeChildren as InnerNodeChildren,
} from '@cdlab996/lowcode-designer'
import type {
  DocumentNode,
  NodeData,
  NodeChildren as PublicNodeChildren,
} from '@cdlab996/lowcode-types'
import { TransformStage } from '@cdlab996/lowcode-types'
import { nodeChildrenSymbol, nodeSymbol } from '../symbols'
import { Node as ShellNode } from './node'

export class NodeChildren implements PublicNodeChildren {
  private readonly [nodeChildrenSymbol]: InnerNodeChildren

  constructor(nodeChildren: InnerNodeChildren) {
    this[nodeChildrenSymbol] = nodeChildren
  }

  static create(
    nodeChildren: InnerNodeChildren | null,
  ): PublicNodeChildren | null {
    if (!nodeChildren) {
      return null
    }
    return new NodeChildren(nodeChildren)
  }

  /**
   * The node that owns this children instance
   */
  get owner(): DocumentNode | null {
    return ShellNode.create(this[nodeChildrenSymbol].owner)
  }

  /**
   * Number of nodes in children
   */
  get size(): number {
    return this[nodeChildrenSymbol].size
  }

  /**
   * Whether it is empty
   * @returns
   */
  get isEmptyNode(): boolean {
    return this[nodeChildrenSymbol].isEmptyNode
  }

  /**
   * judge if it is not empty
   */
  get notEmptyNode(): boolean {
    return this[nodeChildrenSymbol].notEmptyNode
  }

  /**
   * Delete the given node
   * delete the node
   * @param node
   */
  delete(node: DocumentNode): boolean {
    return this[nodeChildrenSymbol].delete((node as any)?.[nodeSymbol])
  }

  /**
   * Insert a node
   * @param node the node to insert
   * @param at the insertion index
   * @returns
   */
  insert(node: DocumentNode, at?: number | null): void {
    return this[nodeChildrenSymbol].insert((node as any)?.[nodeSymbol], at)
  }

  /**
   * Get the index of the given node
   * @param node
   * @returns
   */
  indexOf(node: DocumentNode): number {
    return this[nodeChildrenSymbol].indexOf((node as any)?.[nodeSymbol])
  }

  /**
   * Like Array splice
   * @param start
   * @param deleteCount
   * @param node
   */
  splice(
    start: number,
    deleteCount: number,
    node?: DocumentNode,
  ): DocumentNode[] {
    const removedNode = this[nodeChildrenSymbol].splice(
      start,
      deleteCount,
      (node as any)?.[nodeSymbol],
    )
    return removedNode.map((item: InnerNode) => ShellNode.create(item)!)
  }

  /**
   * Get the node at the given index
   * @param index
   * @returns
   */
  get(index: number): DocumentNode | null {
    return ShellNode.create(this[nodeChildrenSymbol].get(index))
  }

  /**
   * Whether it contains the given node
   * @param node
   * @returns
   */
  has(node: DocumentNode): boolean {
    return this[nodeChildrenSymbol].has((node as any)?.[nodeSymbol])
  }

  /**
   * Like Array forEach
   * @param fn
   */
  forEach(fn: (node: DocumentNode, index: number) => void): void {
    this[nodeChildrenSymbol].forEach((item: InnerNode, index: number) => {
      fn(ShellNode.create(item)!, index)
    })
  }

  /**
   * Like Array reverse
   */
  reverse(): DocumentNode[] {
    return this[nodeChildrenSymbol].reverse().map((d) => {
      return ShellNode.create(d)!
    })
  }

  /**
   * Like Array map
   * @param fn
   */
  map<T = any>(fn: (node: DocumentNode, index: number) => T): T[] | null {
    return this[nodeChildrenSymbol].map<T>(
      (item: InnerNode, index: number): T => {
        return fn(ShellNode.create(item)!, index)
      },
    )
  }

  /**
   * Like Array every
   * @param fn
   */
  every(fn: (node: DocumentNode, index: number) => boolean): boolean {
    return this[nodeChildrenSymbol].every((item: InnerNode, index: number) => {
      return fn(ShellNode.create(item)!, index)
    })
  }

  /**
   * Like Array some
   * @param fn
   */
  some(fn: (node: DocumentNode, index: number) => boolean): boolean {
    return this[nodeChildrenSymbol].some((item: InnerNode, index: number) => {
      return fn(ShellNode.create(item)!, index)
    })
  }

  /**
   * Like Array filter
   * @param fn
   */
  filter(fn: (node: DocumentNode, index: number) => boolean): any {
    return this[nodeChildrenSymbol]
      .filter((item: InnerNode, index: number) => {
        return fn(ShellNode.create(item)!, index)
      })
      .map((item: InnerNode) => ShellNode.create(item)!)
  }

  /**
   * Like Array find
   * @param fn
   */
  find(
    fn: (node: DocumentNode, index: number) => boolean,
  ): DocumentNode | null {
    return ShellNode.create(
      this[nodeChildrenSymbol].find((item: InnerNode, index: number) => {
        return fn(ShellNode.create(item)!, index)
      }),
    )
  }

  /**
   * Like Array reduce
   * @param fn
   */
  reduce(fn: (acc: any, cur: DocumentNode) => any, initialValue: any): void {
    return this[nodeChildrenSymbol].reduce((acc: any, cur: InnerNode) => {
      return fn(acc, ShellNode.create(cur)!)
    }, initialValue)
  }

  /**
   * Import a schema
   * @param data
   */
  importSchema(data?: NodeData | NodeData[]): void {
    this[nodeChildrenSymbol].import(data)
  }

  /**
   * Export the schema
   * @param stage
   * @returns
   */
  exportSchema(stage: TransformStage = TransformStage.Render): any {
    return this[nodeChildrenSymbol].export(stage)
  }
}
