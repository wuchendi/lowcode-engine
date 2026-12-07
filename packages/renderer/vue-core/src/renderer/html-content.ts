import { htmlContentProps } from '@cdlab996/lowcode-protocol'
import { defineComponent } from 'vue'
import type { VueComponent } from '../adapter'
import { getAdapter } from '../adapter'
import { listenersAsProps } from './schema-component'

/**
 * `HtmlContent`: its `html` in an iframe that runs no script. The renderer
 * also filters the node's props: Vue 2 applies `domProps` without asking the
 * component.
 */
export const HtmlContent = defineComponent({
  name: 'HtmlContent',
  inheritAttrs: false,
  props: { html: null },
  setup(props, context) {
    return () =>
      getAdapter().h('iframe', {
        sandbox: '',
        srcdoc: props.html,
        ...htmlContentProps({ ...context.attrs, ...listenersAsProps(context) }),
      })
  },
}) as VueComponent
