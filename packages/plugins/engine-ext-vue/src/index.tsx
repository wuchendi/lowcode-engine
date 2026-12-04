import type { IPublicModelPluginContext } from '@cdlab996/lowcode-types'
import {
  isJSExpression,
  isJSFunction,
  isJSSlot,
  isPlainObject,
} from '@cdlab996/lowcode-utils'
import { DatePicker, TimePicker } from 'antd'
import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'
import React, { Component } from 'react'
import packagesInfo from '../package.json'
import { intl } from './locale'
import EventBindDialog from './plugin/plugin-event-bind-dialog'
import VariableBindDialog from './plugin/plugin-variable-bind-dialog'
import ArraySetter from './setter/array-setter'
import BoolSetter from './setter/bool-setter'
import ClassNameSetter from './setter/classname-setter'
import ColorSetter from './setter/color-setter'
import EventsSetter from './setter/events-setter'
import ExpressionSetter from './setter/expression-setter'
import FunctionSetter from './setter/function-setter'
import I18nSetter from './setter/i18n-setter'
import JsonSetter from './setter/json-setter'
import LibraryIconSetter from './setter/library-icon-setter'
import MixedSetter from './setter/mixed-setter'
import NumberSetter from './setter/number-setter'
import ObjectSetter from './setter/object-setter'
import RadioGroupSetter from './setter/radiogroup-setter'
import SelectSetter from './setter/select-setter'
import SlotSetter from './setter/slot-setter'
import StringSetter from './setter/string-setter'
import StyleSetterV2 from './setter/style-setter'
import TextAreaSetter from './setter/textarea-setter'
import TitleSetter from './setter/title-setter'
import VariableSetter from './setter/variable-setter'

dayjs.extend(customParseFormat)

/** A date value of the schema: a string (or a Date / moment, read the same). */
function toDayjs(value: unknown) {
  if (value == null || value === '') return undefined
  const date = dayjs(value as string)
  return date.isValid() ? date : undefined
}

/** Date pickers keeping ISO strings (the JSON of a moment) in the schema. */
function datePickerSetter(picker?: 'year' | 'month') {
  return class DatePickerSetter extends Component<any, any> {
    render() {
      const { onChange, value, showTime } = this.props
      return (
        <DatePicker
          picker={picker}
          showTime={showTime}
          value={toDayjs(value)}
          onChange={(val) => onChange(val ? val.format() : val)}
        />
      )
    }
  }
}

export const DateSetter = datePickerSetter()
export const DateYearSetter = datePickerSetter('year')
export const DateMonthSetter = datePickerSetter('month')

export class DateRangeSetter extends Component<any, any> {
  render() {
    const { onChange, value } = this.props
    const range = Array.isArray(value) ? value : []
    return (
      <DatePicker.RangePicker
        value={[toDayjs(range[0]) ?? null, toDayjs(range[1]) ?? null]}
        onChange={(vals) =>
          onChange(vals ? vals.map((val) => (val ? val.format() : val)) : vals)
        }
      />
    )
  }
}

export { EventsSetter, ExpressionSetter, JsonSetter }

class StringTimePicker extends Component<any, any> {
  render() {
    const { onChange, value } = this.props
    return (
      <TimePicker
        value={value ? dayjs(value, 'HH:mm:ss') : undefined}
        onChange={(val) => onChange(val ? val.format('HH:mm:ss') : val)}
      />
    )
  }
}

const DataExpressionSetter = {
  component: ExpressionSetter,
  condition: (field: any) => {
    const v = field.getValue()
    return isJSExpression(v)
  },
  valueType: ['JSExpression'],
  defaultProps: { placeholder: intl('ExpressionPlaceholder') },
  title: { type: 'i18n', 'zh-CN': '表达式输入', 'en-US': 'Expression' },
  recommend: true,
}

const DataVariableSetter = {
  component: VariableSetter,
  condition: (field: any) => {
    const v = field.getValue()
    return isJSExpression(v)
  },
  valueType: ['JSExpression'],
  title: { type: 'i18n', 'zh-CN': '变量输入', 'en-US': 'Variable' },
  recommend: true,
}

