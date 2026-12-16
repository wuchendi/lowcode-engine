import type { IProp as InnerProp } from '@cdlab996/lowcode-designer'
import type {
  CompositeValue,
  DocumentNode,
  Prop as PublicProp,
} from '@cdlab996/lowcode-types'
import { TransformStage } from '@cdlab996/lowcode-types'
import { propSymbol } from '../symbols'
import { Node as ShellNode } from './node'

export class Prop implements PublicProp {
  private readonly [propSymbol]: InnerProp

  constructor(prop: InnerProp) {
    this[propSymbol] = prop
  }

  static create(prop: InnerProp | undefined | null): PublicProp | null {
    if (!prop) {
      return null
    }
    return new Prop(prop)
  }

  /**
   * id
   */
  get id(): string {
    return this[propSymbol].id
  }

  /**
   * The key
   * get key of prop
   */
  get key(): string | number | undefined {
    return this[propSymbol].key
  }

  /**
   * Path of this prop
   */
  get path(): string[] {
    return this[propSymbol].path
  }

  /**
   * The node this prop belongs to
   */
  get node(): DocumentNode | null {
    return ShellNode.create(this[propSymbol].getNode())
  }

  /**
   * return the slot node (only if the current prop represents a slot)
   */
  get slotNode(): DocumentNode | null {
    return ShellNode.create(this[propSymbol].slotNode)
  }

  /**
   * Set the value
   * @param val
   */
  setValue(val: CompositeValue): void {
    this[propSymbol].setValue(val)
  }

  /**
   * Get the value
   * @returns
   */
  getValue(): any {
    return this[propSymbol].getValue()
  }

  /**
   * Remove the value
   */
  remove(): void {
    this[propSymbol].remove()
  }

  /**
   * Export the value
   * @param stage
   * @returns
   */
  exportSchema(stage: TransformStage = TransformStage.Render) {
    return this[propSymbol].export(stage)
  }
}
