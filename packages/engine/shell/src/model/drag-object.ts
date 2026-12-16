import type {
  DraggedObject,
  DragNodeDataObject,
  DraggedObject as InnerDragObject,
  NodeSchema,
} from '@cdlab996/lowcode-types'
import { dragObjectSymbol } from '../symbols'
import { Node } from './node'

export class DragObject implements DraggedObject {
  private readonly [dragObjectSymbol]: InnerDragObject

  constructor(dragObject: InnerDragObject) {
    this[dragObjectSymbol] = dragObject
  }

  static create(dragObject: InnerDragObject | null): DraggedObject | null {
    if (!dragObject) {
      return null
    }
    return new DragObject(dragObject)
  }

  get type() {
    return this[dragObjectSymbol].type
  }

  get nodes() {
    const { nodes } = this[dragObjectSymbol]
    if (!nodes) {
      return null
    }
    return nodes.map(Node.create)
  }

  get data(): NodeSchema | NodeSchema[] {
    return (this[dragObjectSymbol] as DragNodeDataObject).data
  }
}
