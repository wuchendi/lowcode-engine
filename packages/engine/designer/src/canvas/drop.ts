import type {
  IPublicTypeComponentInstance,
  IPublicTypeLocationChildrenDetail,
  IPublicTypeLocationData,
  IPublicTypeRect,
} from '@cdlab996/lowcode-types'
import { IPublicTypeLocationDetailType } from '@cdlab996/lowcode-types'
import {
  getClosestNode,
  isDragAnyObject,
  isDragNodeObject,
} from '@cdlab996/lowcode-utils'
import type { CanvasPoint, ILocateEvent } from '../designer'
import { getRectTarget, isChildInline, isRowContainer } from '../designer'
import type { IDocumentModel, INode } from '../document'
import { contains, isRootNode } from '../document'
import type { DropContainer } from '../simulator'
import type { CanvasInstances } from './instances'

/** Whether the hooks of a node and of the container it is in let it move. */
export function canMove(node: INode): boolean {
  const { onMoveHook } = node.componentMeta?.advanced.callbacks ?? {}
  if (onMoveHook && !onMoveHook(node.internalToShellNode()!)) return false
  const container = getClosestNode(node.parent, (up) => up.isContainer())
  const { onChildMoveHook } = container?.componentMeta?.advanced.callbacks ?? {}
  return (
    !onChildMoveHook ||
    !!onChildMoveHook(
      node.internalToShellNode()!,
      container!.internalToShellNode()!,
    )
  )
}

/** Where a drop at the event goes: a container, and a place among its children. */
export function locateDrop(
  e: ILocateEvent,
  document: IDocumentModel,
  instances: CanvasInstances,
): IPublicTypeLocationData<INode> | null {
  const found = findDropContainer(e, document, instances)
  if (!found) return null
  const { container, instance } = found
  if (getClosestNode(container, (up) => up.isLocked)) return null
  const edge = instances.rect(instance, container.componentMeta.rootSelector)
  if (!edge) return null

  const detail: IPublicTypeLocationChildrenDetail = {
    type: IPublicTypeLocationDetailType.Children,
    index: 0,
    edge,
  }
  // The designer's drag objects carry its own nodes
  const [dragged] = (e.dragObject?.nodes ?? []) as unknown as INode[]
  const toRoot = dragged?.componentMeta.isModal && document.focusNode
  const nearest = !toRoot && findNearestChild(e, found, instances)
  if (nearest) Object.assign(detail, besideChild(e, nearest, edge, container))
  return {
    target: toRoot || container,
    detail,
    source: `simulator${document.id}`,
    event: e,
  }
}

interface NearestChild {
  node: INode
  index: number
  rect: IPublicTypeRect
  distance: number
  /** Above and below the children, unless the point is in one. */
  top: number
  bottom: number
}

function findNearestChild(
  point: ILocateEvent,
  { container, instance }: DropContainer,
  instances: CanvasInstances,
): NearestChild | null {
  let nearest: NearestChild | null = null
  let top = Number.POSITIVE_INFINITY
  let bottom = Number.NEGATIVE_INFINITY
  const size = container.children?.size ?? 0
  for (let index = 0; index < size; index++) {
    const node = container.children!.get(index)!
    const shown = instances.of(node) ?? []
    // Of a repeated node, the instance in the container below the pointer
    const own =
      shown.length > 1
        ? shown.find(
            (item) =>
              instances.closest(item, container.id)?.instance === instance,
          )
        : shown[0]
    const rect = own && instances.rect(own, node.componentMeta.rootSelector)
    if (!rect) continue
    const distance = distanceToRect(point as CanvasPoint, rect)
    top = Math.min(top, rect.top)
    bottom = Math.max(bottom, rect.bottom)
    if (!nearest || distance < nearest.distance)
      nearest = { node, index, rect, distance, top, bottom }
    if (distance === 0) break
  }
  return nearest && { ...nearest, top, bottom }
}

/** Beside the nearest child, or at a nearer edge of the container. */
function besideChild(
  event: ILocateEvent,
  { node, index, rect, distance, top, bottom }: NearestChild,
  edge: IPublicTypeRect,
  container: INode,
): Pick<IPublicTypeLocationChildrenDetail, 'index' | 'near'> {
  const point = event as CanvasPoint
  const element = getRectTarget(rect)
  const row = !!element && isRowContainer(element.parentElement!)
  const vertical = row || (!!element && isChildInline(element))
  const shellNode = node.internalToShellNode()!

  if (!row && distance !== 0) {
    const toTop = Math.abs(point.canvasY - edge.top)
    const toBottom = Math.abs(point.canvasY - edge.bottom)
    if (Math.min(toTop, toBottom) < distance) {
      const after = toBottom < toTop
      return {
        index: after ? container.children!.size : 0,
        near: {
          node: shellNode,
          pos: after ? 'after' : 'before',
          align: 'H',
          rect: new DOMRect(edge.left, top, edge.width, bottom - top),
        },
      }
    }
  }

  const after = isNearAfter(point, rect, vertical)
  return {
    index: after ? index + 1 : index,
    near: {
      node: shellNode,
      pos: after ? 'after' : 'before',
      align: vertical ? 'V' : 'H',
    },
  }
}

/**
 * The container a drop at the event goes into: the innermost one below the
 * pointer, outside the dragged nodes, that accepts them.
 */
export function findDropContainer(
  { target, dragObject }: ILocateEvent,
  document: IDocumentModel,
  instances: CanvasInstances,
): DropContainer | null {
  if (isDragAnyObject(dragObject)) return null
  const below = instances.at(target)
  const root = document.currentRoot
  let container: INode | null = below?.node ?? root
  if (!container?.isParental()) container = container?.parent || root
  if (isDragNodeObject<INode>(dragObject)) {
    for (const node of [...dragObject.nodes].reverse()) {
      if (contains(node, container!))
        container = node.parent || document.focusNode
    }
  }

  let instance: IPublicTypeComponentInstance | null
  if (!below?.node)
    instance = (container && instances.of(container)?.[0]) ?? null
  else if (below.node === container) instance = below.instance
  else
    instance =
      instances.closest(below.instance, container?.id)?.instance ?? null

  while (container) {
    if (accepts(container, dragObject, document)) return { container, instance }
    container = container.parent
    instance =
      (container && instances.closest(instance, container.id)?.instance) ?? null
  }
  return null
}

function accepts(
  container: INode,
  dragObject: ILocateEvent['dragObject'],
  document: IDocumentModel,
): boolean {
  const focusNode = document.focusNode!
  if (isRootNode(container) || container.contains(focusNode))
    return document.checkNesting(focusNode, dragObject as any)
  return (
    container.componentMeta.isContainer &&
    document.checkNesting(container, dragObject as any)
  )
}

/** 0 for a point in the rect. */
function distanceToRect(point: CanvasPoint, rect: IPublicTypeRect): number {
  const beyond = (at: number, from: number, to: number) =>
    Math.max(from - at, at - to, 0)
  return Math.hypot(
    beyond(point.canvasX, rect.left, rect.right),
    beyond(point.canvasY, rect.top, rect.bottom),
  )
}

/** Whether the point is nearer to the end of the rect than to its start. */
function isNearAfter(
  { canvasX, canvasY }: CanvasPoint,
  rect: IPublicTypeRect,
  vertical: boolean,
): boolean {
  const toStart = Math.abs(canvasY - rect.top)
  const toEnd = Math.abs(canvasY - rect.bottom)
  if (!vertical) return toStart > toEnd
  return (
    Math.abs(canvasX - rect.left) + toStart >
    Math.abs(canvasX - rect.right) + toEnd
  )
}
