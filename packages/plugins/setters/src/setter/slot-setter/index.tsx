import { CloseOutlined } from '@ant-design/icons'
import { defineSetter } from '@cdlab996/lowcode-engine'
import type { IPublicTypeJSSlot, SetterProps } from '@cdlab996/lowcode-types'
import { isJSSlot } from '@cdlab996/lowcode-utils'
import { Button, Input, Select, Space, Switch } from 'antd'
import React, { Component } from 'react'
import './index.css'
import { intl } from '../../locale'

interface Template {
  // Template label
  label: string
  // Template ID
  value: string
  // Template content
  content: object
}

type SlotValue =
  | (Omit<IPublicTypeJSSlot, 'value'> & {
      value?: IPublicTypeJSSlot['value'] | null
      visible?: boolean
    })
  | null

interface SlotSetterProps extends SetterProps<SlotValue> {
  checkedText?: string
  unCheckedText?: string
  hideParams?: boolean
  // Whether slot params can be set
  supportParams?: boolean
  templates?: Template[]
}

class SlotSetter extends Component<SlotSetterProps> {
  onChangeSwitch = (checked: boolean) => {
    if (checked) {
      this.handleInitial()
    } else {
      this.turnOff()
    }
  }

  /** Nothing in the slot; `null` where nothing means the default. */
  private turnOff = () => {
    const { field, onChange } = this.props
    onChange(isJSSlot(field.getDefaultValue()) ? null : undefined)
  }

  private handleInitial = () => {
    const { onChange, getInitialValue } = this.props
    onChange(getInitialValue())
  }

  // Template select handler
  private onTemplateChange = (value: unknown) => {
    const { onChange, templates = [] } = this.props
    if (value === 'jsslot') {
      this.handleInitial()
    } else if (value === 'disable') {
      this.turnOff()
    } else {
      const template = templates.find((item) => item.value === value)
      if (template) {
        onChange({
          type: 'JSSlot',
          ...template.content,
          name: template.value,
        })
      }
    }
  }

  private slotIsOpen = (initialValue: SlotValue | undefined) => {
    if (initialValue) {
      const { value, visible } = initialValue
      if (value) {
        if (visible == undefined) {
          if (Array.isArray(value)) {
            return value.length > 0
          }
        } else {
          return visible
        }
      }
    }

    return false
  }

  render() {
    const {
      value,
      onChange,
      supportParams,
      hideParams,
      checkedText = intl('Enable'),
      unCheckedText = intl('Disable'),
      templates,
    } = this.props

    const isOpenSlot = this.slotIsOpen(value)

    let switchComponent: React.ReactNode = null
    if (templates) {
      // With templates, switch via a dropdown
      const templateName = value?.name || (isOpenSlot ? 'jsslot' : 'disable')
      switchComponent = (
        <Select
          options={templates.map(({ label, value }) => ({ label, value }))}
          defaultValue={templateName}
          onChange={this.onTemplateChange}
        />
      )
    } else {
      // Otherwise, switch via a toggle
      switchComponent = (
        <Switch
          checked={!!value}
          defaultChecked={isOpenSlot}
          onChange={(checked) => this.onChangeSwitch(checked)}
          size="small"
          checkedChildren={checkedText}
          unCheckedChildren={unCheckedText}
        />
      )
    }

    const params = value && Array.isArray(value.params) ? value.params : null
    return (
      <div className="lc-setter-slot lc-setter-slot-column">
        {switchComponent}
        {!hideParams && value && params ? (
          <Space.Compact className="lc-slot-params">
            <Space.Addon>{intl('SlotParams')}</Space.Addon>
            <Input
              placeholder={intl('SlotParamsPlaceholder')}
              value={params.join(',')}
              onChange={(e) => {
                const val = e.target.value.trim()
                const params = val ? val.split(/ *, */) : []
                onChange({
                  ...value,
                  params: params.length == 0 ? [''] : params,
                })
              }}
            />
            <Button
              icon={<CloseOutlined />}
              onClick={() => {
                onChange({
                  ...value,
                  params: [''],
                })
              }}
            />
          </Space.Compact>
        ) : supportParams ? (
          <Button
            className="lc-slot-params"
            type="primary"
            onClick={() => {
              onChange({
                type: 'JSSlot',
                ...value,
                params: [],
              })
            }}
          >
            {intl('AddSlotParams')}
          </Button>
        ) : null}
      </div>
    )
  }
}

export default defineSetter({
  name: 'SlotSetter',
  title: { type: 'i18n', 'zh-CN': '插槽输入', 'en-US': 'Slot Setter' },
  valueTypes: ['JSSlot'],
  accepts: isJSSlot,
  initialValue: (_field, value): SlotValue =>
    isJSSlot(value) ? value : { type: 'JSSlot', value: value as never },
  recommend: true,
  component: SlotSetter,
})
