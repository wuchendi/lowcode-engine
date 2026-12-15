import type { ISetters } from '@cdlab996/lowcode-engine-core'
import type { Disposables } from '@cdlab996/lowcode-shared'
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

  constructor(
    innerSetters: ISetters,
    private readonly disposables?: Disposables,
  ) {
    this[innerSettersSymbol] = innerSetters
  }

  /**
   * Get the given setter
   * @param type
   * @returns
   */
  getSetter = (type: string) => {
    return this[settersSymbol].getSetter(type)
  }

  /**
   * Get the map of all registered setters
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
   * Register a setter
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
    const release = this[settersSymbol].registerSetter(typeOrMaps, setter)
    return this.disposables?.add(release) ?? release
  }

  /** Renders a setter (a registered name or a component) with the given props. */
  createSetterContent = (
    setter: any,
    props: Record<string, any>,
  ): ReactNode => {
    return this[settersSymbol].createSetterContent(setter, props)
  }
}
