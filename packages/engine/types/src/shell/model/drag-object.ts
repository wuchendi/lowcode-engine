import type { DragObjectType } from '../enum'
import type { NodeSchema } from '../type'
import type { DocumentNode } from './node'

export class DraggedObject {
  type: DragObjectType.Node | DragObjectType.NodeData

  data: NodeSchema | NodeSchema[] | null

  nodes: (DocumentNode | null)[] | null
}
