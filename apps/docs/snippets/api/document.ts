import type { Engine } from '@cdlab996/lowcode-engine'
import { DragObjectType } from '@cdlab996/lowcode-types'

declare const engine: Engine

// #region edit
const doc = engine.project.currentDocument

if (doc?.root) {
  const data = { componentName: 'Button', children: '确定' }
  const allowed = doc.checkNesting(doc.root, {
    type: DragObjectType.NodeData,
    data,
  })
  if (allowed) doc.insertNode(doc.root, data)?.select()
}
// #endregion edit
