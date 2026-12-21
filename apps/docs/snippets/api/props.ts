import type { DocumentNode } from '@cdlab996/lowcode-types'

declare const node: DocumentNode

// #region prop
node.getProp('size', false)?.remove()

// 插槽里的第一个组件
const footer = node.getProp('footer', false)?.slotNode
footer?.children?.get(0)?.setPropValue('type', 'primary')
// #endregion prop
