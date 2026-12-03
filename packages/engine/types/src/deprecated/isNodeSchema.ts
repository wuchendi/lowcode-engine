import type { IPublicTypeNodeSchema } from '../shell'

/**
 * @deprecated use same function from '@cdlab996/lowcode-utils' instead
 */
export function isNodeSchema(data: any): data is IPublicTypeNodeSchema {
  return data && data.componentName
}
