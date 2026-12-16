import type { Asset } from '@cdlab996/lowcode-protocol'
import type { ComponentMetadata, Reference } from './'

/**
 * Remote component description
 */
export interface RemoteComponentDescription extends ComponentMetadata {
  /**
   * Export name of the component description; window[exportName] returns the description object
   */
  exportName?: string

  /**
   * Resource URLs of the component description
   */
  url?: Asset

  /**
   * npm info of the component (library)
   */
  package?: {
    npm?: string
  }

  /**
   * Upgraded replacement for the npm field
   */
  reference?: Reference
}
