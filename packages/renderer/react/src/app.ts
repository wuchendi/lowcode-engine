import type { AppAdapter } from '@cdlab996/lowcode-renderer-core'
import { createElement } from 'react'
import { createRoot } from 'react-dom/client'
import { buildComponents, Renderer } from './runtime'

/** React to `createApp` of `@cdlab996/lowcode-renderer-core`. */
export const appAdapter: AppAdapter = {
  buildComponents: (libraryMap, map, lowCode) =>
    buildComponents(libraryMap, map, lowCode as never),
  lowCodeComponent: (schema, context) => (props: Record<string, unknown>) =>
    createElement(Renderer, { schema: schema as never, props, ...context() }),
  mount(el, props) {
    const root = createRoot(el)
    root.render(createElement(Renderer, props as never))
    return () => root.unmount()
  },
}
