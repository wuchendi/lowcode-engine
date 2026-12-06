import * as icons from '@ant-design/icons-vue'
import type { Component } from 'vue'
import { defineComponent, h } from 'vue'

/** The icons among the exports of the library; the rest are helpers. */
const ICON = /(Outlined|Filled|TwoTone)$/

/** The icon of `@ant-design/icons-vue` named by `type`, with the other attributes. */
export const AIcon = defineComponent({
  name: 'AIcon',
  inheritAttrs: false,
  props: { type: String },
  setup(props, { attrs }) {
    return () => {
      const { type } = props
      if (!type) return null
      const icon = ICON.test(type)
        ? (icons as unknown as Record<string, Component>)[type]
        : undefined
      if (icon) return h(icon, { ...attrs })
      console.warn(`AIcon: "${type}" is not an icon of @ant-design/icons-vue`)
      return null
    }
  },
})
