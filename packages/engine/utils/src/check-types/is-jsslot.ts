import type { JSSlot } from '@cdlab996/lowcode-types'
import { isObject } from '../is-object'

export function isJSSlot(data: any): data is JSSlot {
  if (!isObject(data)) {
    return false
  }
  return data.type === 'JSSlot'
}
