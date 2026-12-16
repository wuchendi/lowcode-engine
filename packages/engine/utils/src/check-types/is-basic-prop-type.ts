import type { BasicType, PropType } from '@cdlab996/lowcode-types'

export function isBasicPropType(propType: PropType): propType is BasicType {
  if (!propType) {
    return false
  }
  return typeof propType === 'string'
}
