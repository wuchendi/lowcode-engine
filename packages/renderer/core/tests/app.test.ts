// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest'
import type { AppAdapter, AppContext, RootSchema } from '../src'
import { createApp } from '../src'

/** An adapter recording what it mounts; components are their map items. */
function testAdapter() {
  const mounted: { el: Element; schema: RootSchema; app: AppContext }[] = []
  const unmount = vi.fn()
  const adapter: AppAdapter<unknown> = {
    buildComponents: (_libraryMap, map, lowCode) =>
      Object.fromEntries(
        Object.entries(map).map(([name, item]) => [
          name,
          (item as RootSchema).componentName === 'Component'
            ? lowCode(item)
            : item,
        ]),
      ),
    lowCodeComponent: (schema, context) => ({ lowCode: schema, context }),
    mount(el, { schema, app }) {
      mounted.push({ el, schema, app })
      return unmount
    },
  }
  return { adapter, mounted, unmount }
}

const project = {
  version: '1.0.0',
  componentsMap: [
    { componentName: 'Button', package: 'ui', exportName: 'Button' },
    { componentName: 'Page' },
  ],
  componentsTree: [
    { componentName: 'Page', fileName: 'home' },
    { componentName: 'Page', fileName: 'list' },
    { componentName: 'Component', fileName: 'Card' },
  ],
  utils: [
    {
      name: 'double',
      type: 'function',
      content: { type: 'JSFunction', value: 'function (v) { return v * 2 }' },
    },
  ],
  constants: { SIZE: 3 },
  i18n: { 'zh-CN': { hi: '你好' }, 'en-US': { hi: 'Hi' } },
}

describe('createApp', () => {
  it('mounts a page of the project with its context', async () => {
    const { adapter, mounted } = testAdapter()
    const el = document.createElement('div')
    const app = createApp(adapter, { schema: project as never })
    await app.mount(el)

    expect(app.pages.map((page) => page.fileName)).toEqual(['home', 'list'])
    expect(mounted).toHaveLength(1)
    const [{ schema, app: context }] = mounted
    expect(schema.fileName).toBe('home')
    expect((context.utils?.double as (v: number) => number)(2)).toBe(4)
    expect(context.constants).toEqual({ SIZE: 3 })
    expect(context.messages).toEqual(project.i18n)
    expect(context.locale()).toBe('zh-CN')
  })

  it('builds the components: the materials and the low-code components', async () => {
    const { adapter } = testAdapter()
    const mount = vi.spyOn(adapter, 'mount')
    await createApp(adapter, { schema: project as never }).mount(
      document.createElement('div'),
    )
    const { components } = mount.mock.calls[0][1]
    // The roots are no components
    expect(Object.keys(components).sort()).toEqual(['Button', 'Card'])
    const card = components.Card as {
      lowCode: RootSchema
      context: () => { components: unknown }
    }
    expect(card.lowCode.fileName).toBe('Card')
    expect(card.context().components).toBe(components)
  })

  it('switches the page and the locale', async () => {
    const { adapter, mounted, unmount } = testAdapter()
    const el = document.createElement('div')
    const app = createApp(adapter, {
      schema: project as never,
      locale: 'en-US',
    })
    await app.mount(el, { page: 'list' })
    expect(mounted[0].schema.fileName).toBe('list')
    expect(mounted[0].app.locale()).toBe('en-US')

    app.setPage('home')
    expect(unmount).toHaveBeenCalledTimes(1)
    expect(mounted[1].schema.fileName).toBe('home')
    expect(mounted[1].el).toBe(el)

    app.setLocale('zh-CN')
    expect(unmount).toHaveBeenCalledTimes(2)
    expect(mounted[2].schema.fileName).toBe('home')
    expect(mounted[2].app.locale()).toBe('zh-CN')

    app.unmount()
    expect(unmount).toHaveBeenCalledTimes(3)
  })

  it('passes the request handlers to the data sources', async () => {
    const { adapter, mounted } = testAdapter()
    const fetch = vi.fn()
    await createApp(adapter, {
      schema: project as never,
      requestHandlers: { fetch },
    }).mount(document.createElement('div'))
    expect(mounted[0].app.requestHandlers).toEqual({ fetch })
  })
})
