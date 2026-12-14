import type { InterpretDataSource as DataSource } from '@cdlab996/lowcode-protocol'
import type {
  IPublicTypeCompositeObject,
  IPublicTypeCompositeValue,
  IPublicTypeJSExpression,
  IPublicTypeJSFunction,
  IPublicTypeNodeSchema,
} from './'

/**
 * Container schema
 */
export interface IPublicTypeContainerSchema extends IPublicTypeNodeSchema {
  /**
   * 'Block' | 'Page' | 'Component';
   */
  componentName: string
  /**
   * File name
   */
  fileName: string
  /**
   * @todo to be documented
   */
  meta?: Record<string, unknown>
  /**
   * Initial container state
   */
  state?: {
    [key: string]: IPublicTypeCompositeValue
  }
  /**
   * Custom methods
   */
  methods?: {
    [key: string]: IPublicTypeJSExpression | IPublicTypeJSFunction
  }
  /**
   * Values derived from the state, read as `this.<name>`
   */
  computed?: {
    [key: string]: IPublicTypeJSFunction
  }
  /**
   * Callbacks of changes: `source` is a getter, `handler` gets the value
   * and the old value
   */
  watch?: Array<{
    source: IPublicTypeJSFunction
    handler: IPublicTypeJSFunction
    deep?: boolean
    immediate?: boolean
  }>
  /**
   * Lifecycle methods
   */
  lifeCycles?: {
    // @todo the lifecycle object should become a closed set
    [key: string]: IPublicTypeJSExpression | IPublicTypeJSFunction
  }
  /**
   * Styles
   */
  css?: string
  /**
   * Async data source config
   */
  dataSource?: DataSource
  /**
   * Default props of the low-code business component
   */
  defaultProps?: IPublicTypeCompositeObject
}
