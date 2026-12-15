import type { AppAdapter } from '@cdlab996/lowcode-renderer-core'
import type { IPublicTypeComponentSchema } from '@cdlab996/lowcode-types'
import type { VueComponent } from '../adapter'
import { getAdapter } from '../adapter'
import type { ComponentsMapItem } from './build-components'
import { buildComponents } from './build-components'
import { lowCodeComponent } from './lowcode-component'
import { Renderer } from './renderer'

/** Vue to `createApp` of `@cdlab996/lowcode-renderer-core`. */
export const appAdapter: AppAdapter<VueComponent> = {
  buildComponents: (libraryMap, map, lowCode) =>
    buildComponents(
      libraryMap,
      map as Record<string, ComponentsMapItem>,
      lowCode as (schema: IPublicTypeComponentSchema) => VueComponent,
    ),
  lowCodeComponent: (schema, context) =>
    lowCodeComponent(schema as IPublicTypeComponentSchema, context),
  mount(el, props) {
    // Vue 2 replaces the element it mounts on: a child of its own
    const target = el.appendChild(document.createElement('div'))
    const { unmount } = getAdapter().mount(Renderer, props, target)
    return () => {
      unmount()
      el.replaceChildren()
    }
  },
}
