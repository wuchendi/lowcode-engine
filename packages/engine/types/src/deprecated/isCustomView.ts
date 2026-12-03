import { isValidElement } from 'react'
import { isReactComponent } from './isReactComponent'
import type { IPublicTypeCustomView } from '../shell/type/custom-view'

/**
 * @deprecated use same function from '@cdlab996/lowcode-utils' instead
 */
export function isCustomView(obj: any): obj is IPublicTypeCustomView {
  return obj && (isValidElement(obj) || isReactComponent(obj))
}
