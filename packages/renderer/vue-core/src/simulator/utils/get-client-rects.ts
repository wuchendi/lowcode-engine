import { isElement } from '@cdlab996/lowcode-protocol'

// a range for test TextNode clientRect
let cycleRange: Range | undefined

const hasArea = ({ width, height }: DOMRect) => width > 0 && height > 0

export function getClientRects(node: Element | Text): DOMRect[] {
  if (!node.parentNode) return []

  if (isElement(node)) {
    const rect = node.getBoundingClientRect()
    if (hasArea(rect) || getComputedStyle(node).overflow !== 'visible') {
      return [rect]
    }
    // Around fixed content (the wrapper of a dialog): the content
    const inner = Array.from(node.children)
      .flatMap(getClientRects)
      .filter(hasArea)
    return inner.length ? inner : [rect]
  }

  cycleRange ??= document.createRange()
  cycleRange.selectNode(node)
  return Array.from(cycleRange.getClientRects())
}
