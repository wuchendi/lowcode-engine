import type { DocumentNode } from '@cdlab996/lowcode-types'
import { isObject } from '../is-object'

export function isNode<Node = DocumentNode>(node: any): node is Node {
  if (!isObject(node)) {
    return false
  }
  return node.isNode
}
