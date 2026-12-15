import type { AppAdapter } from '@cdlab996/lowcode-renderer-core'
import type { IPublicTypeProjectSchema } from '@cdlab996/lowcode-types'
import { buildComponents } from '@cdlab996/lowcode-utils'
import { createElement } from 'react'
import { createRoot } from 'react-dom/client'
import { Renderer } from './runtime'

/** React to `createApp` of `@cdlab996/lowcode-renderer-core`. */
export const appAdapter: AppAdapter = {
  buildComponents: (libraryMap, map, lowCode) =>
    buildComponents(libraryMap, map as never, lowCode as never),
  lowCodeComponent(schema, context) {
    const root = (schema as IPublicTypeProjectSchema).componentsTree[0]
    return (props: Record<string, unknown>) =>
      createElement(Renderer, {
        schema: root as never,
        props,
        ...context(),
      })
  },
  mount(el, props) {
    const root = createRoot(el)
    root.render(createElement(Renderer, props as never))
    return () => root.unmount()
  },
}
