import type { InterpretDataSource as DataSource } from '@cdlab996/lowcode-protocol'
import type {
  IPublicTypeAppConfig,
  IPublicTypeComponentsMap,
  IPublicTypeI18nMap,
  IPublicTypeJSExpression,
  IPublicTypeJSFunction,
  IPublicTypeJSONObject,
  IPublicTypeNpmInfo,
  IPublicTypeRootSchema,
} from './'

export interface IPublicTypeInternalUtils {
  name: string
  type: 'function'
  content: IPublicTypeJSFunction | IPublicTypeJSExpression
}

export interface IPublicTypeExternalUtils {
  name: string
  type: 'npm' | 'tnpm'
  content: IPublicTypeNpmInfo
}

export type IPublicTypeUtilItem =
  | IPublicTypeInternalUtils
  | IPublicTypeExternalUtils
export type IPublicTypeUtilsMap = IPublicTypeUtilItem[]
/**
 * Application schema
 */

export interface IPublicTypeProjectSchema<T = IPublicTypeRootSchema> {
  id?: string
  /**
   * Protocol version of the application
   */
  version: string
  /**
   * Component mapping of the application
   */
  componentsMap: IPublicTypeComponentsMap
  /**
   * Component trees of all pages and low-code components of the application
   * Low-code business component tree:
   * an array of length 1 that holds only the root container (a low-code business component container)
   */
  componentsTree: T[]
  /**
   * i18n messages
   */
  i18n?: IPublicTypeI18nMap
  /**
   * Application-wide custom functions or third-party utilities
   */
  utils?: IPublicTypeUtilsMap
  /**
   * Application-wide constants
   */
  constants?: IPublicTypeJSONObject
  /**
   * Application-wide styles
   */
  css?: string
  /**
   * Shared data sources of the application
   */
  dataSource?: DataSource
  /**
   * Application config
   *
   * TODO: remove the `Record<string, unknown>` signature in a later version
   */
  config?: IPublicTypeAppConfig & Record<string, unknown>
  /**
   * Application metadata
   */
  meta?: Record<string, any>
}
