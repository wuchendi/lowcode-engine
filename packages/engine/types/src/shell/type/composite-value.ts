import type {
  IPublicTypeCompositeArray,
  IPublicTypeCompositeObject,
  IPublicTypeJSExpression,
  IPublicTypeJSFunction,
  IPublicTypeJSONValue,
  IPublicTypeJSSlot,
} from './'

/**
 * 复合类型
 */
export type IPublicTypeCompositeValue =
  | IPublicTypeJSONValue
  | IPublicTypeJSExpression
  | IPublicTypeJSFunction
  | IPublicTypeJSSlot
  | IPublicTypeCompositeArray
  | IPublicTypeCompositeObject
