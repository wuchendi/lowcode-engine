import type {
  CompositeArray,
  CompositeObject,
  JSExpression,
  JSFunction,
  JSONValue,
  JSSlot,
} from './'

/**
 * Composite type
 */
export type CompositeValue =
  | JSONValue
  | JSExpression
  | JSFunction
  | JSSlot
  | CompositeArray
  | CompositeObject
