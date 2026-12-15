import { isESModule, isObject } from './check'
import type { NodeSchema } from './types'

/** Where a component is exported: an entry of a `componentsMap`. */
export interface LibraryExport {
  package?: string
  exportName?: string
  /** Path below the export: `Group` of `Button.Group`. */
  subName?: string
  componentName?: string
  /** A named export; else the default export, or the library itself. */
  destructuring?: boolean
}

/**
 * The value at `path` in a library, `null` if there is none. A library
 * without a `default` export is its own default.
 */
export function getSubComponent(library: any, path: string[]): any {
  let found = library
  for (const [i, key] of path.entries()) {
    if (found == null) return null
    found = found[key] ?? (i === 0 && key === 'default' ? found : null)
  }
  return found
}

/**
 * The component of a `componentsMap` entry in the loaded libraries: the
 * page globals named by `libraryMap` (package name to global). Without an
 * entry, the global of the component's own name.
 */
export function findComponent(
  libraryMap: Record<string, string>,
  componentName: string,
  npm?: LibraryExport | null,
): any {
  const globals = window as unknown as Record<string, unknown>
  if (!npm) return globals[componentName]
  const exportName = npm.exportName || npm.componentName || componentName
  const library = globals[libraryMap[npm.package ?? ''] || exportName]
  const path = npm.exportName && npm.subName ? npm.subName.split('.') : []
  if (npm.destructuring) path.unshift(exportName)
  else if (isESModule(library)) path.unshift('default')
  return getSubComponent(library, path)
}

/**
 * The `Component` root of a `componentsMap` entry: the root itself, or the
 * first root of a project schema (the `schema` of a `devMode: 'lowCode'`
 * component in the engine assets).
 */
export function componentSchemaOf(entry: unknown): NodeSchema | undefined {
  // `{ devMode: 'lowCode', componentName }` is an entry, not a schema
  if (isComponentRoot(entry)) return 'devMode' in entry ? undefined : entry
  const tree = isObject(entry) ? entry.componentsTree : undefined
  const root = Array.isArray(tree) ? tree[0] : undefined
  return isComponentRoot(root) ? root : undefined
}

function isComponentRoot(value: unknown): value is NodeSchema {
  return isObject(value) && value.componentName === 'Component'
}
