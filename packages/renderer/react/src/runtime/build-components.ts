import type { LibraryExport } from '@cdlab996/lowcode-protocol'
import { componentSchemaOf, findComponent } from '@cdlab996/lowcode-protocol'
import type { RootSchema } from '@cdlab996/lowcode-renderer-core'
import { acceptsRef, isReactComponent } from '@cdlab996/lowcode-shared/react'
import type { ComponentType } from 'react'
import { Component, createElement } from 'react'

/** The own statics of a component which are not its parts. */
const OWN_STATICS = ['$$typeof', 'render', 'defaultProps', 'type', 'compare']

/** A class around a component without a ref, so that a ref has an instance. */
function withInstance(view: ComponentType<any>): ComponentType<any> {
  class Instance extends Component<Record<string, unknown>> {
    static displayName = view.displayName
    render() {
      return createElement(view, this.props)
    }
  }
  for (const [name, value] of Object.entries(view)) {
    if (!OWN_STATICS.includes(name)) Object.assign(Instance, { [name]: value })
  }
  return Instance
}

/** Components by name, such as `{ Button, Text }`. */
const isComponentGroup = (value: unknown) =>
  !!value &&
  typeof value === 'object' &&
  Object.values(value).some(isReactComponent)

/**
 * The components of a map: from component name to a component, a group of
 * components, the export of a library, or a low-code component, which
 * `lowCode` makes of its root.
 */
export function buildComponents(
  libraryMap: Record<string, string>,
  componentsMap: Record<string, unknown>,
  lowCode?: (root: RootSchema, entry: any) => ComponentType<any>,
): Record<string, any> {
  const components: Record<string, any> = {}
  for (const [name, entry] of Object.entries(componentsMap)) {
    const root = componentSchemaOf(entry)
    let component: any
    if (root) component = lowCode?.(root as RootSchema, entry)
    else if (isReactComponent(entry) || isComponentGroup(entry))
      component = entry
    else component = findComponent(libraryMap, name, entry as LibraryExport)
    if (!component) continue
    components[name] =
      isReactComponent(component) && !acceptsRef(component)
        ? withInstance(component)
        : component
  }
  return components
}
