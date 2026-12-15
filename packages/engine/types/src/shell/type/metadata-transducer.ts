import type { IPublicTypeTransformedComponentMetadata } from './'

export type IPublicTypeMetadataTransducer = (
  prev: IPublicTypeTransformedComponentMetadata,
) => IPublicTypeTransformedComponentMetadata
