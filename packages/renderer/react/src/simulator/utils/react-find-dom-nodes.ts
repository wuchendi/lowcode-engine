import { isElement } from '@cdlab996/lowcode-utils'
import type { ReactInstance } from 'react'
import { isDOMNode } from './is-dom-node'

export const getReactInternalFiber = (el: any) => {
  return el._reactInternals || el._reactInternalFiber
}

function elementsFromFiber(fiber: any, elements: Array<Element | Text>) {
  if (fiber) {
    if (fiber.stateNode && isDOMNode(fiber.stateNode)) {
      elements.push(fiber.stateNode)
    } else if (fiber.child) {
      // deep fiberNode.child
      elementsFromFiber(fiber.child, elements)
    }

    if (fiber.sibling) {
      elementsFromFiber(fiber.sibling, elements)
    }
  }
}

export function reactFindDOMNodes(
  elem: ReactInstance | null,
): Array<Element | Text> | null {
  if (!elem) {
    return null
  }
  if (isElement(elem)) {
    return [elem]
  }
  // The host DOM nodes under the instance's fiber (what findDOMNode, removed
  // in React 19, returned the first of)
  const elements: Array<Element | Text> = []
  const fiberNode = getReactInternalFiber(elem)
  elementsFromFiber(fiberNode?.child, elements)
  return elements.length > 0 ? elements : null
}
