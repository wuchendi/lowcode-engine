import type { JSExpression, JSFunction } from '../types'

// JSON values of the schema.
export type JSONValue =
  | boolean
  | string
  | number
  | null
  | undefined
  | JSONArray
  | JSONObject
export type JSONArray = JSONValue[]
export interface JSONObject {
  [key: string]: JSONValue
}

// Values that may also hold expressions and functions.
export type CompositeValue =
  | JSONValue
  | JSExpression
  | JSFunction
  | CompositeArray
  | CompositeObject
export type CompositeArray = CompositeValue[]
export interface CompositeObject {
  [key: string]: CompositeValue
}

/** The `dataSource` of a schema. */
export interface InterpretDataSource {
  list: InterpretDataSourceConfig[]
  dataHandler?: JSFunction
}

/** One entry of `dataSource.list` in a schema. */
export interface InterpretDataSourceConfig {
  id: string
  isInit?: boolean | JSExpression
  isSync?: boolean | JSExpression
  type?: string
  requestHandler?: JSFunction
  dataHandler?: JSFunction
  errorHandler?: JSFunction
  willFetch?: JSFunction
  shouldFetch?: JSFunction
  options?: {
    uri: string | JSExpression
    api?: string | JSExpression
    params?: JSONObject | JSExpression
    method?: string | JSExpression
    isCors?: boolean | JSExpression
    timeout?: number | JSExpression
    headers?: JSONObject | JSExpression
    [option: string]: CompositeValue
  }
  [otherKey: string]: CompositeValue
}

export enum RuntimeDataSourceStatus {
  Initial = 'init',
  Loading = 'loading',
  Loaded = 'loaded',
  Error = 'error',
}
