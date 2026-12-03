import type { IPublicTypeActionContentObject } from '@cdlab996/lowcode-types'
import { isObject } from '../is-object'

export function isActionContentObject(
  obj: any,
): obj is IPublicTypeActionContentObject {
  return isObject(obj)
}
