import { isReactClass } from '@cdlab996/lowcode-shared/react'
import type { DynamicSetter } from '@cdlab996/lowcode-types'
import { isFunction } from '../is-function'

export function isDynamicSetter(obj: any): obj is DynamicSetter {
  if (!isFunction(obj)) {
    return false
  }
  return !isReactClass(obj)
}
