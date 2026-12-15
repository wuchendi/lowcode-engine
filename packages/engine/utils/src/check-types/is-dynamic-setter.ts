import { isReactClass } from '@cdlab996/lowcode-shared/react'
import type { IPublicTypeDynamicSetter } from '@cdlab996/lowcode-types'
import { isFunction } from '../is-function'

export function isDynamicSetter(obj: any): obj is IPublicTypeDynamicSetter {
  if (!isFunction(obj)) {
    return false
  }
  return !isReactClass(obj)
}
