import type { IPublicTypeDynamicSetter } from '@cdlab996/lowcode-types'
import { isFunction } from '../is-function'
import { isReactClass } from '../is-react'

export function isDynamicSetter(obj: any): obj is IPublicTypeDynamicSetter {
  if (!isFunction(obj)) {
    return false
  }
  return !isReactClass(obj)
}
