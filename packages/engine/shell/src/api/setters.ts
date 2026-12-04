import type { ISetters } from '@cdlab996/lowcode-editor-core'
import type {
  IPublicApiSetters,
  IPublicTypeCustomView,
  IPublicTypeRegisteredSetter,
} from '@cdlab996/lowcode-types'
import type { ReactNode } from 'react'

const innerSettersSymbol = Symbol('setters')
const settersSymbol = Symbol('setters')

export class Setters implements IPublicApiSetters {
  readonly [innerSettersSymbol]: ISetters

  get [settersSymbol](): ISetters {
    return this[innerSettersSymbol]
  }

  constructor(innerSetters: ISetters) {
    this[innerSettersSymbol] = innerSetters
  }

  /**
   * 获取指定 setter
   * @param type
   * @returns
   */
  getSetter = (type: string) => {
    return this[settersSymbol].getSetter(type)
  }

  /**
   * 获取已注册的所有 settersMap
   * @returns
   */
  getSettersMap = (): Map<
    string,
    IPublicTypeRegisteredSetter & {
      type: string
    }
  > => {
    return this[settersSymbol].getSettersMap()
  }

  /**
   * 注册一个 setter
   * @param typeOrMaps
   * @param setter
   * @returns
   */
  registerSetter = (
    typeOrMaps:
      | string
      | { [key: string]: IPublicTypeCustomView | IPublicTypeRegisteredSetter },
    setter?: IPublicTypeCustomView | IPublicTypeRegisteredSetter | undefined,
  ) => {
    return this[settersSymbol].registerSetter(typeOrMaps, setter)
  }

  /** Renders a setter (a registered name or a component) with the given props. */
  createSetterContent = (
    setter: any,
    props: Record<string, any>,
  ): ReactNode => {
    return this[settersSymbol].createSetterContent(setter, props)
  }
}
