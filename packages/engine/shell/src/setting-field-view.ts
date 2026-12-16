import type {
  IPublicModelSettingField,
  IPublicModelSettingTopEntry,
  IPublicTypeCustomView,
} from '@cdlab996/lowcode-types'
import { createSettingFieldView as innerCreateSettingFieldView } from '@cdlab996/lowcode-workbench'
import { settingFieldSymbol, settingTopEntrySymbol } from './symbols'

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
