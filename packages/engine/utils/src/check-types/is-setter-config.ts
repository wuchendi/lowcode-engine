import type { SetterConfig } from '@cdlab996/lowcode-types'
import { isObject } from '../is-object'
import { isCustomView } from './is-custom-view'

export function isSetterConfig(obj: any): obj is SetterConfig {
  if (!isObject(obj)) {
    return false
  }
  return 'componentName' in obj && !isCustomView(obj)
}
