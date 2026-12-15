import { isElement } from '@cdlab996/lowcode-protocol'
import type { ReactInstance } from 'react'
import { isDOMNode } from './is-dom-node'

const PORTAL = 4 // the fiber tag

export const getReactInternalFiber = (el: any) => {
  return el._reactInternals || el._reactInternalFiber
}

/**
 * The fiber of the current tree: an instance keeps its first one, which every
 * other update leaves behind. None once unmounted.
 */
function currentFiber(fiber: any): any {
  if (!fiber.return) return fiber.stateNode?.current
  for (
    let child = currentFiber(fiber.return)?.child;
    child;
    child = child.sibling
  ) {
    if (child === fiber || child === fiber.alternate) return child
  }
  return null
}

/** The outermost DOM nodes below a fiber, those in portals apart. */
function collectNodes(
  fiber: any,
  nodes: Array<Element | Text>,
  portaled: Array<Element | Text>,
) {
  for (let child = fiber.child; child; child = child.sibling) {
    if (child.stateNode && isDOMNode(child.stateNode)) {
      nodes.push(child.stateNode)
    } else {
      collectNodes(child, child.tag === PORTAL ? portaled : nodes, portaled)
    }
  }
}

/**
 * The DOM nodes of an instance: what it renders in place, without its popups,
 * or elsewhere when that is all (a dialog).
 */
export function reactFindDOMNodes(
  elem: ReactInstance | null,
): Array<Element | Text> | null {
  if (!elem) {
    return null
  }
  if (isElement(elem)) {
    return [elem]
  }
  const fiber = getReactInternalFiber(elem)
  const current = fiber && currentFiber(fiber)
  if (!current) {
    return null
  }
  const nodes: Array<Element | Text> = []
  const portaled: Array<Element | Text> = []
  collectNodes(current, nodes, portaled)
  if (nodes.length > 0) return nodes
  return portaled.length > 0 ? portaled : null
}
