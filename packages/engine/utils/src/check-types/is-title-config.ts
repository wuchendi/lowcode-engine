import type { TitleConfig } from '@cdlab996/lowcode-types'
import { isPlainObject } from '../is-plain-object'
import { isI18nData } from './is-i18n-data'

export function isTitleConfig(obj: any): obj is TitleConfig {
  return isPlainObject(obj) && !isI18nData(obj)
}
