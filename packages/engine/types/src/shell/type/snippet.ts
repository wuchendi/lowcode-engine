import type { I18nData, NodeSchema } from './'

/**
 * Available snippets
 *
 * Low-code schemas of the component in different states (there can be several); dragging the component from the panel into the designer inserts the schema defined in snippets into the page schema
 */
export interface Snippet {
  /**
   * Component category title
   */
  title?: string | I18nData
  /**
   * Snippet screenshot
   */
  screenshot?: string
  /**
   * Schema to insert
   */
  schema?: NodeSchema
}
