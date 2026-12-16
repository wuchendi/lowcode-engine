import type { InterpretDataSource as DataSource } from '@cdlab996/lowcode-protocol'
import type {
  AppConfig,
  ComponentsMap,
  I18nMap,
  JSExpression,
  JSFunction,
  JSONObject,
  NpmInfo,
  RootSchema,
} from './'

export interface InternalUtils {
  name: string
  type: 'function'
  content: JSFunction | JSExpression
}

export interface ExternalUtils {
  name: string
  type: 'npm' | 'tnpm'
  content: NpmInfo
}

export type UtilItem = InternalUtils | ExternalUtils
export type UtilsMap = UtilItem[]
/**
 * Application schema
 */

export interface ProjectSchema<T = RootSchema> {
  id?: string
  /**
   * Protocol version of the application
   */
  version: string
  /**
   * Component mapping of the application
   */
  componentsMap: ComponentsMap
  /**
   * Component trees of all pages and low-code components of the application
   * Low-code business component tree:
   * an array of length 1 that holds only the root container (a low-code business component container)
   */
  componentsTree: T[]
  /**
   * i18n messages
   */
  i18n?: I18nMap
  /**
   * Application-wide custom functions or third-party utilities
   */
  utils?: UtilsMap
  /**
   * Application-wide constants
   */
  constants?: JSONObject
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
  config?: AppConfig & Record<string, unknown>
  /**
   * Application metadata
   */
  meta?: Record<string, any>
}
