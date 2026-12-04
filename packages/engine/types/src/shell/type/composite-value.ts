import type {
  IPublicTypeCompositeArray,
  IPublicTypeCompositeObject,
  IPublicTypeJSExpression,
  IPublicTypeJSFunction,
  IPublicTypeJSONValue,
  IPublicTypeJSSlot,
} from './'

/**
 * Composite type
 */
export type IPublicTypeCompositeValue =
  | IPublicTypeJSONValue
  | IPublicTypeJSExpression
  | IPublicTypeJSFunction
  | IPublicTypeJSSlot
  | IPublicTypeCompositeArray
  | IPublicTypeCompositeObject
