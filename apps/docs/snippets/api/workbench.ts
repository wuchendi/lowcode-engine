import type { Engine } from '@cdlab996/lowcode-engine'

declare const engine: Engine

// #region item
const outline = engine.workbench.get('outlinePane')
const stop = outline?.onChangeVisible((visible) => {
  console.log(visible ? '打开了大纲树' : '关闭了大纲树')
})
outline?.show()
stop?.()
// #endregion item
