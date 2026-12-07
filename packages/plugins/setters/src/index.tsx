import type { IPublicModelPluginContext } from '@cdlab996/lowcode-types'
import { isJSExpression, isJSFunction, isJSSlot } from '@cdlab996/lowcode-utils'
import packagesInfo from '../package.json'
import { intl } from './locale'
import EventBindDialog from './plugin/plugin-event-bind-dialog'
import VariableBindDialog from './plugin/plugin-variable-bind-dialog'
import ArraySetter from './setter/array-setter'
import BoolSetter from './setter/bool-setter'
import ClassNameSetter from './setter/classname-setter'
import ColorSetter from './setter/color-setter'
import {
  DateMonthSetter,
  DateRangeSetter,
  DateSetter,
  DateYearSetter,
  TimeSetter,
} from './setter/date-setter'
import EventsSetter from './setter/events-setter'
import ExpressionSetter from './setter/expression-setter'
import FunctionSetter from './setter/function-setter'
import I18nSetter from './setter/i18n-setter'
import JsonSetter from './setter/json-setter'
import LibraryIconSetter from './setter/library-icon-setter'
import { isIconValue } from './setter/library-icon-setter/value'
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
import { isList, isRecord } from './value'

export {
  DateMonthSetter,
  DateRangeSetter,
  DateSetter,
  DateYearSetter,
  EventsSetter,
  ExpressionSetter,
  JsonSetter,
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
  title: { type: 'i18n', 'zh-CN': 'JSON', 'en-US': 'JSON' },
  // Any value of a schema is JSON
  valueType: [
    'array',
    'object',
    'string',
    'number',
    'boolean',
    'i18n',
    'JSExpression',
    'JSFunction',
    'JSSlot',
  ],
}

const DataArraySetter = {
  component: ArraySetter,
  defaultProps: {},
  title: { type: 'i18n', 'zh-CN': '列表', 'en-US': 'List' },
  condition: (field: any) => isList(field.getValue()),
  initialValue: [],
  recommend: true,
  valueType: ['array'],
}

const DataObjectSetter = {
  component: ObjectSetter,
  // todo: defaultProps
  defaultProps: {},
  title: { type: 'i18n', 'zh-CN': '对象', 'en-US': 'Object' },
  condition: (field: any) => isRecord(field.getValue()),
  initialValue: {},
  recommend: true,
  valueType: ['object'],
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

const DataDateSetter = {
  component: DateSetter,
  title: { type: 'i18n', 'zh-CN': '日期', 'en-US': 'Date' },
  valueType: ['string'],
}

const DataTimeSetter = {
  component: TimeSetter,
  title: { type: 'i18n', 'zh-CN': '时间', 'en-US': 'Time' },
  valueType: ['string'],
}

const DataDateYearSetter = {
  component: DateYearSetter,
  title: { type: 'i18n', 'zh-CN': '年份', 'en-US': 'Year' },
  valueType: ['string'],
}

const DataDateMonthSetter = {
  component: DateMonthSetter,
  title: { type: 'i18n', 'zh-CN': '月份', 'en-US': 'Month' },
  valueType: ['string'],
}

const DataDateRangeSetter = {
  component: DateRangeSetter,
  title: { type: 'i18n', 'zh-CN': '日期范围', 'en-US': 'Date range' },
  valueType: ['array'],
}

const DataColorSetter = {
  component: ColorSetter,
  title: { type: 'i18n', 'zh-CN': '颜色', 'en-US': 'Color' },
  valueType: ['string'],
}

const DataIconSetter = {
  component: LibraryIconSetter,
  title: { type: 'i18n', 'zh-CN': '图标选择', 'en-US': 'Icon' },
  // Other slot content is left to the SlotSetter of the list
  condition: (field: any, props?: object) =>
    isIconValue(field.getValue(), props),
  valueType: ['string', 'JSSlot'],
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
  DateSetter: DataDateSetter,
  TimePicker: DataTimeSetter,
  DateYearSetter: DataDateYearSetter,
  DateMonthSetter: DataDateMonthSetter,
  DateRangeSetter: DataDateRangeSetter,
  EventsSetter,
  ColorSetter: DataColorSetter,
  JsonSetter: DataJsonSetter,
  StyleSetter: StyleSetterV2,
  // Icons of Element UI, Element Plus, Vant and Ant Design, for their materials
  CIconSetter: DataIconSetter,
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
    LowCodeEngineExt: typeof engineExt
  }
}

window.LowCodeEngineExt = engineExt
export default engineExt
