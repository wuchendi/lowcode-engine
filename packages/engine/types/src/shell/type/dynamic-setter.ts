import type { CustomView, SettingField } from '..'
import type { SetterConfig } from './setter-config'

export type DynamicSetter = (
  target: SettingField,
) => string | SetterConfig | CustomView
