import type {
  IPublicModelNode,
  IPublicTypeDragNodeObject,
} from '@cdlab996/lowcode-types'
import { IPublicEnumDragObjectType } from '@cdlab996/lowcode-types'
import { isObject } from '../is-object'

export function isDragNodeObject<Node = IPublicModelNode>(
  obj: any,
): obj is IPublicTypeDragNodeObject<Node> {
  if (!isObject(obj)) {
    return false
  }
  return obj.type === IPublicEnumDragObjectType.Node
}
