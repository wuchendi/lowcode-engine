import type { InterpretDataSource as DataSource } from '@cdlab996/lowcode-protocol'
import type {
  CompositeObject,
  CompositeValue,
  JSExpression,
  JSFunction,
  NodeSchema,
} from './'

/**
 * Container schema
 */
export interface ContainerSchema extends NodeSchema {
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
    [key: string]: CompositeValue
  }
  /**
   * Custom methods
   */
  methods?: {
    [key: string]: JSExpression | JSFunction
  }
  /**
   * Values derived from the state, read as `this.<name>`
   */
  computed?: {
    [key: string]: JSFunction
  }
  /**
   * Callbacks of changes: `source` is a getter, `handler` gets the value
   * and the old value
   */
  watch?: Array<{
    source: JSFunction
    handler: JSFunction
    deep?: boolean
    immediate?: boolean
  }>
  /**
   * Lifecycle methods
   */
  lifeCycles?: {
    // @todo the lifecycle object should become a closed set
    [key: string]: JSExpression | JSFunction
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
  defaultProps?: CompositeObject
}
