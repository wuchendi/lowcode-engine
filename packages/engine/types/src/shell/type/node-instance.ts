import type { ComponentInstance, DocumentNode } from '..'

export interface NodeInstance<T = ComponentInstance, Node = DocumentNode> {
  docId: string
  nodeId: string
  instance: T
  node?: Node | null
}
