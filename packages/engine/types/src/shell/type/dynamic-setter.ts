import type { IPublicModelSettingPropEntry, IPublicTypeCustomView } from '..'
import type { IPublicTypeSetterConfig } from './setter-config'

export type IPublicTypeDynamicSetter = (
  target: IPublicModelSettingPropEntry,
) => string | IPublicTypeSetterConfig | IPublicTypeCustomView
