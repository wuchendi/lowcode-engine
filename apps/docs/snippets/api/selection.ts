import type { DocumentModel } from '@cdlab996/lowcode-types'

declare const doc: DocumentModel

// #region selection
const { selection } = doc

// 删除选中的组件
for (const node of selection.getTopNodes()) node.remove()

const stop = selection.onSelectionChange((ids) => console.log(ids))
stop()
// #endregion selection

// #region history
const { history } = doc

history.back()

const canUndo = (history.getState() & 1) > 0
const canRedo = (history.getState() & 2) > 0

// 保存之后
history.savePoint()
history.isSavePoint() // false：没有未保存的修改

// #endregion history

export { canRedo, canUndo }
