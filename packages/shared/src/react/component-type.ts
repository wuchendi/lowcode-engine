import type { ComponentClass, ComponentType } from 'react'

const FORWARD_REF = Symbol.for('react.forward_ref')
const MEMO = Symbol.for('react.memo')

export function isReactClass(value: any): value is ComponentClass<any> {
  return typeof value === 'function' && !!value.prototype?.isReactComponent
}

/** A function, a class, or what `memo` or `forwardRef` returns. */
export function isReactComponent(value: any): value is ComponentType<any> {
  return (
    typeof value === 'function' ||
    value?.$$typeof === FORWARD_REF ||
    value?.$$typeof === MEMO
  )
}

/** Whether a `ref` of the component gets an instance. */
export function acceptsRef(value: any): boolean {
  if (value?.$$typeof === MEMO) return acceptsRef(value.type)
  return isReactClass(value) || value?.$$typeof === FORWARD_REF
}
