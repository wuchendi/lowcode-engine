import type { IProps as InnerProps } from '@cdlab996/lowcode-designer'
import { getConvertedExtraKey } from '@cdlab996/lowcode-designer'
import type {
  IPublicModelNode,
  IPublicModelProp,
  IPublicModelProps,
  IPublicTypeCompositeValue,
} from '@cdlab996/lowcode-types'
import { propsSymbol } from '../symbols'
import { Node as ShellNode } from './node'
import { Prop as ShellProp } from './prop'

export class Props implements IPublicModelProps {
  private readonly [propsSymbol]: InnerProps

  constructor(props: InnerProps) {
    this[propsSymbol] = props
  }

  static create(
    props: InnerProps | undefined | null,
  ): IPublicModelProps | null {
    if (!props) {
      return null
    }
    return new Props(props)
  }

  /**
   * id
   */
  get id(): string {
    return this[propsSymbol].id
  }

  /**
   * Path of these props
   */
  get path(): string[] {
    return this[propsSymbol].path
  }

  /**
   * The node these props belong to
   */
  get node(): IPublicModelNode | null {
    return ShellNode.create(this[propsSymbol].getNode())
  }

  /**
   * Get the prop instance at the given path
   * @param path prop path, e.g. a / a.b / a.0
   * @returns
   */
  getProp(path: string): IPublicModelProp | null {
    return ShellProp.create(this[propsSymbol].getProp(path))
  }

  /**
   * Get the value of the prop at the given path
   * @param path prop path, e.g. a / a.b / a.0
   * @returns
   */
  getPropValue(path: string): any {
    return this.getProp(path)?.getValue()
  }

  /**
   * Get the extra prop instance at the given path.
   *  Note: on export, unlike regular props, it sits next to props instead of under it
   * @param path prop path, e.g. a / a.b / a.0
   * @returns
   */
  getExtraProp(path: string): IPublicModelProp | null {
    return ShellProp.create(
      this[propsSymbol].getProp(getConvertedExtraKey(path)),
    )
  }

  /**
   * Get the value of the extra prop at the given path
   *  Note: on export, unlike regular props, it sits next to props instead of under it
   * @param path prop path, e.g. a / a.b / a.0
   * @returns
   */
  getExtraPropValue(path: string): any {
    return this.getExtraProp(path)?.getValue()
  }

  /**
   * Set the value of the prop at the given path
   * @param path prop path, e.g. a / a.b / a.0
   * @param value value
   * @returns
   */
  setPropValue(path: string, value: IPublicTypeCompositeValue): void {
    return this.getProp(path)?.setValue(value)
  }

  /**
   * Set the value of the extra prop at the given path
   * @param path prop path, e.g. a / a.b / a.0
   * @param value value
   * @returns
   */
  setExtraPropValue(path: string, value: IPublicTypeCompositeValue): void {
    return this.getExtraProp(path)?.setValue(value)
  }

  /**
   * test if the specified key is existing or not.
   * @param key
   * @returns
   */
  has(key: string): boolean {
    return this[propsSymbol].has(key)
  }

  /**
   * add a key with given value
   * @param value
   * @param key
   * @returns
   */
  add(
    value: IPublicTypeCompositeValue,
    key?: string | number | undefined,
  ): any {
    return this[propsSymbol].add(value, key)
  }
}
