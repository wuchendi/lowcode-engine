import type { TransformStage } from '../enum'
import type { CompositeValue, NodeData } from '../type'
import type { DocumentNode } from './'

export interface Prop<Node = DocumentNode> {
  /**
   * id
   */
  get id(): string

  /**
   * get key of prop
   */
  get key(): string | number | undefined

  /**
   * get path of current prop
   */
  get path(): string[]

  /**
   * get node instance, which this prop belongs to
   */
  get node(): Node | null

  /**
   * return the slot node (only if the current prop represents a slot)
   * @since v1.1.0
   */
  get slotNode(): Node | undefined | null

  /**
   * set value for this prop
   * @param val
   */
  setValue(val: CompositeValue | NodeData | NodeData[]): void

  /**
   * get value of this prop
   */
  getValue(): any

  /**
   * remove value of this prop
   * @since v1.0.16
   */
  remove(): void

  /**
   * export schema
   * @param stage
   */
  exportSchema(stage: TransformStage): CompositeValue
}
