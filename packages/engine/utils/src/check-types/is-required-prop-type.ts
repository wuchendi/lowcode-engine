import type { PropType, RequiredType } from '@cdlab996/lowcode-types'

export function isRequiredPropType(
  propType: PropType,
): propType is RequiredType {
  if (!propType) {
    return false
  }
  return (
    typeof propType === 'object' &&
    propType.type &&
    [
      'array',
      'bool',
      'func',
      'number',
      'object',
      'string',
      'node',
      'element',
      'any',
    ].includes(propType.type)
  )
}
