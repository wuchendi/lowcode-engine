import type {
  IPublicTypeBlockSchema,
  IPublicTypeComponentSchema,
  IPublicTypePageSchema,
} from './'

/**
 * @todo
 */
// eslint-disable-next-line max-len
export type IPublicTypeRootSchema =
  | IPublicTypePageSchema
  | IPublicTypeComponentSchema
  | IPublicTypeBlockSchema
