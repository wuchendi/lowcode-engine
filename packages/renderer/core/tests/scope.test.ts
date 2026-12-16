import { nextTick } from '@cdlab996/lowcode-shared'
import { effect, reactive } from '@vue/reactivity'
import { describe, expect, it, vi } from 'vitest'
import type { AppContext, RootSchema } from '../src'
import { createRoot, vueReactivity } from '../src'

const expr = (value: string) => ({ type: 'JSExpression' as const, value })
const fn = (value: string) => ({ type: 'JSFunction', value })

function setup(schema: RootSchema, app: Partial<AppContext> = {}, props = {}) {
  return createRoot(schema, {
    app: { locale: () => 'zh-CN', ...app },
    reactivity: vueReactivity,
    props,
  })
}

describe('createRoot', () => {
  it('builds the state from the schema, with expressions on props and utils', () => {
    const { scope } = setup(
      {
        state: {
          count: 1,
          title: expr('this.props.title'),
          answer: expr('this.utils.answer()'),
        },
      },
      { utils: { answer: () => 42 } },
      { title: 'T' },
    )
    expect(scope.state).toEqual({ count: 1, title: 'T', answer: 42 })
  })

  it('binds the methods to the scope', () => {
    const { scope } = setup({
      state: { count: 1 },
      methods: {
        inc: fn(
          'function () { this.setState({ count: this.state.count + 1 }) }',
        ),
      },
    })
    const { inc } = scope
    inc()
    expect(scope.state.count).toBe(2)
  })

  it('tracks the state for setState and for assignments', async () => {
    const { scope } = setup({ state: { a: 1 } })
    const seen: unknown[] = []
    effect(() => seen.push(scope.state.a, scope.state.b))

    scope.setState({ a: 2 })
    scope.setState((state) => ({ b: state.a + 1 }))
    scope.state.a = 4
    expect(seen).toEqual([1, undefined, 2, undefined, 2, 3, 4, 3])

    const callback = vi.fn()
    scope.setState({ a: 5 }, callback)
    expect(callback).not.toHaveBeenCalled()
    await nextTick()
    expect(callback).toHaveBeenCalledTimes(1)
  })

  it('formats messages in the current locale', () => {
    const locale = reactive({ value: 'zh-CN' })
    const { scope } = setup(
      {},
      {
        locale: () => locale.value,
        messages: {
          'zh-CN': { hello: '你好，{name}' },
          'en-US': { hello: 'Hello, {name}' },
        },
      },
    )
    expect(scope.i18n('hello', { name: 'Ada' })).toBe('你好，Ada')
    locale.value = 'en-US'
    expect(scope.currentLocale).toBe('en-US')
    expect(scope.i18n('hello', { name: 'Ada' })).toBe('Hello, Ada')
    expect(scope.i18n('missing')).toBe('')
  })

  it('exposes the constants and utils of the app', () => {
    const { scope } = setup({}, { constants: { a: 1 }, utils: { b: 2 } })
    expect(scope.constants).toEqual({ a: 1 })
    expect(scope.utils).toEqual({ b: 2 })
  })

  it('runs constructor at once and the other lifecycles when asked', () => {
    const calls: string[] = []
    const record = (name: string) =>
      fn(
        `function (...args) { this.utils.calls.push(['${name}', this.state.a, ...args].join()) }`,
      )
    const root = setup(
      {
        state: { a: 1 },
        lifeCycles: {
          constructor: record('constructor'),
          componentDidMount: record('componentDidMount'),
          componentWillUnmount: record('componentWillUnmount'),
        },
      },
      { utils: { calls } },
    )

    expect(calls).toEqual(['constructor,1'])
    root.run('componentDidMount')
    root.run('componentDidUpdate')
    root.run('componentWillUnmount', 'x')
    expect(calls).toEqual([
      'constructor,1',
      'componentDidMount,1',
      'componentWillUnmount,1,x',
    ])
  })

  it('warns of a lifecycle that throws', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const root = setup({
      lifeCycles: {
        componentWillUnmount: fn('function () { this.missing.apply(this) }'),
      },
    })
    expect(() => root.run('componentWillUnmount')).not.toThrow()
    expect(warn).toHaveBeenCalledWith(
      '[lowcode-renderer] componentWillUnmount failed',
      expect.any(TypeError),
    )
    warn.mockRestore()
  })

  it('derives computed values from the state', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const root = setup({
      state: { n: 1 },
      methods: { taken: fn('function () {}') },
      computed: {
        double: fn('function () { return this.state.n * 2 }'),
        quad: fn('function () { return this.double * 2 }'),
        taken: fn('function () { return 0 }'),
        state: fn('function () { return 0 }'),
      },
    })
    const { scope } = root
    const seen: unknown[] = []
    effect(() => seen.push(scope.quad))
    expect([scope.double, scope.quad]).toEqual([2, 4])
    scope.state.n = 2
    expect(seen).toEqual([4, 8])
    expect(typeof scope.taken).toBe('function')
    expect(scope.state).toEqual({ n: 2 })
    expect(warn).toHaveBeenCalledTimes(2)
    warn.mockRestore()
  })

  it('warns of a watcher that throws', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const calls: unknown[] = []
    const { scope } = setup(
      {
        state: { n: 1 },
        watch: [
          {
            source: fn('function () { return this.state.missing.x }'),
            handler: fn('function () {}'),
          },
          {
            source: fn('function () { return this.state.n }'),
            handler: fn(
              'function (n) { if (n === 2) this.state.missing.x; this.utils.calls.push(n) }',
            ),
          },
        ],
      },
      { utils: { calls } },
    )
    expect(warn).toHaveBeenCalledTimes(1)
    scope.state.n = 2
    await nextTick()
    scope.state.n = 3
    await nextTick()
    expect(calls).toEqual([3])
    expect(warn).toHaveBeenLastCalledWith(
      '[lowcode-renderer] a watcher failed',
      expect.any(TypeError),
    )
    warn.mockRestore()
  })

  it('calls the watchers after a change, once per tick', async () => {
    const calls: unknown[][] = []
    const root = setup(
      {
        state: { n: 1, deep: { list: [1] } },
        watch: [
          {
            source: fn('function () { return this.state.n }'),
            handler: fn(
              'function (value, old) { this.utils.calls.push(["n", value, old]) }',
            ),
          },
          {
            source: fn('function () { return this.state.n }'),
            handler: fn(
              'function (value, old) { this.utils.calls.push(["now", value, old]) }',
            ),
            immediate: true,
          },
          {
            source: fn('function () { return this.state.deep }'),
            handler: fn('function () { this.utils.calls.push(["deep"]) }'),
            deep: true,
          },
        ],
      },
      { utils: { calls } },
    )
    expect(calls).toEqual([['now', 1, undefined]])
    root.scope.state.n = 2
    root.scope.state.n = 3
    root.scope.state.deep.list.push(2)
    await nextTick()
    expect(calls).toEqual([
      ['now', 1, undefined],
      ['n', 3, 1],
      ['now', 3, 1],
      ['deep'],
    ])
    root.dispose()
    root.scope.state.n = 4
    await nextTick()
    expect(calls).toHaveLength(4)
  })

  it('runs no constructor when the schema has none', () => {
    expect(() => setup({ lifeCycles: {} })).not.toThrow()
  })

  it('keeps refs, the items of a loop in order', () => {
    const root = setup({})
    root.setRef('form', 'f')
    expect(root.scope.$('form')).toBe('f')
    root.setRef('form', null)
    expect(root.scope.$refs).toEqual({})

    root.setRef('row', 'b', [1])
    root.setRef('row', 'a', [0])
    root.setRef('row', 'c', [1, 0])
    expect(root.scope.$('row')).toEqual(['a', 'b', 'c'])
    root.setRef('row', null, [1])
    expect(root.scope.$('row')).toEqual(['a', 'c'])
  })

  it('loads the isInit data sources into the state', async () => {
    const handler = vi.fn(async (options: Record<string, unknown>) => ({
      data: options.uri,
    }))
    const { scope } = setup(
      {
        state: { list: null },
        dataSource: {
          list: [
            {
              id: 'list',
              type: 'custom',
              isInit: true,
              options: { uri: expr('this.props.uri') },
            },
            {
              id: 'later',
              type: 'custom',
              isInit: false,
              options: { uri: '/later' },
            },
          ],
        },
      },
      { requestHandlers: { custom: handler } },
      { uri: '/list' },
    )
    await vi.waitFor(() => expect(scope.state.list).toBe('/list'))
    expect(handler).toHaveBeenCalledTimes(1)
    expect(scope.dataSourceMap.list.data).toBe('/list')

    await scope.reloadDataSource('later')
    expect(scope.state.later).toBe('/later')
    expect(await scope.dataSource.later()).toBe('/later')
  })

  it('adds the CSS while the root lives', () => {
    const root = setup({ css: '.a { color: red }' })
    const style = document.head.querySelector('style[data-lce-css]')
    expect(style?.textContent).toBe('.a { color: red }')
    root.dispose()
    expect(style?.isConnected).toBe(false)
  })
})
