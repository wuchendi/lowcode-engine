import type { NodeSchema } from '@cdlab996/lowcode-types'
import { isObject } from '../is-object'

export function isNodeSchema(data: any): data is NodeSchema {
  if (!isObject(data)) {
    return false
  }
  return 'componentName' in data && !data.isNode
}
