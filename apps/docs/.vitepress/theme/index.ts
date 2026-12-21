import mediumZoom from 'medium-zoom'
import type { Theme } from 'vitepress'
import { onContentUpdated } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { onMounted } from 'vue'
import './style.css'

export default {
  extends: DefaultTheme,
  setup() {
    onMounted(() => {
      const zoom = mediumZoom({ background: 'var(--vp-c-bg)', margin: 24 })
      const attach = () => {
        zoom.detach()
        zoom.attach('.vp-doc :not(a) > img')
      }
      attach()
      onContentUpdated(attach)
    })
  },
} satisfies Theme
