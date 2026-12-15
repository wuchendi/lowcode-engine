import type { ReactNode } from 'react'

import type {
  IPublicTypeCustomView,
  IPublicTypeDisposable,
  IPublicTypeRegisteredSetter,
} from '../type'

export interface IPublicApiSetters {
  /**
   * get setter by type
   * @param type
   * @returns
   */
  getSetter(type: string): IPublicTypeRegisteredSetter | null

  /**
   * get map of all registered setters
   * @returns
   */
  getSettersMap(): Map<
    string,
    IPublicTypeRegisteredSetter & {
      type: string
    }
  >

  /**
   * register a setter
   * @param typeOrMaps
   * @param setter
   * @returns
   */
  registerSetter(
    typeOrMaps:
      | string
      | { [key: string]: IPublicTypeCustomView | IPublicTypeRegisteredSetter },
    setter?: IPublicTypeCustomView | IPublicTypeRegisteredSetter | undefined,
  ): IPublicTypeDisposable

  /** Renders a setter (a registered name or a component) with the given props. */
  createSetterContent(setter: any, props: Record<string, any>): ReactNode
}
