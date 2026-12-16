import type { ComponentMetadata, Configure, FieldConfig } from './'

/**
 * @todo add docs
 */
export interface TransformedComponentMetadata extends ComponentMetadata {
  configure: Configure & { combined?: FieldConfig[] }
}
