import { isProCodeComponentType } from './isProCodeComponentType'
import type {
  IPublicTypeComponentMap,
  IPublicTypeLowCodeComponent,
} from '../shell/type/npm'

/**
 * @deprecated use same function from '@cdlab996/lowcode-utils' instead
 */
export function isLowCodeComponentType(
  desc: IPublicTypeComponentMap,
): desc is IPublicTypeLowCodeComponent {
  return !isProCodeComponentType(desc)
}
