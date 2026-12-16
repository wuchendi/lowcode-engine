import type { ComponentMap, ProCodeComponent } from '@cdlab996/lowcode-types'
import { isObject } from '../is-object'

export function isProCodeComponentType(
  desc: ComponentMap,
): desc is ProCodeComponent {
  if (!isObject(desc)) {
    return false
  }

  return 'package' in desc
}