const FunctionBindSetter = {
  component: FunctionSetter,
  title: { type: 'i18n', 'zh-CN': '函数绑定', 'en-US': 'Function' },
  condition: (field: any) => {
    const v = field.getValue()
    return isJSFunction(v)
  },

  valueType: ['JSFunction'],
}

const DataJsonSetter = {
  component: JsonSetter,
  valueType: ['object', 'array'],
}

const DataArraySetter = {
  component: ArraySetter,
  defaultProps: {},
  title: 'ArraySetter',
  condition: (field: any) => {
    const v = field.getValue()
    return v == null || Array.isArray(v)
  },
  initialValue: [],
  recommend: true,
  valueType: ['array'],
}

const DataObjectSetter = {
  component: ObjectSetter,
  // todo: defaultProps
  defaultProps: {},
  title: 'ObjectSetter', // TODO
  condition: (field: any) => {
    const v = field.getValue()
    return v == null || isPlainObject(v)
  },
  initialValue: {},
  recommend: true,
}

const DataSlotSetter = {
  component: SlotSetter,
  title: {
    type: 'i18n',
    'zh-CN': '插槽输入',
    'en-US': 'Slot Setter',
  },
  condition: (field: any) => {
    return isJSSlot(field.getValue())
  },
  initialValue: (field: any, value: any) => {
    if (isJSSlot(value)) {
      return value
    }
    return {
      type: 'JSSlot',
      value,
    }
  },
  recommend: true,
  valueType: ['JSSlot'],
}

/** The setters, by registered name. */
const setters = {
  StringSetter,
  NumberSetter,
  BoolSetter,
  SelectSetter,
  VariableSetter: DataVariableSetter,
  ExpressionSetter: DataExpressionSetter,
  RadioGroupSetter,
  TextAreaSetter,
  DateSetter,
  TimePicker: StringTimePicker,
  DateYearSetter,
  DateMonthSetter,
  DateRangeSetter,
  EventsSetter,
  ColorSetter,
  JsonSetter: DataJsonSetter,
  StyleSetter: StyleSetterV2,
  // Icons of Element UI and Vant, for the materials of those libraries
  CIconSetter: LibraryIconSetter,
  ClassNameSetter,
  I18nSetter,
  FunctionSetter: FunctionBindSetter,
  MixedSetter,
  SlotSetter: DataSlotSetter,
  ArraySetter: DataArraySetter,
  ObjectSetter: DataObjectSetter,
  TitleSetter,
}

/** Registers the setters and the event / variable binding dialogs. */
const plugin = (ctx: IPublicModelPluginContext) => ({
  init() {
    // React's ComponentClass<any> does not accept classes with a typed
    // getDerivedStateFromProps, hence `never`
    ctx.setters.registerSetter(setters as never)
    ctx.skeleton.add({
      area: 'centerArea',
      type: 'Widget',
      content: EventBindDialog,
      name: 'eventBindDialog',
      props: {},
    })
    ctx.skeleton.add({
      area: 'centerArea',
      type: 'Widget',
      content: VariableBindDialog,
      name: 'variableBindDialog',
      props: {},
    })
  },
})
plugin.pluginName = 'EngineExtPlugin'

const engineExt = {
  name: packagesInfo.name,
  version: packagesInfo.version,
  setters,
  plugin,
}

declare global {
  interface Window {
    AliLowCodeEngineExt: typeof engineExt
  }
}

window.AliLowCodeEngineExt = engineExt
console.log(
  `%c ${engineExt.name} %c v`.concat(engineExt.version, ' '),
  'padding: 2px 1px; border-radius: 3px 0 0 3px; color: #fff; background: #5584ff; font-weight: bold;',
  'padding: 2px 1px; border-radius: 0 3px 3px 0; color: #fff; background: #42c02e; font-weight: bold;',
)
export default engineExt
