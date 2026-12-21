import type { Engine } from '@cdlab996/lowcode-engine'

declare const engine: Engine

// #region ready
const { canvas } = engine

canvas.onReady(() => {
  // 每次加载都是新的 document
  const style = canvas.document?.createElement('style')
  if (!style) return
  style.textContent = 'body { background: #f5f5f5 }'
  canvas.document?.head.append(style)
})
// #endregion ready

// #region scroller
const list = document.querySelector<HTMLDivElement>('.my-list')!
const scroller = canvas.createScroller({
  scrollTarget: list,
  bounds: list.getBoundingClientRect(),
})

canvas.dragon?.onDrag((event) => scroller.scrolling(event))
canvas.dragon?.onDragend(() => scroller.cancel())
// #endregion scroller
