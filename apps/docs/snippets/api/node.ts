import type { DocumentModel, DocumentNode } from '@cdlab996/lowcode-types'

declare const doc: DocumentModel

// #region read
const node = doc.selection.node

node?.componentName // 'Button'
node?.getPropValue('size') // 'large'
node?.setPropValue('style.color', 'red')
node?.setExtraPropValue('condition', {
  type: 'JSExpression',
  value: 'this.state.visible',
})
// #endregion read

// #region children
/** 从一个节点开始，访问它和它下面的所有节点 */
export function walk(node: DocumentNode, visit: (node: DocumentNode) => void) {
  visit(node)
  node.slots.forEach((slot) => walk(slot, visit))
  node.children?.forEach((child) => walk(child, visit))
}

if (doc.root) {
  const button = doc.createNode({ componentName: 'Button', children: '返回' })
  // 放在最前面
  if (button) doc.root.children?.insert(button, 0)
}
// #endregion children
