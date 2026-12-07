import type { IPublicTypeJSExpression } from '@cdlab996/lowcode-types'
import { isJSExpression } from '@cdlab996/lowcode-utils'

// 1. In live mode, if loop is an array, render the component once per item
// 2. In design mode, loop must be non-empty to render as a loop, so the component stays designable
export default function isUseLoop(
  loop: null | any[] | IPublicTypeJSExpression,
  isDesignMode: boolean,
): boolean {
  if (isJSExpression(loop)) {
    return true
  }

  if (!isDesignMode) {
    return true
  }

  if (!Array.isArray(loop)) {
    return false
  }

  return loop.length > 0
}
