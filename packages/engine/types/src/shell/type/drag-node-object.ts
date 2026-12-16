import type { DocumentNode } from '..'
import type { DragObjectType } from '../enum'

export interface DragNodeObject<Node = DocumentNode> {
  type: DragObjectType.Node
  nodes: Node[]
}
