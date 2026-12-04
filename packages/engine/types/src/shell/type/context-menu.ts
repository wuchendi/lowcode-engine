import type { IPublicEnumContextMenuType } from '../enum'
import type { IPublicModelNode } from '../model'
import type { IPublicTypeI18nData } from './i8n-data'
import type { IPublicTypeHelpTipConfig } from './widget-base-config'

export interface IPublicTypeContextMenuItem
  extends Omit<
    IPublicTypeContextMenuAction,
    'condition' | 'disabled' | 'items'
  > {
  disabled?: boolean

  items?: Omit<IPublicTypeContextMenuItem, 'items'>[]
}

export interface IPublicTypeContextMenuAction {
  /**
   * Unique identifier for the action
   */
  name: string

  /**
   * Display title, can be a string or internationalized data
   */
  title?: string | IPublicTypeI18nData

  /**
   * Menu item type
   * @see IPublicEnumContextMenuType
   * @default IPublicEnumContextMenuType.MENU_ITEM
   */
  type?: IPublicEnumContextMenuType

  /**
   * Action to execute on click, optional
   */
  action?: (nodes?: IPublicModelNode[], event?: MouseEvent) => void

  /**
   * Sub-menu items or function to generate child node, optional
   */
  items?:
    | Omit<IPublicTypeContextMenuAction, 'items'>[]
    | ((
        nodes?: IPublicModelNode[],
      ) => Omit<IPublicTypeContextMenuAction, 'items'>[])

  /**
   * Function to determine display condition
   */
  condition?: (nodes?: IPublicModelNode[]) => boolean

  /**
   * Function to determine disabled condition, optional
   */
  disabled?: (nodes?: IPublicModelNode[]) => boolean

  /**
   * Help tip, optional
   */
  help?: IPublicTypeHelpTipConfig
}
