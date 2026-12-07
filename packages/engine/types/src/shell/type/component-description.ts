import type { IPublicTypeComponentMetadata, IPublicTypeReference } from './'

/**
 * Local component description
 */

export interface IPublicTypeComponentDescription
  extends IPublicTypeComponentMetadata {
  /**
   * @todo add docs @jinchan
   */
  keywords: string[]
  /**
   * Upgraded replacement for the npm field
   */
  reference?: IPublicTypeReference
}
