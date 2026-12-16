import type { ComponentType, ReactElement, ReactNode } from 'react'
import type {
  IPublicTypeHelpTipConfig,
  IPublicTypeI18nData,
  IPublicTypeIconType,
} from '../type'

/** The places in the workbench */
export type WorkbenchArea =
  /** The bar at the top */
  | 'top'
  /** A bar below it, over the whole width too */
  | 'subTop'
  /** A bar above the canvas */
  | 'toolbar'
  /** The bar at the left, and the panels it opens */
  | 'left'
  /** Where the canvas is */
  | 'main'
  /** Below the canvas */
  | 'bottom'
  /** Where the settings are */
  | 'right'

interface ItemConfig {
  /** Names the item in the whole workbench */
  name: string
  contentProps?: Record<string, unknown>
  /** Orders the items of an area, 0 if not given: the lower the earlier */
  index?: number
  /** Disabled until the canvas is ready */
  needsCanvas?: boolean
}

type ItemContent = string | ReactElement | ComponentType<any>

/** Content in a bar or in the main area */
export interface WorkbenchWidget extends ItemConfig {
  type: 'widget'
  area: 'top' | 'subTop' | 'toolbar' | 'left' | 'main'
  /** The side of the bar: `right` at the top, else `left`, or `top` at the left */
  align?: 'left' | 'center' | 'right' | 'top' | 'bottom'
  /** Without it the widget is a button, of the fields below */
  content?: ItemContent
  icon?: IPublicTypeIconType
  /** The tooltip of the icon, or the text of a button without one */
  title?: ReactNode | IPublicTypeI18nData
  onClick?(): void
}

/** A pane that opens and closes */
export interface WorkbenchPanel extends ItemConfig {
  type: 'panel'
  /**
   * `left`: opened by its button in the left bar, one at a time;
   * `bottom`: opened by `show()`, one at a time;
   * `right`: over the settings, open from the start
   */
  area: 'left' | 'bottom' | 'right'
  content: ItemContent
  /** The heading of the panel, and the tooltip of its button */
  title?: ReactNode | IPublicTypeI18nData
  /** Of its button at the left */
  icon?: IPublicTypeIconType
  /** The end of the left bar the button is at, `top` if not given */
  align?: 'top' | 'bottom'
  /** A hint next to the heading */
  help?: IPublicTypeHelpTipConfig
  /** Leaves out the heading with its buttons; the content closes the panel */
  hideTitleBar?: boolean
  /** The width of a floating panel until the user sets one: px, or a CSS width */
  width?: number | string
  /** At the left: beside the canvas, not over it. The user can change it */
  pinned?: boolean
  /** Whether it is open from the start */
  open?: boolean
  /** A drag out of the panel does not close it */
  keepVisibleWhileDragging?: boolean
}

export type WorkbenchItemConfig = WorkbenchWidget | WorkbenchPanel

/** What was added to the workbench */
export interface WorkbenchItem {
  readonly name: string

  /** Whether a widget is shown, or a panel open */
  readonly visible: boolean

  show(): void

  hide(): void

  toggle(): void

  enable(): void

  /** A widget, or the button of a panel, no longer takes clicks. */
  disable(): void

  remove(): void

  onChangeVisible(listener: (visible: boolean) => void): () => void
}

/** What is around the canvas */
export interface Workbench {
  /** Adds a widget or a panel; its name must be free. */
  add(config: WorkbenchItemConfig): WorkbenchItem

  /** The item of that name, whichever plugin added it. */
  get(name: string): WorkbenchItem | undefined
}
