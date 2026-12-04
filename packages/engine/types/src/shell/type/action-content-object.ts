import type { IPublicModelNode } from '../model'
import type { IPublicTypeIconType, TipContent } from './'

/**
 * Action description
 */
export interface IPublicTypeActionContentObject {
  /**
   * Icon
   */
  icon?: IPublicTypeIconType

  /**
   * Description
   */
  title?: TipContent

  /**
   * Run the action
   */
  action?: (currentNode: IPublicModelNode) => void
}
