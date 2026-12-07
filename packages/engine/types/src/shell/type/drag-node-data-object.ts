import type { IPublicEnumDragObjectType } from '../enum'
import type { IPublicTypeNodeSchema } from './'

export interface IPublicTypeDragNodeDataObject {
  type: IPublicEnumDragObjectType.NodeData
  data: IPublicTypeNodeSchema | IPublicTypeNodeSchema[]
  thumbnail?: string
  description?: string
  [extra: string]: any
}
