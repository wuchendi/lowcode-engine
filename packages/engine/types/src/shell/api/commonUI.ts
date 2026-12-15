import type {
  Breadcrumb,
  Button,
  Card,
  Checkbox,
  DatePicker,
  Divider,
  Dropdown,
  Form,
  Input,
  InputNumber,
  Modal,
  message,
  Pagination,
  Popover,
  Radio,
  Select,
  Space,
  Spin,
  Steps,
  Switch,
  Table,
  Tabs,
  Tooltip,
  Tree,
  TreeSelect,
  Upload,
} from 'antd'
import type React from 'react'
import type { ReactElement, ReactNode } from 'react'
import type {
  IPublicModelSettingField,
  IPublicModelSettingTopEntry,
} from '../model'
import type {
  IPublicTypeContextMenuAction,
  IPublicTypeCustomView,
  IPublicTypeHelpTipConfig,
  IPublicTypeIconConfig,
  IPublicTypeTipConfig,
  IPublicTypeTitleContent,
  IPublicTypeTitleProps,
} from '../type'

/** Opens content next to the settings pane (`commonUI.PopupContext`). */
export interface IPublicTypeSettingsPopup {
  create(props?: { width?: number; canCloseByOutSideClick?: boolean }): {
    send(content: ReactNode, title: ReactNode): void
    show(target: Element, actionKey?: string): void
    /** Closes the popup if it shows this content. */
    close(): void
  }
}

export interface IPublicApiCommonUI {
  /**
   * Ant Design components (the designer page's `window.antd`): build plugin UI
   * with these to match the engine.
   */
  Breadcrumb: typeof Breadcrumb
  Button: typeof Button
  Card: typeof Card
  Checkbox: typeof Checkbox
  DatePicker: typeof DatePicker
  Divider: typeof Divider
  Dropdown: typeof Dropdown
  Form: typeof Form
  Input: typeof Input
  InputNumber: typeof InputNumber
  Modal: typeof Modal
  Pagination: typeof Pagination
  Popover: typeof Popover
  Radio: typeof Radio
  Select: typeof Select
  Space: typeof Space
  Spin: typeof Spin
  Steps: typeof Steps
  Switch: typeof Switch
  Table: typeof Table
  Tabs: typeof Tabs
  Tooltip: typeof Tooltip
  Tree: typeof Tree
  TreeSelect: typeof TreeSelect
  Upload: typeof Upload
  message: typeof message

  /**
   * An icon of the engine's icon font by name (`{ type: 'close' }`), as
   * `createIcon` draws string icons.
   */
  Icon: React.FC<IPublicTypeIconConfig>

  /**
   * HelpTip component
   */
  get HelpTip(): React.FC<{
    help: IPublicTypeHelpTipConfig

    /**
     * Direction
     * @default 'top'
     */
    direction: IPublicTypeTipConfig['direction']

    /**
     * Size
     * @default 'small'
     */
    size: IPublicTypeIconConfig['size']
  }>

  /**
   * Title component: a title whose `tip` is shown with an antd Tooltip
   */
  get Title(): React.ComponentClass<
    Omit<IPublicTypeTitleProps, 'title'> & {
      title: IPublicTypeTitleContent | undefined
    }
  >

  /**
   * The view of a setting field as the settings pane renders it: setters
   * showing nested settings (object / array setters) render their items with it.
   */
  createSettingFieldView(
    field: IPublicModelSettingField | IPublicTypeCustomView,
    parent: IPublicModelSettingField | IPublicModelSettingTopEntry,
    index?: number,
  ): ReactNode

  /** The popup of the settings pane, where setters open nested settings. */
  get PopupContext(): React.Context<IPublicTypeSettingsPopup>

  get ContextMenu(): ((props: {
    menus: IPublicTypeContextMenuAction[]
    children: React.ReactElement[] | React.ReactElement
  }) => ReactElement) & {
    create(
      menus: IPublicTypeContextMenuAction[],
      event: MouseEvent | React.MouseEvent,
    ): void
  }
}
