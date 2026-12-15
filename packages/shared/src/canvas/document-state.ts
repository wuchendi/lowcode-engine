import type { DragState } from './protocol'

/** Shows the cursor of a drag over the whole document; `null` ends it. */
export function setDragCursor(state: DragState): void {
  const { classList } = document.documentElement
  classList.toggle('lc-cursor-dragging', state !== null)
  classList.toggle('lc-cursor-copy', state === 'copy')
}

const prevent = (event: Event) => {
  event.preventDefault()
  event.stopPropagation()
}

/** Whether the document lets the user select text and drag it. */
export function setNativeSelection(enabled: boolean): void {
  for (const type of ['selectstart', 'dragstart']) {
    if (enabled) document.removeEventListener(type, prevent, true)
    else document.addEventListener(type, prevent, true)
  }
}
