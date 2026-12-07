import type {
  ComponentInstance,
  VueComponent,
} from '@cdlab996/lowcode-vue-core'
import { Renderer } from '@cdlab996/lowcode-vue-core'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, getCurrentInstance, nextTick, ref } from 'vue'
import {
  buildTestComponents,
  h,
  testComponent,
} from '../helpers/mount-renderer'
import type { MountedRouter } from '../helpers/mount-router'
import { mountRouter } from '../helpers/mount-router'

type Calls = { calls: unknown[][]; block: boolean }
const g = globalThis as unknown as { __lc: Calls }

function guardFn(name: string) {
  return {
    type: 'JSFunction',
    value: `function (to, from, next) {
      window.__lc.calls.push(['${name}', to.fullPath, from.fullPath, this.title]);
      if (window.__lc.block) { next(false); } else { next(); }
    }`,
  }
}

const pageSchema = {
  componentName: 'Page',
  id: 'route-page',
  state: { title: 'routed' },
  lifeCycles: {
    beforeRouteUpdate: guardFn('update'),
    beforeRouteLeave: guardFn('leave'),
  },
}

describe('route guards', () => {
  let mounted: MountedRouter | undefined
  let routeVm: ComponentInstance | undefined
  const show = ref(true)
  const components = buildTestComponents({})

  // Renders the page while `show` is true
  const RouteComp = defineComponent({
    setup() {
      routeVm = getCurrentInstance()!.proxy as unknown as ComponentInstance
      return () =>
        h('div', null, {
          default: () =>
            show.value
              ? [
                  h(Renderer as VueComponent, {
                    schema: pageSchema,
                    components,
                  }),
                ]
              : [],
        })
    },
  } as never) as VueComponent
  const Other = testComponent({
    render: () => h('span', null, { default: () => ['other'] } as never),
  })

  beforeEach(() => {
    g.__lc = { calls: [], block: false }
    show.value = true
    // vue-router 5 warns that the initial location `/` matches no route
    vi.spyOn(console, 'warn').mockImplementation(() => {})
  })

  afterEach(() => {
    mounted?.destroy()
    mounted = undefined
    routeVm = undefined
    vi.restoreAllMocks()
  })

  async function setup() {
    mounted = mountRouter({ '/item/:id': RouteComp, '/other': Other })
    await mounted.push('/item/1')
    return mounted
  }

  it('calls beforeRouteUpdate on param change with the page scope', async () => {
    const router = await setup()
    await router.push('/item/2')
    expect(g.__lc.calls).toEqual([['update', '/item/2', '/item/1', 'routed']])
    expect(router.fullPath()).toBe('/item/2')
  })

  it('calls beforeRouteLeave when navigating away and can block it', async () => {
    const router = await setup()

    g.__lc.block = true
    await router.push('/other')
    expect(g.__lc.calls).toEqual([['leave', '/other', '/item/1', 'routed']])
    expect(router.fullPath()).toBe('/item/1')

    g.__lc.block = false
    await router.push('/other')
    expect(router.fullPath()).toBe('/other')
    expect(g.__lc.calls).toHaveLength(2)
  })

  it('unregisters guards when the page unmounts', async () => {
    const router = await setup()
    show.value = false
    await nextTick()

    await router.push('/item/2')
    await router.push('/other')
    expect(g.__lc.calls).toEqual([])
    expect(router.fullPath()).toBe('/other')
  })

  it('does not mutate the route component options', async () => {
    const router = await setup()
    await router.push('/item/2')
    expect(g.__lc.calls).toHaveLength(1)
    const definition = RouteComp as Record<string, unknown>
    expect(definition.beforeRouteLeave).toBeUndefined()
    expect(definition.beforeRouteUpdate).toBeUndefined()
    // Vue 2 instance options inherit from the constructor options
    const options = routeVm!.$options as Record<string, unknown>
    expect(options.beforeRouteLeave).toBeUndefined()
    expect(options.beforeRouteUpdate).toBeUndefined()
  })
})
