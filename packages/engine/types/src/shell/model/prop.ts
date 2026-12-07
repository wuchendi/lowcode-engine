import type { IPublicEnumTransformStage } from '../enum'
import type { IPublicTypeCompositeValue, IPublicTypeNodeData } from '../type'
import type { IPublicModelNode } from './'

export interface IPublicModelProp<Node = IPublicModelNode> {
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
   * check if it is a prop or not, and of course always return true
   * @experimental
   */
  get isProp(): boolean

  /**
   * set value for this prop
   * @param val
   */
  setValue(
    val:
      | IPublicTypeCompositeValue
      | IPublicTypeNodeData
      | IPublicTypeNodeData[],
  ): void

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
  exportSchema(stage: IPublicEnumTransformStage): IPublicTypeCompositeValue
}
