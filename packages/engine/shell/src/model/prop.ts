import type { IProp as InnerProp } from '@cdlab996/lowcode-designer'
import type {
  IPublicModelNode,
  IPublicModelProp,
  IPublicTypeCompositeValue,
} from '@cdlab996/lowcode-types'
import { IPublicEnumTransformStage } from '@cdlab996/lowcode-types'
import { propSymbol } from '../symbols'
import { Node as ShellNode } from './node'

export class Prop implements IPublicModelProp {
  private readonly [propSymbol]: InnerProp

  constructor(prop: InnerProp) {
    this[propSymbol] = prop
  }

  static create(prop: InnerProp | undefined | null): IPublicModelProp | null {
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
  get node(): IPublicModelNode | null {
    return ShellNode.create(this[propSymbol].getNode())
  }

  /**
   * return the slot node (only if the current prop represents a slot)
   */
  get slotNode(): IPublicModelNode | null {
    return ShellNode.create(this[propSymbol].slotNode)
  }

  /**
   * judge if it is a prop or not
   */
  get isProp(): boolean {
    return true
  }

  /**
   * Set the value
   * @param val
   */
  setValue(val: IPublicTypeCompositeValue): void {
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
  exportSchema(
    stage: IPublicEnumTransformStage = IPublicEnumTransformStage.Render,
  ) {
    return this[propSymbol].export(stage)
  }
}
