import type { DocumentNode, TitleContent } from '..'

export interface ExclusiveGroup<Node = DocumentNode> {
  readonly id: string | undefined
  readonly title: TitleContent | undefined
  get firstNode(): Node | null
  setVisible(node: Node): void
}
