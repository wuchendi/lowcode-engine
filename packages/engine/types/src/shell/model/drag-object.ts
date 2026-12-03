import type { IPublicEnumDragObjectType } from '../enum'
import type { IPublicTypeNodeSchema } from '../type'
import type { IPublicModelNode } from './node'

export class IPublicModelDragObject {
  type: IPublicEnumDragObjectType.Node | IPublicEnumDragObjectType.NodeData

  data: IPublicTypeNodeSchema | IPublicTypeNodeSchema[] | null

  nodes: (IPublicModelNode | null)[] | null
}
