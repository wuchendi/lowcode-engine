import type { JSONSchema6 } from 'json-schema'
import type { ComponentType } from 'react'

export interface DataSourceType {
  type: string
  /** Of the options the type has besides the common ones */
  schema?: JSONSchema6
  plugin?: ComponentType
}
