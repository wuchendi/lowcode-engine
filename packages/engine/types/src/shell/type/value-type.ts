import type { CompositeValue, NodeData } from './'

/**
 * Variable expression
 *
 * The expression reads its context through this
 */
export interface JSExpression {
  type: 'JSExpression'

  /**
   * Expression string
   */
  value: string

  /**
   * Mock value
   *
   * @todo to be specified
   */
  mock?: any

  /**
   * Source code
   *
   * @todo to be specified
   */
  compiled?: string
}

/**
 * Event function type
 * Keeps the same parameters as the original component props and lifecycles (React / mini program), and binds every event function to the same context (the this of the container the component is in)
 */
export interface JSFunction {
  type: 'JSFunction'

  /**
   * Function definition or function expression
   */
  value: string

  /**
   * Source code
   *
   * @todo to be specified
   */
  compiled?: string

  /**
   * Mock value
   *
   * @todo to be specified
   */
  mock?: any

  /**
   * Extra extension fields, e.g. extType, events
   *
   * @todo to be specified
   */
  [key: string]: any
}

/**
 * Slot function type
 *
 * Usually describes a prop that is a ReactNode or a function returning a ReactNode.
 */
export interface JSSlot {
  /**
   * type
   */
  type: 'JSSlot'

  /**
   * @todo to be specified
   */
  title?: string

  /**
   * @todo to be specified
   */
  id?: string

  /**
   * Parameters of the function when a prop is a function returning a ReactNode
   *
   * Children read the parameters through this[paramName].
   */
  params?: string[]

  /**
   * The concrete value.
   */
  value?: NodeData[] | NodeData

  /**
   * Whether the slot is enabled; false means it is not set
   */
  visible?: boolean

  /**
   * @todo to be specified
   */
  name?: string
}

/**
 * JSON primitive types
 */
export type JSONValue =
  boolean | string | number | null | undefined | JSONArray | JSONObject
export type JSONArray = JSONValue[]
export interface JSONObject {
  [key: string]: JSONValue
}

export type CompositeArray = CompositeValue[]
export interface CompositeObject<T = CompositeValue> {
  [key: string]: CompositeValue | T
}
