import type { ComponentType, ReactElement } from 'react'
import type {
  IPublicTypeIconType,
  IPublicTypeTitleContent,
  IPublicTypeWidgetConfigArea,
  TipContent,
} from './'

export type IPublicTypeHelpTipConfig =
  | string
  | { url?: string; content?: string | ReactElement }

export interface IPublicTypePanelConfigProps
  extends IPublicTypePanelDockPanelProps {
  title?: IPublicTypeTitleContent
  icon?: any // redundant field
  description?: TipContent
  help?: IPublicTypeHelpTipConfig // question-mark help tip
  hiddenWhenInit?: boolean //  when this is true, by default will be hidden
  condition?: (widget: any) => any
  onInit?: (widget: any) => any
  onDestroy?: () => any
  shortcut?: string // toggles show only in specific positions
  enableDrag?: boolean // whether the width can be resized by dragging
  keepVisibleWhileDragging?: boolean // whether to stay visible while dragging inside this panel
}

export interface IPublicTypePanelConfig extends IPublicTypeWidgetBaseConfig {
  type: 'Panel'
  content?:
    | string
    | ReactElement
    | ComponentType<any>
    | IPublicTypePanelConfig[] // as children
  props?: IPublicTypePanelConfigProps
}

export interface IPublicTypeWidgetBaseConfig {
  [extra: string]: any
  type: string
  name: string

  /**
   * Dock area:
   * - 'leftFloatArea' when type is 'Panel';
   * - 'mainArea' when type is 'Widget';
   * - 'leftArea' otherwise;
   */
  area?: IPublicTypeWidgetConfigArea
  props?: Record<string, any>
  content?:
    | string
    | ReactElement
    | ComponentType<any>
    | IPublicTypePanelConfig[]
    | IPublicTypePanelConfig
    // a PanelDock creates its panel from this config, so `type` is optional
    | Partial<IPublicTypePanelConfig>
  contentProps?: Record<string, any>

  /**
   * Priority; a smaller value means higher priority and sorts first
   */
  index?: number
}

export interface IPublicTypePanelDockConfig
  extends IPublicTypeWidgetBaseConfig {
  type: 'PanelDock'

  panelProps?: IPublicTypePanelDockPanelProps

  props?: IPublicTypePanelDockProps

  /** Panel name; used as the title when props.title is absent */
  name: string
}

export interface IPublicTypePanelDockProps {
  [key: string]: any

  size?: 'small' | 'medium' | 'large'

  className?: string

  /** Detailed description, shown as a tip above the title on hover */
  description?: TipContent

  onClick?: () => void

  /**
   * Icon before the panel title
   */
  icon?: IPublicTypeIconType

  /**
   * Panel title
   */
  title?: IPublicTypeTitleContent
}

export interface IPublicTypePanelDockPanelProps {
  [key: string]: any

  /** Whether to hide the panel title bar */
  hideTitleBar?: boolean

  width?: number

  height?: number

  maxWidth?: number

  maxHeight?: number

  area?: IPublicTypeWidgetConfigArea
}

export type IPublicTypeSkeletonConfig =
  | IPublicTypePanelDockConfig
  | IPublicTypeWidgetBaseConfig
