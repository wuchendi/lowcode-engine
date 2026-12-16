import type { ComponentMap, LowCodeComponent } from '@cdlab996/lowcode-types'
import { isProCodeComponentType } from './is-procode-component-type'

export function isLowCodeComponentType(
  desc: ComponentMap,
): desc is LowCodeComponent {
  return !isProCodeComponentType(desc)
}
