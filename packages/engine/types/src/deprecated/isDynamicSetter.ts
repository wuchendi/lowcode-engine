import { isReactClass } from './isReactClass'
import type { IPublicTypeDynamicSetter } from '../shell/type/dynamic-setter'

/**
 * @deprecated use same function from '@cdlab996/lowcode-utils' instead
 */
export function isDynamicSetter(obj: any): obj is IPublicTypeDynamicSetter {
  return obj && typeof obj === 'function' && !isReactClass(obj)
}
