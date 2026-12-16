import type { ComponentMetadata, Reference } from './'

/**
 * Local component description
 */

export interface ComponentDescription extends ComponentMetadata {
  /**
   * @todo add docs @jinchan
   */
  keywords: string[]
  /**
   * Upgraded replacement for the npm field
   */
  reference?: Reference
}
