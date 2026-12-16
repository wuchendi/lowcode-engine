import type { DragObjectType } from '../enum'
import type { NodeSchema } from './'

export interface DragNodeDataObject {
  type: DragObjectType.NodeData
  data: NodeSchema | NodeSchema[]
  thumbnail?: string
  description?: string
  [extra: string]: any
}
