import type { IPublicModelNode } from '../model'
import type { IPublicTypeIconType, TipContent } from './'

/**
 * 动作描述
 */
export interface IPublicTypeActionContentObject {
  /**
   * 图标
   */
  icon?: IPublicTypeIconType

  /**
   * 描述
   */
  title?: TipContent

  /**
   * 执行动作
   */
  action?: (currentNode: IPublicModelNode) => void
}
