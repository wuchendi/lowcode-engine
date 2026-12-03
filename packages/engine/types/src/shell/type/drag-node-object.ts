import type { IPublicModelNode } from '..'
import type { IPublicEnumDragObjectType } from '../enum'

export interface IPublicTypeDragNodeObject<Node = IPublicModelNode> {
  type: IPublicEnumDragObjectType.Node
  nodes: Node[]
}
