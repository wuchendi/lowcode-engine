import type {
  IPublicTypeDOMText,
  IPublicTypeI18nData,
  IPublicTypeJSExpression,
  IPublicTypeNodeSchema,
} from './'

export type IPublicTypeNodeData =
  | IPublicTypeNodeSchema
  | IPublicTypeJSExpression
  | IPublicTypeDOMText
  | IPublicTypeI18nData
