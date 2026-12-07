import { isObject } from './check'
import type {
  I18nData,
  JSExpression,
  JSFunction,
  JSSlot,
  NodeSchema,
} from './types'

// Schema type guards, matching @cdlab996/lowcode-utils.

/** A JSExpression; the internal `{ extType: 'function' }` form is a function. */
export function isJSExpression(data: unknown): data is JSExpression {
  return (
    isObject(data) &&
    data.type === 'JSExpression' &&
    data.extType !== 'function'
  )
}

/** A JSFunction, or a JSExpression with `extType: 'function'`. */
export function isJSFunction(data: unknown): data is JSFunction {
  return (
    isObject(data) &&
    (data.type === 'JSFunction' ||
      (data.type === 'JSExpression' && data.extType === 'function'))
  )
}

export function isJSSlot(data: unknown): data is JSSlot {
  return isObject(data) && data.type === 'JSSlot'
}

export function isI18nData(data: unknown): data is I18nData {
  return isObject(data) && data.type === 'i18n'
}

export function isDOMText(data: unknown): data is string {
  return typeof data === 'string'
}

export function isNodeSchema(data: unknown): data is NodeSchema {
  return isObject(data) && 'componentName' in data && !data.isNode
}
