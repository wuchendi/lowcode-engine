import type {
  IPublicModelNode,
  IPublicTypeLocationData,
} from '@cdlab996/lowcode-types'
import { isObject } from '../is-object'

export function isLocationData<Node = IPublicModelNode>(
  obj: any,
): obj is IPublicTypeLocationData<Node> {
  if (!isObject(obj)) {
    return false
  }
  return 'target' in obj && 'detail' in obj
}
