import { isElement } from '@cdlab996/lowcode-utils'

const PORTAL = 4 // the fiber tag

/**
 * The outermost element a node renders around `element`, which its component
 * gave as the ref: the ref may be inside it (the box of a radio, in its
 * label), and then the rest of the component would belong to the parent node.
 */
export function rootElementOf(element: Element, nodeId: string): Element {
  const key = Object.keys(element).find((key) => key.startsWith('__reactFiber'))
  let root = element
  let inPortal = false
  for (
    let fiber = key && (element as any)[key]?.return;
    fiber;
    fiber = fiber.return
  ) {
    const { stateNode } = fiber
    if (stateNode?.__component_tag === 'leafWrapper') {
      // A component may pass its ref to a child, the element of another node
      return stateNode.props.componentId === nodeId ? root : element
    }
    if (fiber.tag === PORTAL) inPortal = true
    else if (!inPortal && isElement(stateNode)) root = stateNode
  }
  return element
}
