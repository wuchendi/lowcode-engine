import type { ContextMenuType } from '../enum'
import type { DocumentNode } from '../model'
import type { HelpTipConfig } from './help-tip-config'
import type { I18nData } from './i8n-data'

export interface ContextMenuItem
  extends Omit<ContextMenuAction, 'condition' | 'disabled' | 'items'> {
  disabled?: boolean

  items?: Omit<ContextMenuItem, 'items'>[]
}

export interface ContextMenuAction {
  /**
   * Unique identifier for the action
   */
  name: string

  /**
   * Display title, can be a string or internationalized data
   */
  title?: string | I18nData

  /**
   * Menu item type
   * @see ContextMenuType
   * @default ContextMenuType.MENU_ITEM
   */
  type?: ContextMenuType

  /**
   * Action to execute on click, optional
   */
  action?: (nodes?: DocumentNode[], event?: MouseEvent) => void

  /**
   * Sub-menu items or function to generate child node, optional
   */
  items?:
    | Omit<ContextMenuAction, 'items'>[]
    | ((nodes?: DocumentNode[]) => Omit<ContextMenuAction, 'items'>[])

  /**
   * Function to determine display condition
   */
  condition?: (nodes?: DocumentNode[]) => boolean

  /**
   * Function to determine disabled condition, optional
   */
  disabled?: (nodes?: DocumentNode[]) => boolean

  /**
   * Help tip, optional
   */
  help?: HelpTipConfig
}
