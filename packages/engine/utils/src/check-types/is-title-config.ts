import { isI18nData } from '@cdlab996/lowcode-protocol'
import type { TitleConfig } from '@cdlab996/lowcode-types'
import { isPlainObject } from '../is-plain-object'

export function isTitleConfig(obj: any): obj is TitleConfig {
  return isPlainObject(obj) && !isI18nData(obj)
}
