import type { IPublicTypeProjectSchema } from '@cdlab996/lowcode-types'
import type { ComponentsMapItem } from './components'
import type { RootSchema } from './script'
import type { MaterialPackage } from './types'

export type Root = RootSchema & {
  id?: string
  css?: string
  props?: Record<string, unknown>
  children?: unknown
}

/** What the project writer of a framework gets from `generateProject`. */
export interface FrameworkInput {
  schema: IPublicTypeProjectSchema
  roots: Root[]
  /** File name of each root (`src/pages/<name>`, `src/components/<name>`). */
  fileNames: string[]
  componentsMap: ComponentsMapItem[]
  packages: MaterialPackage[]
  name: string
  warn: (message: string) => void
}
