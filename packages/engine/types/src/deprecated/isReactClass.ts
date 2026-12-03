import type { ComponentClass } from 'react'
import { Component } from 'react'

/**
 * @deprecated use same function from '@cdlab996/lowcode-utils' instead
 */
export function isReactClass(obj: any): obj is ComponentClass<any> {
  return (
    obj &&
    obj.prototype &&
    (obj.prototype.isReactComponent || obj.prototype instanceof Component)
  )
}
