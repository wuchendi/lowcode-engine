import type { DocumentNode, DragNodeObject } from '@cdlab996/lowcode-types'
import { DragObjectType } from '@cdlab996/lowcode-types'
import { isObject } from '../is-object'

export function isDragNodeObject<Node = DocumentNode>(
  obj: any,
): obj is DragNodeObject<Node> {
  if (!isObject(obj)) {
    return false
  }
  return obj.type === DragObjectType.Node
}
