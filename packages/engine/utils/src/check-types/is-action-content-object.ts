import type { ActionContentObject } from '@cdlab996/lowcode-types'
import { isObject } from '../is-object'

export function isActionContentObject(obj: any): obj is ActionContentObject {
  return isObject(obj)
}
