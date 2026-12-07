import { isElement } from '@cdlab996/lowcode-utils'
import { getReactInternalFiber } from './react-find-dom-nodes'
import { resolveInstance } from './resolve-instance'

const isLeaf = (instance: any) => instance?.__component_tag === 'leafWrapper'

/**
 * Whether a reported ref is the instance of its node. That is the leaf
 * wrapper of the node, whatever its component gives as the ref: a handle, an
 * inner element, the element of a child node. A node without one, rendered by
 * its parent out of its props (antd's Splitter.Panel) or not found, has its
 * ref only.
 */
export function isNodeInstance(ref: any, nodeId: string): boolean {
  if (isLeaf(ref)) return true
  const instance = resolveInstance(ref)
  const key =
    isElement(instance) &&
    Object.keys(instance).find((key) => key.startsWith('__reactFiber'))
  let fiber = key ? (instance as any)[key] : getReactInternalFiber(instance)
  if (!fiber) return false
  for (; fiber; fiber = fiber.return) {
    const { stateNode } = fiber
    if (isLeaf(stateNode) && stateNode.props.componentId === nodeId) {
      return false
    }
  }
  return true
}
