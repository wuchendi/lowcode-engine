import type { IPublicModelSettingField, IPublicTypeCustomView } from '..'
import type { IPublicTypeSetterConfig } from './setter-config'

export type IPublicTypeDynamicSetter = (
  target: IPublicModelSettingField,
) => string | IPublicTypeSetterConfig | IPublicTypeCustomView
