import type { LocationChildrenDetail } from '@cdlab996/lowcode-types'
import { LocationDetailType } from '@cdlab996/lowcode-types'
import { isObject } from '../is-object'

export function isLocationChildrenDetail(
  obj: any,
): obj is LocationChildrenDetail {
  if (!isObject(obj)) {
    return false
  }
  return obj.type === LocationDetailType.Children
}
