import type {
  IPublicTypeBasicType,
  IPublicTypePropType,
} from '@cdlab996/lowcode-types'

export function isBasicPropType(
  propType: IPublicTypePropType,
): propType is IPublicTypeBasicType {
  if (!propType) {
    return false
  }
  return typeof propType === 'string'
}
