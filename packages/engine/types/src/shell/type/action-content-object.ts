import type { DocumentNode } from '../model'
import type { IconType, TipContent } from './'

/**
 * Action description
 */
export interface ActionContentObject {
  /**
   * Icon
   */
  icon?: IconType

  /**
   * Description
   */
  title?: TipContent

  /**
   * Run the action
   */
  action?: (currentNode: DocumentNode) => void
}
