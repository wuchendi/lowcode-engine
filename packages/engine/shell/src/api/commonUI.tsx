import type {
  IPublicApiCommonUI,
  IPublicModelPluginContext,
  IPublicModelSettingField,
  IPublicModelSettingTopEntry,
  IPublicTypeContextMenuAction,
  IPublicTypeCustomView,
} from '@cdlab996/lowcode-types'
import type { IEditor } from '@cdlab996/lowcode-editor-core'
import { HelpTip, Title as InnerTitle } from '@cdlab996/lowcode-editor-core'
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
  message,
} from 'antd'
import {
  createSettingFieldView,
  PopupContext,
} from '@cdlab996/lowcode-editor-skeleton'
import { createIcon } from '@cdlab996/lowcode-utils'
import { ContextMenu } from '../components/context-menu'
import {
  editorSymbol,
  settingFieldSymbol,
  settingTopEntrySymbol,
} from '../symbols'
import type { ReactElement } from 'react'

export class CommonUI implements IPublicApiCommonUI {
  [editorSymbol]: IEditor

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

  constructor(editor: IEditor) {
    this[editorSymbol] = editor

    const innerContextMenu = (props: any) => {
      const pluginContext: IPublicModelPluginContext = editor.get(
        'pluginContext',
      ) as IPublicModelPluginContext
      return <ContextMenu {...props} pluginContext={pluginContext} />
    }

    innerContextMenu.create = (
      menus: IPublicTypeContextMenuAction[],
      event: MouseEvent,
    ) => {
      const pluginContext: IPublicModelPluginContext = editor.get(
        'pluginContext',
      ) as IPublicModelPluginContext
      return ContextMenu.create(pluginContext, menus, event)
    }

    this.ContextMenu = innerContextMenu
  }

  get HelpTip() {
    return HelpTip
  }

  get Title() {
    return InnerTitle
  }

  createSettingFieldView(
    field: IPublicModelSettingField | IPublicTypeCustomView,
    parent: IPublicModelSettingField | IPublicModelSettingTopEntry,
    index?: number,
  ) {
    const inner = (target: any) =>
      target?.[settingFieldSymbol] ?? target?.[settingTopEntrySymbol] ?? target
    return createSettingFieldView(inner(field), inner(parent), index)
  }

  get PopupContext(): IPublicApiCommonUI['PopupContext'] {
    return PopupContext as never
  }
}
