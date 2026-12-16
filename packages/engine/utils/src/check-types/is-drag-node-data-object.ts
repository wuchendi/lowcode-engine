import type { DragNodeDataObject } from '@cdlab996/lowcode-types'
import { DragObjectType } from '@cdlab996/lowcode-types'
import { isObject } from '../is-object'

export function isDragNodeDataObject(obj: any): obj is DragNodeDataObject {
  if (!isObject(obj)) {
    return false
  }
  return obj.type === DragObjectType.NodeData
}
