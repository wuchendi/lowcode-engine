import type { DocumentNode } from '..'

export interface OnChangeOptions<Node = DocumentNode> {
  type: string
  node: Node
}
