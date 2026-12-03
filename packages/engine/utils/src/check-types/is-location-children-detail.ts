import type { IPublicTypeLocationChildrenDetail } from '@cdlab996/lowcode-types'
import { IPublicTypeLocationDetailType } from '@cdlab996/lowcode-types'
import { isObject } from '../is-object'

export function isLocationChildrenDetail(
  obj: any,
): obj is IPublicTypeLocationChildrenDetail {
  if (!isObject(obj)) {
    return false
  }
  return obj.type === IPublicTypeLocationDetailType.Children
}
