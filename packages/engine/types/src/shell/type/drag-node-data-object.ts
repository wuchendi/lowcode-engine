import type { IPublicTypeNodeSchema } from './'
import type { IPublicEnumDragObjectType } from '../enum'

export interface IPublicTypeDragNodeDataObject {
  type: IPublicEnumDragObjectType.NodeData
  data: IPublicTypeNodeSchema | IPublicTypeNodeSchema[]
  thumbnail?: string
  description?: string
  [extra: string]: any
}
