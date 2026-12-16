import type { ReactNode } from 'react'
import type { ActionContentObject } from './'

/**
 * @todo toolbar action
 */

export interface ComponentAction {
  /**
   * behaviorName
   */
  name: string

  /**
   * Menu name
   */
  content: string | ReactNode | ActionContentObject

  /**
   * Sub-items
   */
  items?: ComponentAction[]

  /**
   * Whether to show it
   * always: cannot be disabled
   */
  condition?: boolean | ((currentNode: any) => boolean) | 'always'

  /**
   * Show on the toolbar
   */
  important?: boolean
}
