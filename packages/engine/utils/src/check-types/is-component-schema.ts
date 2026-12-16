import type { ComponentSchema } from '@cdlab996/lowcode-types'

export function isComponentSchema(schema: any): schema is ComponentSchema {
  if (typeof schema === 'object') {
    return schema.componentName === 'Component'
  }
  return false
}
