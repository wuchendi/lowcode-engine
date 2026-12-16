import type { TransformedComponentMetadata } from './'

export type MetadataTransducer = (
  prev: TransformedComponentMetadata,
) => TransformedComponentMetadata
