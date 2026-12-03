// 仅使用类型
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
 * 判断节点是否可被点击
 * @param {Node} node 节点
 * @param {unknown} e 点击事件
 * @returns {boolean} 是否可点击，true表示可点击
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
