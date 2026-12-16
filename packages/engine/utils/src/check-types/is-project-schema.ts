import type { ProjectSchema } from '@cdlab996/lowcode-types'
import { isObject } from '../is-object'

export function isProjectSchema(data: any): data is ProjectSchema {
  if (!isObject(data)) {
    return false
  }
  return 'componentsTree' in data
}
