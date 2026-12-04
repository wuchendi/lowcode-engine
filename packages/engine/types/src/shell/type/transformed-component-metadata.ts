import type {
  IPublicTypeComponentMetadata,
  IPublicTypeConfigure,
  IPublicTypeFieldConfig,
} from './'

/**
 * @todo add docs
 */
export interface IPublicTypeTransformedComponentMetadata
  extends IPublicTypeComponentMetadata {
  configure: IPublicTypeConfigure & { combined?: IPublicTypeFieldConfig[] }
}
