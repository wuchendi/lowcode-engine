import type { ReactNode } from 'react'
import type { IPublicTypeActionContentObject } from './'

/**
 * @todo toolbar action
 */

export interface IPublicTypeComponentAction {
  /**
   * behaviorName
   */
  name: string

  /**
   * Menu name
   */
  content: string | ReactNode | IPublicTypeActionContentObject

  /**
   * Sub-items
   */
  items?: IPublicTypeComponentAction[]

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
