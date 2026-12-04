import type { VueComponent } from '@cdlab996/lowcode-vue-core'
import { getAdapter, getRouterAdapter } from '@cdlab996/lowcode-vue-core'
import { nextTick } from 'vue'

/** The raw router of either vue-router 3 or vue-router 5. */
type RawRouter = {
  push(path: string): Promise<unknown>
  currentRoute: { fullPath: string } | { value: { fullPath: string } }
}

export interface MountedRouter {
  /** Navigates; a navigation blocked by a guard resolves too. */
  push(path: string): Promise<void>
  fullPath(): string
  destroy(): void
}

/**
 * Mounts a `RouterView` app with a memory router of the running Vue version
 * (vue-router 3 abstract mode or vue-router 5 memory history).
 */
export function mountRouter(
  routes: Record<string, VueComponent>,
): MountedRouter {
  const { RouterView, createMemoryRouter } = getRouterAdapter()
  const router = createMemoryRouter()
  for (const [path, component] of Object.entries(routes)) {
    router.addRoute({ name: path, path, component, props: () => ({}) })
  }
  const raw = router.raw as RawRouter
  const container = document.createElement('div')
  const host = document.createElement('div')
  container.appendChild(host)
  document.body.appendChild(container)
  const app = getAdapter().mount(
    {
      render: () => getAdapter().h(RouterView),
    } as VueComponent,
    {},
    host,
    router,
  )
  return {
    async push(path) {
      // vue-router 3 rejects an aborted navigation, vue-router 5 resolves
      await raw.push(path).catch(() => {})
      await nextTick()
    },
    fullPath: () =>
      'value' in raw.currentRoute
        ? raw.currentRoute.value.fullPath
        : raw.currentRoute.fullPath,
    destroy: () => {
      app.unmount()
      container.remove()
    },
  }
}
