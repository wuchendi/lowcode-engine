import { isProCodeComponentType } from './is-procode-component-type'
import type {
  IPublicTypeComponentMap,
  IPublicTypeLowCodeComponent,
} from '@cdlab996/lowcode-types'

export function isLowCodeComponentType(
  desc: IPublicTypeComponentMap,
): desc is IPublicTypeLowCodeComponent {
  return !isProCodeComponentType(desc)
}
