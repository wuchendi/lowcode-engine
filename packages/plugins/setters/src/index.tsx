import { definePlugin } from '@cdlab996/lowcode-engine'
import type { IPublicModelPluginContext, Setter } from '@cdlab996/lowcode-types'
import './events'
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
import IconSetter from './setter/library-icon-setter'
import MixedSetter from './setter/mixed-setter'
import NumberSetter from './setter/number-setter'
import ObjectSetter from './setter/object-setter'
import RadioGroupSetter from './setter/radiogroup-setter'
import SelectSetter from './setter/select-setter'
import SlotSetter from './setter/slot-setter'
import StringSetter from './setter/string-setter'
import StyleSetter from './setter/style-setter'
import TextAreaSetter from './setter/textarea-setter'
import TitleSetter from './setter/title-setter'
import variableSetter from './setter/variable-setter'

/** In the order a switch without a list of setters offers and tries them */
const createSetters = ({ events }: IPublicModelPluginContext): Setter[] => [
  StringSetter,
  NumberSetter,
  BoolSetter,
  SelectSetter,
  variableSetter((field) => events.emit('variableBindDialog:open', { field })),
  ExpressionSetter,
  RadioGroupSetter,
  TextAreaSetter,
  DateSetter,
  TimeSetter,
  DateYearSetter,
  DateMonthSetter,
  DateRangeSetter,
  EventsSetter,
  ColorSetter,
  JsonSetter,
  StyleSetter,
  // Icons of Element UI, Element Plus, Vant and Ant Design, for their materials
  IconSetter,
  ClassNameSetter,
  I18nSetter,
  FunctionSetter,
  MixedSetter,
  SlotSetter,
  ArraySetter,
  ObjectSetter,
  TitleSetter,
]

/** Registers the setters and the event / variable binding dialogs. */
export const SettersPlugin = definePlugin({
  name: 'Setters',
  setup(ctx) {
    ctx.setters.register(createSetters(ctx))
    ctx.workbench.add({
      type: 'widget',
      name: 'eventBindDialog',
      area: 'main',
      content: EventBindDialog,
    })
    ctx.workbench.add({
      type: 'widget',
      name: 'variableBindDialog',
      area: 'main',
      content: VariableBindDialog,
    })
  },
})
