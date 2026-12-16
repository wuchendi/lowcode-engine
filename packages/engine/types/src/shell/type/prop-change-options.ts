import type { DocumentNode, Prop } from '../model'

export interface PropChangeOptions<Node = DocumentNode> {
  key?: string | number
  prop?: Prop
  node: Node
  newValue: any
  oldValue: any
}
