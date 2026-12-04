import type {
  IPublicTypeComponentMap,
  IPublicTypeLowCodeComponent,
} from '@cdlab996/lowcode-types'
import { isProCodeComponentType } from './is-procode-component-type'

export function isLowCodeComponentType(
  desc: IPublicTypeComponentMap,
): desc is IPublicTypeLowCodeComponent {
  return !isProCodeComponentType(desc)
}
