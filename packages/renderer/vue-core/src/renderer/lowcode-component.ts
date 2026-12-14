import type { IPublicTypeComponentSchema } from '@cdlab996/lowcode-types'
import { defineComponent, markRaw } from 'vue'
import type { VueComponent } from '../adapter'
import { getAdapter } from '../adapter'
import { listenersAsProps } from './listeners'
import type { RendererProps } from './renderer'
import { Renderer } from './renderer'

/**
 * A low-code component: renders its schema with the renderer props given by
 * `rendererProps`, read at each render. Its props (those of `meta.props`),
 * other attributes and listeners are the root's `this.props`.
 */
export function lowCodeComponent(
  schema: IPublicTypeComponentSchema,
  rendererProps: () => Pick<RendererProps, 'components' | 'app'>,
): VueComponent {
  const declared = (schema as { meta?: { props?: unknown } }).meta?.props
  return markRaw(
    defineComponent({
      name: schema.fileName || schema.componentName,
      inheritAttrs: false,
      props: Array.isArray(declared) ? (declared as string[]) : [],
      setup(props, setupContext) {
        return () =>
          getAdapter().h(Renderer, {
            ...rendererProps(),
            schema,
            props: {
              ...setupContext.attrs,
              ...listenersAsProps(setupContext),
              ...props,
            },
          })
      },
    }),
  ) as VueComponent
}
