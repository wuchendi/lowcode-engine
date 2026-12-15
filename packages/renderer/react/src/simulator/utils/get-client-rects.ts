import { isElement } from '@cdlab996/lowcode-protocol'

// a range for test TextNode clientRect
const cycleRange = document.createRange()

/** Of an element without a size (the root of a dialog), those of its content. */
function elementRects(element: Element): DOMRect[] {
  const rect = element.getBoundingClientRect()
  if (rect.width && rect.height) return [rect]
  const content = Array.from(element.children)
    .flatMap(elementRects)
    .filter(({ width, height }) => width && height)
  return content.length > 0 ? content : [rect]
}

export function getClientRects(node: Element | Text) {
  if (isElement(node)) {
    return elementRects(node)
  }

  cycleRange.selectNode(node)
  return Array.from(cycleRange.getClientRects())
}
