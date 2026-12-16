import type { CompositeValue } from '../type'
import type { DocumentNode, Prop as PublicProp } from './'

export interface IBaseModelProps<Prop> {
  /**
   * id
   */
  get id(): string

  /**
   * return path of current props
   */
  get path(): string[]

  /**
   * Get the node instance this props belongs to
   */
  get node(): DocumentNode | null

  /**
   * get prop by path
   * @param path prop path, e.g. a / a.b / a.0
   */
  getProp(path: string): Prop | null

  /**
   * get value of prop by path
   * @param path prop path, e.g. a / a.b / a.0
   */
  getPropValue(path: string): any

  /**
   * get extra prop by path
   * @param path prop path, e.g. a / a.b / a.0
   */
  getExtraProp(path: string): Prop | null

  /**
   * get value of extra prop by path
   * @param path prop path, e.g. a / a.b / a.0
   */
  getExtraPropValue(path: string): any

  /**
   * set value of prop by path
   * @param path prop path, e.g. a / a.b / a.0
   * @param value value
   */
  setPropValue(path: string, value: CompositeValue): void

  /**
   * set value of extra prop by path
   * @param path prop path, e.g. a / a.b / a.0
   * @param value value
   */
  setExtraPropValue(path: string, value: CompositeValue): void

  /**
   * check if the specified key is existing or not.
   * @param key
   * @since v1.1.0
   */
  has(key: string): boolean

  /**
   * add a key with given value
   * @param value
   * @param key
   * @since v1.1.0
   */
  add(value: CompositeValue, key?: string | number | undefined): any
}

export interface Props extends IBaseModelProps<PublicProp> {}
