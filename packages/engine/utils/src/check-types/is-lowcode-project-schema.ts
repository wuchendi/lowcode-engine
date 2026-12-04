import type {
  IPublicTypeComponentSchema,
  IPublicTypeProjectSchema,
} from '@cdlab996/lowcode-types'
import { isObject } from '../is-object'
import { isComponentSchema } from './is-component-schema'

export function isLowcodeProjectSchema(
  data: any,
): data is IPublicTypeProjectSchema<IPublicTypeComponentSchema> {
  if (!isObject(data)) {
    return false
  }

  if (!('componentsTree' in data) || data.componentsTree.length === 0) {
    return false
  }

  return isComponentSchema(data.componentsTree[0])
}
