import type { IPublicTypeNodeInstance } from '@cdlab996/lowcode-types'
import type { ComponentInstance } from '../../adapter'
import { getAdapter } from '../../adapter'
import type { CompRootData } from './comp-node'
import {
  ComponentRecord,
  getCompRootData,
  isCompRootHTMLElement,
} from './comp-node'

/** Whose the DOM nodes without a mark are (see `DocumentInstance.getOwners`). */
export type NodeOwners = ReadonlyMap<Node, CompRootData>

const NO_OWNERS: NodeOwners = new Map()

/** The node whose component an element is a root of. */
function ownerOf(
  el: Element | null,
  owners: NodeOwners,
): CompRootData | undefined {
  if (!el) return undefined
  if (isCompRootHTMLElement(el)) {
    const data = getCompRootData(el)
    // An element leaving with a transition outlives its component
    if (getAdapter().isAlive(data.instance)) return data
  }
  return owners.get(el)
}

export function getClosestNodeInstance(
  el: Element,
  specId: string | undefined,
  owners: NodeOwners = NO_OWNERS,
): IPublicTypeNodeInstance<ComponentRecord> | null {
  if (!document.contains(el)) {
    console.warn('The element no longer exists', el)
    return null
  }
  return getClosestNodeInstanceByElement(el, specId, owners)
}

export function getClosestNodeInstanceByComponent(
  instance: ComponentInstance | null,
  specId: string | undefined,
  nodeOf?: (instance: ComponentInstance) => CompRootData | undefined,
): IPublicTypeNodeInstance<ComponentRecord> | null {
  while (instance) {
    // By its element too: one component may be the root of another
    const owner = [
      nodeOf?.(instance),
      ownerOf(instance.$el as Element, NO_OWNERS),
    ].find((data) => data && (!specId || specId === data.nodeId))
    if (owner) {
      const { nodeId, docId, instance } = owner
      return {
        docId,
        nodeId,
        instance: new ComponentRecord(
          docId,
          nodeId,
          getAdapter().instanceId(instance),
        ),
      }
    }
    instance = instance.$parent
  }
  return null
}

export function getClosestNodeInstanceByElement(
  el: Element,
  specId: string | undefined,
  owners: NodeOwners = NO_OWNERS,
): IPublicTypeNodeInstance<ComponentRecord> | null {
  while (el) {
    const owner = ownerOf(el, owners)
    if (owner) {
      const { nodeId, docId, instance } = owner
      if (!specId || specId === nodeId) {
        return {
          docId,
          nodeId,
          instance: new ComponentRecord(
            docId,
            nodeId,
            getAdapter().instanceId(instance),
            isCompRootHTMLElement(el) ? undefined : el,
          ),
        }
      }
    }
    el = el.parentElement as Element
  }
  return null
}
