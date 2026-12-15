import {
  componentSchemaOf,
  findComponent,
  isObject,
} from '@cdlab996/lowcode-protocol'
import { isNativeTag } from '@cdlab996/lowcode-renderer-core'
import type {
  IPublicTypeComponentSchema,
  IPublicTypeNpmInfo,
} from '@cdlab996/lowcode-types'
import type { VueComponent } from '../adapter'
import { getAdapter } from '../adapter'

export type ComponentsMapItem =
  IPublicTypeNpmInfo | VueComponent | IPublicTypeComponentSchema

const nativeTags = new Map<string, VueComponent>()

/** The component of a native tag, `undefined` for other names. */
export function nativeTag(name: string): VueComponent | undefined {
  if (!isNativeTag(name)) return undefined
  let component = nativeTags.get(name)
  if (!component) {
    component = getAdapter().wrapTag(name)
    nativeTags.set(name, component)
  }
  return component
}

/**
 * Registers the directives the loaded libraries export as `directives`
 * (`{ loading: vLoading }`), so that `v-<name>` props resolve them. Vue 3
 * has no global registration a library script could do by itself.
 */
function registerLibraryDirectives(libraryMap: Record<string, string>) {
  const adapter = getAdapter()
  const globals = window as unknown as Record<string, unknown>
  for (const libraryName of Object.values(libraryMap)) {
    const library = globals[libraryName]
    const directives = isObject(library) ? library.directives : undefined
    if (!isObject(directives)) continue
    for (const [name, directive] of Object.entries(directives)) {
      if (directive) adapter.registerDirective(name, directive as object)
    }
  }
}

export function buildComponents(
  libraryMap: Record<string, string>,
  componentsMap: Record<string, ComponentsMapItem>,
  createComponent?: (schema: IPublicTypeComponentSchema) => VueComponent | null,
): Record<string, VueComponent> {
  const adapter = getAdapter()
  registerLibraryDirectives(libraryMap)
  const components: Record<string, VueComponent> = {}
  Object.keys(componentsMap).forEach((componentName) => {
    const component = componentsMap[componentName]
    const schema = componentSchemaOf(component)
    if (schema) {
      if (createComponent) {
        const created = createComponent(schema as IPublicTypeComponentSchema)
        if (created) components[componentName] = created
      }
    } else if (adapter.isComponent(component)) {
      components[componentName] = adapter.normalizeComponent(
        component as VueComponent,
      )
    } else {
      const found = findComponent(
        libraryMap,
        componentName,
        component as IPublicTypeNpmInfo,
      )
      if (found) {
        components[componentName] = (found as { functional?: boolean })
          .functional
          ? adapter.wrapTag(found)
          : adapter.normalizeComponent(found)
      }
    }
  })
  return components
}
