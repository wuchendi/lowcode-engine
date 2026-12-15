import { getAdapter, Renderer } from '@cdlab996/lowcode-vue-core'
import { nextTick, version } from 'vue'
import { runConformance } from '../../../core/tests/conformance/run'
import { components } from './stubs'

runConformance(`Vue ${version[0]}`, async (fixture) => {
  const container = document.createElement('div')
  const host = document.createElement('div')
  container.appendChild(host)
  document.body.appendChild(container)
  const app = getAdapter().mount(
    Renderer,
    {
      schema: fixture.schema,
      components,
      app: { locale: () => 'zh-CN', messages: fixture.messages },
    },
    host,
  )
  await nextTick()
  return {
    // Vue 2 replaces the host element, Vue 3 renders inside it
    container: host.isConnected ? host : container,
    flush: async () => {
      await new Promise((resolve) => setTimeout(resolve, 0))
      await nextTick()
    },
    unmount() {
      app.unmount()
      container.remove()
    },
  }
})
