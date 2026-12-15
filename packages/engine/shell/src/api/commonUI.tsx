import {
  createSettingFieldView as innerCreateSettingFieldView,
  PopupContext,
} from '@cdlab996/lowcode-editor-skeleton'
import {
  ConfigToken,
  HelpTip,
  Title as InnerTitle,
  PluginContextToken,
} from '@cdlab996/lowcode-engine-core'
import type { Container } from '@cdlab996/lowcode-shared'
import type {
  IPublicApiCommonUI,
  IPublicModelSettingField,
  IPublicModelSettingTopEntry,
  IPublicTypeContextMenuAction,
  IPublicTypeCustomView,
} from '@cdlab996/lowcode-types'
import { createIcon } from '@cdlab996/lowcode-utils'
import {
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
import type { ReactElement } from 'react'
import { ContextMenu } from '../components/context-menu'
import { settingFieldSymbol, settingTopEntrySymbol } from '../symbols'

/** The view of a setting field, or of a custom one, under its parent. */
export function createSettingFieldView(
  field: IPublicModelSettingField | IPublicTypeCustomView,
  parent: IPublicModelSettingField | IPublicModelSettingTopEntry,
  index?: number,
) {
  const inner = (target: any) =>
    target?.[settingFieldSymbol] ?? target?.[settingTopEntrySymbol] ?? target
  return innerCreateSettingFieldView(inner(field), inner(parent), index)
}

export class CommonUI implements IPublicApiCommonUI {
  Breadcrumb: IPublicApiCommonUI['Breadcrumb'] = Breadcrumb
  Button: IPublicApiCommonUI['Button'] = Button
  Card: IPublicApiCommonUI['Card'] = Card
  Checkbox: IPublicApiCommonUI['Checkbox'] = Checkbox
  DatePicker: IPublicApiCommonUI['DatePicker'] = DatePicker
  Divider: IPublicApiCommonUI['Divider'] = Divider
  Dropdown: IPublicApiCommonUI['Dropdown'] = Dropdown
  Form: IPublicApiCommonUI['Form'] = Form
  Input: IPublicApiCommonUI['Input'] = Input
  InputNumber: IPublicApiCommonUI['InputNumber'] = InputNumber
  Modal: IPublicApiCommonUI['Modal'] = Modal
  Pagination: IPublicApiCommonUI['Pagination'] = Pagination
  Popover: IPublicApiCommonUI['Popover'] = Popover
  Radio: IPublicApiCommonUI['Radio'] = Radio
  Select: IPublicApiCommonUI['Select'] = Select
  Space: IPublicApiCommonUI['Space'] = Space
  Spin: IPublicApiCommonUI['Spin'] = Spin
  Steps: IPublicApiCommonUI['Steps'] = Steps
  Switch: IPublicApiCommonUI['Switch'] = Switch
  Table: IPublicApiCommonUI['Table'] = Table
  Tabs: IPublicApiCommonUI['Tabs'] = Tabs
  Tooltip: IPublicApiCommonUI['Tooltip'] = Tooltip
  Tree: IPublicApiCommonUI['Tree'] = Tree
  TreeSelect: IPublicApiCommonUI['TreeSelect'] = TreeSelect
  Upload: IPublicApiCommonUI['Upload'] = Upload
  message: IPublicApiCommonUI['message'] = message
  Icon: IPublicApiCommonUI['Icon'] = (props) => <>{createIcon(props)}</>

  ContextMenu: ((props: {
    menus: IPublicTypeContextMenuAction[]
    children: React.ReactElement[] | React.ReactElement
  }) => ReactElement) & {
    create(
      menus: IPublicTypeContextMenuAction[],
      event: MouseEvent | React.MouseEvent,
    ): void
  }

  constructor(services: Container) {
    const config = services.get(ConfigToken)

    const innerContextMenu = (props: any) => {
      if (!config.get('enableContextMenu')) return <>{props.children}</>
      return (
        <ContextMenu
          {...props}
          pluginContext={services.get(PluginContextToken)}
        />
      )
    }

    innerContextMenu.create = (
      menus: IPublicTypeContextMenuAction[],
      event: MouseEvent,
    ) => {
      return ContextMenu.create(services.get(PluginContextToken), menus, event)
    }

    this.ContextMenu = innerContextMenu
  }

  get HelpTip() {
    return HelpTip
  }

  get Title() {
    return InnerTitle
  }

  createSettingFieldView = createSettingFieldView

  get PopupContext(): IPublicApiCommonUI['PopupContext'] {
    return PopupContext as never
  }
}
