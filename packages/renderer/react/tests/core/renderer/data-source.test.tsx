import { render as renderDom } from '@testing-library/react'
import { act } from 'react'
import '../utils/react-env-init'
import rendererFactory from '../../../src/core/renderer/renderer'
import components from '../utils/components'

const Renderer = rendererFactory()

const pageSchema = (dataSource: any, text = 'this.state.user?.name') => ({
  componentName: 'Page',
  props: {},
  state: {},
  dataSource,
  children: [
    {
      componentName: 'Text',
      props: {
        content: { type: 'JSExpression', value: text },
      },
    },
  ],
})

async function render(schema: any, appHelper?: any) {
  let page: any
  let component: any
  await act(async () => {
    component = renderDom(
      <Renderer
        schema={schema}
        components={components as any}
        appHelper={appHelper}
        onCompGetCtx={(_schema: any, ctx: any) => {
          page = ctx
        }}
      />,
    )
  })
  // Let the requests started on mount settle
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0))
  })
  return { component, page }
}

/** The text the page's Text component renders. */
const textOf = (component: any) => component.container.textContent

describe('page data sources', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('loads an isInit data source with the built-in fetch handler on mount', async () => {
    const fetch = vi.fn(
      async () =>
        new Response(JSON.stringify({ name: 'Ada' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }),
    )
    vi.stubGlobal('fetch', fetch)

    const { component, page } = await render(
      pageSchema({
        list: [
          {
            id: 'user',
            isInit: true,
            type: 'fetch',
            options: {
              uri: 'https://example.test/user',
              params: { id: { type: 'JSExpression', value: '"42"' } },
            },
          },
        ],
      }),
    )

    expect(fetch).toHaveBeenCalledTimes(1)
    expect(String((fetch.mock.calls[0] as any[])[0])).toBe(
      'https://example.test/user?id=42',
    )
    expect(textOf(component)).toBe('Ada')
    expect(typeof page.reloadDataSource).toBe('function')
    expect(Object.keys(page.dataSourceMap)).toEqual(['user'])
  })

  it('uses the request handlers of the app helper and loads on demand', async () => {
    const custom = vi.fn(async (options: any) => ({
      data: { name: `user ${options.params.id}` },
    }))

    const { component, page } = await render(
      pageSchema({
        list: [
          {
            id: 'user',
            isInit: { type: 'JSExpression', value: 'true' },
            type: 'custom',
            options: { uri: '/user', params: { id: 1 } },
            dataHandler: {
              type: 'JSFunction',
              value: 'function (res) { return { name: res.data.name + "!" } }',
            },
          },
          {
            id: 'lazy',
            type: 'custom',
            options: { uri: '/lazy' },
          },
        ],
      }),
      { requestHandlersMap: { custom } },
    )

    expect(custom).toHaveBeenCalledTimes(1)
    expect(textOf(component)).toBe('user 1!')

    let data: any
    await act(async () => {
      data = await page.dataSourceMap.user.load({ id: 2 })
    })
    expect(data).toEqual({ name: 'user 2!' })
    expect(textOf(component)).toBe('user 2!')
  })

  it('does not load a data source without isInit on mount', async () => {
    const custom = vi.fn(async () => ({ data: { name: 'never' } }))
    const { component } = await render(
      pageSchema({
        list: [{ id: 'user', type: 'custom', options: { uri: '/user' } }],
      }),
      { requestHandlersMap: { custom } },
    )
    expect(custom).not.toHaveBeenCalled()
    expect(textOf(component)).toBe('')
  })

  it('runs dataHandler with the renderer as this and merges load params', async () => {
    const custom = vi.fn(async (options: any) => ({ data: options.params }))
    const { page } = await render(
      {
        ...pageSchema({
          list: [
            {
              id: 'user',
              type: 'custom',
              options: { uri: '/user', params: { a: 1, b: 1 } },
              dataHandler: {
                type: 'JSFunction',
                value:
                  'function (res) { return { ...res.data, tag: this.tag } }',
              },
            },
          ],
        }),
        methods: {},
      },
      { requestHandlersMap: { custom } },
    )
    page.tag = 'page'
    const item = page.dataSourceMap.user
    let data: any
    await act(async () => {
      data = await item.load({ b: 2 })
    })
    expect(data).toEqual({ a: 1, b: 2, tag: 'page' })
    expect(item.status).toBe('loaded')
    expect(page.state.user).toEqual({ a: 1, b: 2, tag: 'page' })
  })

  it('records a failed load, calls errorHandler without replacing the data, and still resolves reloadDataSource', async () => {
    const failure = new Error('boom')
    const custom = vi.fn(async () => {
      throw failure
    })
    const errors: unknown[] = []
    const { page, component } = await render(
      pageSchema({
        list: [
          {
            id: 'user',
            isInit: true,
            type: 'custom',
            options: { uri: '/user' },
            errorHandler: {
              type: 'JSFunction',
              value: 'function (error) { this.errors.push(error) }',
            },
          },
        ],
      }),
      { requestHandlersMap: { custom } },
    )
    page.errors = errors
    await act(async () => {
      await expect(page.reloadDataSource()).resolves.toEqual({})
    })
    expect(errors).toEqual([failure])
    expect(page.dataSourceMap.user.status).toBe('error')
    expect(page.dataSourceMap.user.error).toBe(failure)
    expect(page.dataSourceMap.user.data).toBeUndefined()
    expect(
      Object.keys(page.state).some((key) => key.startsWith('UNSTABLE_')),
    ).toBe(false)
    expect(textOf(component)).toBe('')
    await expect(page.dataSourceMap.user.load()).rejects.toBe(failure)
  })

  it('resolves undefined without an error when shouldFetch returns false', async () => {
    const custom = vi.fn(async () => ({ data: 1 }))
    const { page } = await render(
      pageSchema({
        list: [
          {
            id: 'user',
            isInit: true,
            type: 'custom',
            options: { uri: '/user' },
            shouldFetch: {
              type: 'JSFunction',
              value: 'function () { return false }',
            },
          },
        ],
      }),
      { requestHandlersMap: { custom } },
    )
    await expect(page.dataSourceMap.user.load()).resolves.toBeUndefined()
    expect(custom).not.toHaveBeenCalled()
    expect(page.dataSourceMap.user.status).toBe('init')
    expect(page.dataSourceMap.user.error).toBeUndefined()
  })

  describe('one manager per renderer instance', () => {
    const userSource = (uri = '/user') => ({
      list: [
        {
          id: 'user',
          isInit: true,
          type: 'custom',
          options: {
            uri,
            params: { id: { type: 'JSExpression', value: '1' } },
          },
          dataHandler: {
            type: 'JSFunction',
            value: 'function (res) { return res.data }',
          },
        },
      ],
    })

    const deferred = () => {
      let resolve!: (value: unknown) => void
      const promise = new Promise((r) => {
        resolve = r
      })
      return { promise, resolve }
    }

    const element = (schema: any, appHelper: any, extra: any = {}) => (
      <Renderer
        schema={schema}
        components={components as any}
        appHelper={appHelper}
        {...extra}
      />
    )

    it('keeps the loaded item over a setState re-render without a new request', async () => {
      const custom = vi.fn(async () => ({ data: { name: 'Ada' } }))
      const { page, component } = await render(
        { ...pageSchema(userSource()), methods: {} },
        { requestHandlersMap: { custom } },
      )
      const item = page.dataSourceMap.user
      expect(item.status).toBe('loaded')
      await act(async () => {
        page.setState({ other: 1 })
      })
      expect(page.dataSourceMap.user).toBe(item)
      expect(page.dataSourceMap.user.status).toBe('loaded')
      expect(page.dataSourceMap.user.data).toEqual({ name: 'Ada' })
      expect(custom).toHaveBeenCalledTimes(1)
      expect(textOf(component)).toBe('Ada')
    })

    it('keeps the loaded item over a prop change with an equal re-parsed config', async () => {
      const custom = vi.fn(async () => ({ data: { name: 'Ada' } }))
      const appHelper = { requestHandlersMap: { custom } }
      const schema = pageSchema(userSource())
      let page: any
      const onCompGetCtx = (_schema: any, ctx: any) => {
        page = ctx
      }
      const { component } = await render(schema, appHelper)
      await act(async () => {
        component.rerender(
          element(JSON.parse(JSON.stringify(schema)), appHelper, {
            locale: 'en-US',
            onCompGetCtx,
          }),
        )
      })
      expect(page.dataSourceMap.user.status).toBe('loaded')
      expect(page.dataSourceMap.user.data).toEqual({ name: 'Ada' })
      expect(custom).toHaveBeenCalledTimes(1)
      expect(textOf(component)).toBe('Ada')
    })

    it('keeps a failed item over a re-render', async () => {
      const failure = new Error('boom')
      const custom = vi.fn(async () => {
        throw failure
      })
      const { page } = await render(pageSchema(userSource()), {
        requestHandlersMap: { custom },
      })
      await act(async () => {
        page.setState({ other: 1 })
      })
      expect(page.dataSourceMap.user.status).toBe('error')
      expect(page.dataSourceMap.user.error).toBe(failure)
      expect(custom).toHaveBeenCalledTimes(1)
    })

    it('creates a new manager for a changed config and ignores the late result of the old one', async () => {
      const pending = deferred()
      const custom = vi.fn(async (options: any) =>
        options.uri === '/old' ? pending.promise : { data: { name: 'New' } },
      )
      const appHelper = { requestHandlersMap: { custom } }
      let page: any
      const onCompGetCtx = (_schema: any, ctx: any) => {
        page = ctx
      }
      const component = renderDom(
        element(pageSchema(userSource('/old')), appHelper, { onCompGetCtx }),
      )
      const oldItem = page.dataSourceMap.user
      expect(oldItem.status).toBe('loading')

      await act(async () => {
        component.rerender(
          element(pageSchema(userSource('/new')), appHelper, { onCompGetCtx }),
        )
      })
      const newItem = page.dataSourceMap.user
      expect(newItem).not.toBe(oldItem)
      await act(async () => {
        await page.reloadDataSource()
      })
      expect(custom).toHaveBeenCalledTimes(2)
      expect(page.dataSourceMap.user.status).toBe('loaded')
      expect(page.state.user).toEqual({ name: 'New' })

      await act(async () => {
        pending.resolve({ data: { name: 'Old' } })
        await new Promise((resolve) => setTimeout(resolve, 0))
      })
      expect(page.state.user).toEqual({ name: 'New' })
      expect(page.dataSourceMap.user).toBe(newItem)
      expect(page.dataSourceMap.user.data).toEqual({ name: 'New' })
      expect(textOf(component)).toBe('New')
    })

    it('ignores a request resolving after unmount', async () => {
      const pending = deferred()
      const custom = vi.fn(async () => pending.promise)
      let page: any
      const component = renderDom(
        element(
          pageSchema(userSource()),
          { requestHandlersMap: { custom } },
          {
            onCompGetCtx: (_schema: any, ctx: any) => {
              page = ctx
            },
          },
        ),
      )
      expect(custom).toHaveBeenCalledTimes(1)
      const setState = vi.spyOn(page, 'setState')
      const consoleError = vi
        .spyOn(console, 'error')
        .mockImplementation(() => {})
      const state = page.state
      component.unmount()
      await act(async () => {
        pending.resolve({ data: { name: 'Late' } })
        await new Promise((resolve) => setTimeout(resolve, 0))
      })
      expect(setState).not.toHaveBeenCalled()
      expect(consoleError).not.toHaveBeenCalled()
      expect(page.state).toBe(state)
      consoleError.mockRestore()
    })
  })
})
