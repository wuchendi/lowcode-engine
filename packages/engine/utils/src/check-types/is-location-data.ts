import type { DocumentNode, LocationData } from '@cdlab996/lowcode-types'
import { isObject } from '../is-object'

export function isLocationData<Node = DocumentNode>(
  obj: any,
): obj is LocationData<Node> {
  if (!isObject(obj)) {
    return false
  }
  return 'target' in obj && 'detail' in obj
}
