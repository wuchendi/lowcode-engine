import * as icons from '@element-plus/icons-vue'
import type { Component } from 'vue'
import { defineComponent, h } from 'vue'

/**
 * The icon of `@element-plus/icons-vue` named by `name`, with the other
 * attributes. The svg has no size of its own: an `ElIcon` around it gives it one.
 */
export const ElSvgIcon = defineComponent({
  name: 'ElSvgIcon',
  inheritAttrs: false,
  props: { name: String },
  setup(props, { attrs }) {
    return () => {
      const { name } = props
      if (!name) return null
      // every export but Node's `default` is an icon
      const icon = /^[A-Z]/.test(name)
        ? (icons as Record<string, Component>)[name]
        : undefined
      if (icon) return h(icon, { ...attrs })
      console.warn(
        `ElSvgIcon: "${name}" is not an icon of @element-plus/icons-vue`,
      )
      return null
    }
  },
})
