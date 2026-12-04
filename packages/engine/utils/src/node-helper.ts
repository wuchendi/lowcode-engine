// Types only
import type { IPublicModelNode } from '@cdlab996/lowcode-types'
import type { MouseEvent as ReactMouseEvent } from 'react'

export const getClosestNode = <
  Node extends { readonly parent?: unknown } = IPublicModelNode,
>(
  node: Node | null | undefined,
  until: (n: Node) => boolean,
): Node | undefined => {
  if (!node) {
    return undefined
  }
  if (until(node)) {
    return node
  } else {
    return getClosestNode(node.parent as Node, until)
  }
}

/**
 * Whether the node can be clicked
 * @param {Node} node node
 * @param {unknown} e click event
 * @returns {boolean} whether it can be clicked; true means clickable
 */
export function canClickNode<Node = IPublicModelNode>(
  node: Node,
  e: MouseEvent | ReactMouseEvent,
): boolean {
  // the hook receives the node and the event as the caller passes them
  const hookNode = node as unknown as IPublicModelNode
  const onClickHook = hookNode.componentMeta?.advanced?.callbacks?.onClickHook
  const canClick =
    typeof onClickHook === 'function'
      ? onClickHook(e as MouseEvent, hookNode)
      : true
  return canClick
}
