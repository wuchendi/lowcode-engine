// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { InterpretDataSourceConfig } from '../../src'
import { createDataSourceManager, RuntimeDataSourceStatus } from '../../src'
import { expr, fn, setup } from './_context'

const item = (config: Partial<InterpretDataSourceConfig>) =>
  ({
    id: 'info',
    options: { uri: '/api/info', method: 'GET', params: { a: 1 } },
    ...config,
  }) as InterpretDataSourceConfig

const resolved = (data: unknown) =>
  vi.fn(async (_options: Record<string, any>, _scope?: unknown) => ({ data }))

const okFetch = (body: unknown) =>
  vi.fn(
    async (_url: string, _init?: RequestInit) =>
      new Response(JSON.stringify(body), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      }),
  )

afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

describe('items', () => {
  it('start in the initial state', () => {
    const { dataSourceMap } = setup({ list: [item({ type: 'custom' })] })
    const info = dataSourceMap.info
    expect(info.status).toBe(RuntimeDataSourceStatus.Initial)
    expect(info.loading).toBe(false)
    expect(info.data).toBeUndefined()
    expect(info.error).toBeUndefined()
  })

  it('calls the handler of the item type with the evaluated options', async () => {
    const handler = resolved('custom')
    const { dataSourceMap, scope } = setup(
      { list: [item({ type: 'mtop' })] },
      { mtop: handler },
    )
    await expect(dataSourceMap.info.load()).resolves.toBe('custom')
    expect(handler).toHaveBeenCalledTimes(1)
    expect(handler.mock.calls[0]).toEqual([
      { uri: '/api/info', method: 'GET', params: { a: 1 }, headers: {} },
      scope,
    ])
    expect(dataSourceMap.info.status).toBe(RuntimeDataSourceStatus.Loaded)
    expect(dataSourceMap.info.data).toBe('custom')
    expect(scope.state.info).toBe('custom')
  })

  it('is loading while the request runs', async () => {
    let finish: (value: unknown) => void = () => {}
    const { dataSourceMap } = setup(
      { list: [item({ type: 'custom' })] },
      { custom: () => new Promise((resolve) => (finish = resolve)) },
    )
    const loading = dataSourceMap.info.load()
    await Promise.resolve()
    expect(dataSourceMap.info.status).toBe(RuntimeDataSourceStatus.Loading)
    expect(dataSourceMap.info.loading).toBe(true)
    finish({ data: 1 })
    await loading
    expect(dataSourceMap.info.loading).toBe(false)
  })

  it('merges load params and options into the configured ones', async () => {
    const handler = resolved('x')
    const { dataSourceMap } = setup(
      {
        list: [
          item({
            type: 'custom',
            options: {
              uri: '/api/info',
              params: { a: 1, b: 2 },
              headers: { x: '1' },
            },
          }),
        ],
      },
      { custom: handler },
    )
    await dataSourceMap.info.load({ b: 3 }, { headers: { y: '2' }, timeout: 9 })
    expect(handler.mock.calls[0][0]).toEqual({
      uri: '/api/info',
      params: { a: 1, b: 3 },
      headers: { x: '1', y: '2' },
      timeout: 9,
    })
  })

  it('evaluates JSExpression options and params against the scope', async () => {
    const handler = resolved('x')
    const { dataSourceMap, scope } = setup(
      {
        list: [
          item({
            type: 'custom',
            options: {
              uri: expr('"/api/" + this.state.path'),
              params: {
                id: expr('this.state.id'),
                nested: { flag: expr('this.state.id > 1') },
              },
            },
          }),
        ],
      },
      { custom: handler },
    )
    scope.state = { path: 'users', id: 2 }
    await dataSourceMap.info.load()
    expect(handler.mock.calls[0][0]).toMatchObject({
      uri: '/api/users',
      params: { id: 2, nested: { flag: true } },
    })
  })

  it('takes a whole-params JSExpression and replaces non-object params', async () => {
    const handler = resolved('x')
    const { dataSourceMap } = setup(
      {
        list: [
          item({
            type: 'custom',
            options: { uri: '/x', params: expr('{ q: 1 + 1 }') },
          }),
        ],
      },
      { custom: handler },
    )
    await dataSourceMap.info.load()
    expect(handler.mock.calls[0][0].params).toEqual({ q: 2 })
    await dataSourceMap.info.load('raw' as never)
    expect(handler.mock.calls[1][0].params).toBe('raw')
  })

  it('reaches the scope only through dataSourceMap, not the dataSource functions', async () => {
    const { dataSource, dataSourceMap, scope } = setup(
      { list: [item({ type: 'custom' })] },
      { custom: resolved('value') },
    )
    await expect(dataSource.info()).resolves.toBe('value')
    expect(scope.state.info).toBeUndefined()
    expect(dataSourceMap.info.data).toBe('value')
    await dataSourceMap.info.load(undefined, { assignToScope: false })
    expect(scope.state.info).toBeUndefined()
    await dataSourceMap.info.load()
    expect(scope.state.info).toBe('value')
  })

  it('does not write undefined data to the scope', async () => {
    const { dataSourceMap, context } = setup(
      { list: [item({ type: 'custom' })] },
      { custom: resolved(undefined) },
    )
    const setState = vi.spyOn(context, 'setState')
    await dataSourceMap.info.load()
    expect(dataSourceMap.info.status).toBe(RuntimeDataSourceStatus.Loaded)
    expect(setState).not.toHaveBeenCalled()
  })

  it('writes through the observable the context makes of each item', async () => {
    const writes: string[] = []
    const reactive = <T extends object>(target: T): T =>
      new Proxy(target, {
        set(obj, key, value) {
          writes.push(String(key))
          return Reflect.set(obj, key, value)
        },
      })
    const manager = createDataSourceManager(
      { list: [item({ type: 'custom' })] },
      {
        parse: (value) => value,
        setState: () => {},
        requestHandlersMap: { custom: resolved(1) },
        reactive,
      },
    )
    await manager.dataSourceMap.info.load()
    expect(writes).toEqual(['status', 'data', 'status'])
  })
})

describe('request handlers', () => {
  it('rejects an unknown type without a handler and records the error', async () => {
    const onError = vi.fn()
    const { dataSourceMap } = setup(
      {
        list: [
          item({
            type: 'mtop',
            errorHandler: fn('function (err) { this.onError(err) }'),
          }),
        ],
      },
      null,
      { onError },
    )
    await expect(dataSourceMap.info.load()).rejects.toThrow(
      'unsupported data source type: mtop',
    )
    expect(dataSourceMap.info.status).toBe(RuntimeDataSourceStatus.Error)
    expect(dataSourceMap.info.error).toBeInstanceOf(Error)
    expect(onError).toHaveBeenCalledWith(dataSourceMap.info.error)
  })

  it('takes the item requestHandler first', async () => {
    const mapped = resolved('mapped')
    const { dataSourceMap } = setup(
      {
        list: [
          item({
            type: 'custom',
            requestHandler: fn(
              'function (options) { return Promise.resolve({ data: options.uri }) }',
            ),
          }),
        ],
      },
      { custom: mapped },
    )
    await expect(dataSourceMap.info.load()).resolves.toBe('/api/info')
    expect(mapped).not.toHaveBeenCalled()
  })

  it.each(['fetch', undefined])(
    'uses the built-in fetch for type %s',
    async (type) => {
      const fetchStub = okFetch({ ok: true })
      vi.stubGlobal('fetch', fetchStub)
      const { dataSourceMap } = setup({ list: [item({ type })] })
      await expect(dataSourceMap.info.load()).resolves.toEqual({ ok: true })
      expect(fetchStub).toHaveBeenCalledTimes(1)
      expect(fetchStub.mock.calls[0][0]).toBe('/api/info?a=1')
    },
  )

  it('passes RequestInit options and headers of the item to the built-in fetch', async () => {
    const fetchStub = okFetch({ ok: true })
    vi.stubGlobal('fetch', fetchStub)
    const { dataSourceMap } = setup({
      list: [
        item({
          options: {
            uri: '/api/info',
            credentials: 'include',
            headers: { X: '1' },
          },
        }),
      ],
    })
    await expect(dataSourceMap.info.load()).resolves.toEqual({ ok: true })
    const init = fetchStub.mock.calls[0][1]
    expect(init?.credentials).toBe('include')
    expect(init?.headers).toMatchObject({ X: '1' })
  })

  it('lets a registered fetch handler override the built-in', async () => {
    const fetchStub = okFetch({ ok: true })
    vi.stubGlobal('fetch', fetchStub)
    const handler = resolved('override')
    const { dataSourceMap } = setup(
      { list: [item({ type: 'fetch' })] },
      {
        fetch: handler,
      },
    )
    await expect(dataSourceMap.info.load()).resolves.toBe('override')
    expect(fetchStub).not.toHaveBeenCalled()
  })

  it('uses the built-in jsonp', async () => {
    const observer = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node instanceof HTMLScriptElement && node.src) {
            const url = new URL(node.src)
            const callback = url.searchParams.get('callback')!
            ;(window as unknown as Record<string, (d: unknown) => void>)[
              callback
            ]({ q: url.searchParams.get('q') })
          }
        }
      }
    })
    observer.observe(document, { childList: true, subtree: true })
    try {
      const { dataSourceMap } = setup({
        list: [
          item({
            type: 'jsonp',
            options: { uri: 'https://api.test/x', params: { q: 'v' } },
          }),
        ],
      })
      await expect(dataSourceMap.info.load()).resolves.toEqual({ q: 'v' })
    } finally {
      observer.disconnect()
    }
  })
})

describe('shouldFetch', () => {
  it('skips the request without an error when it returns false', async () => {
    const handler = resolved('x')
    const onError = vi.fn()
    const { dataSourceMap } = setup(
      {
        list: [
          item({
            type: 'custom',
            shouldFetch: fn('function () { return this.state.ready }'),
            errorHandler: fn('function (err) { this.onError(err) }'),
          }),
        ],
      },
      { custom: handler },
      { onError },
    )
    await expect(dataSourceMap.info.load()).resolves.toBeUndefined()
    expect(handler).not.toHaveBeenCalled()
    expect(dataSourceMap.info.status).toBe(RuntimeDataSourceStatus.Initial)
    expect(dataSourceMap.info.error).toBeUndefined()
    expect(onError).not.toHaveBeenCalled()
  })

  it('runs before the options are evaluated', async () => {
    const handler = resolved('x')
    const { dataSourceMap, scope } = setup(
      {
        list: [
          item({
            type: 'custom',
            shouldFetch: fn('function () { return !!this.state.user }'),
            options: {
              uri: '/x',
              params: expr('({ id: this.state.user.id })'),
            },
          }),
        ],
      },
      { custom: handler },
    )
    await expect(dataSourceMap.info.load()).resolves.toBeUndefined()
    scope.state = { user: { id: 7 } }
    await dataSourceMap.info.load()
    expect(handler.mock.calls[0][0].params).toEqual({ id: 7 })
  })

  it('takes a boolean or a boolean expression', async () => {
    const handler = resolved('x')
    const { dataSourceMap } = setup(
      {
        list: [
          item({ id: 'off', type: 'custom', shouldFetch: false as never }),
          item({
            id: 'expr',
            type: 'custom',
            shouldFetch: expr('1 > 2') as never,
          }),
          item({ id: 'on', type: 'custom', shouldFetch: true as never }),
        ],
      },
      { custom: handler },
    )
    await dataSourceMap.off.load()
    await dataSourceMap.expr.load()
    await dataSourceMap.on.load()
    expect(handler).toHaveBeenCalledTimes(1)
  })
})

describe('willFetch', () => {
  it('may modify the options', async () => {
    const handler = resolved('x')
    const { dataSourceMap, scope } = setup(
      {
        list: [
          item({
            type: 'custom',
            willFetch: fn(
              'function (options) { options.params.name = this.state.name; return options }',
            ),
          }),
        ],
      },
      { custom: handler },
    )
    scope.state = { name: 'Alice' }
    await dataSourceMap.info.load({ age: 8 })
    expect(handler.mock.calls[0][0].params).toEqual({
      a: 1,
      age: 8,
      name: 'Alice',
    })
  })

  it('may return a promise', async () => {
    const handler = resolved('x')
    const { dataSourceMap } = setup(
      {
        list: [
          item({
            type: 'custom',
            willFetch: fn(
              'function (options) { return Promise.resolve(Object.assign({}, options, { params: { w: 1 } })) }',
            ),
          }),
        ],
      },
      { custom: handler },
    )
    await dataSourceMap.info.load()
    expect(handler.mock.calls[0][0].params).toEqual({ w: 1 })
  })

  it('fails the load when it throws', async () => {
    const handler = resolved('x')
    const { dataSourceMap } = setup(
      {
        list: [
          item({
            type: 'custom',
            willFetch: fn('function () { throw new Error("nope") }'),
          }),
        ],
      },
      { custom: handler },
    )
    await expect(dataSourceMap.info.load()).rejects.toThrow('nope')
    expect(handler).not.toHaveBeenCalled()
    expect(dataSourceMap.info.status).toBe(RuntimeDataSourceStatus.Error)
  })
})

describe('dataHandler', () => {
  it('defaults to the data of the response', async () => {
    const { dataSourceMap } = setup(
      { list: [item({ type: 'custom' })] },
      {
        custom: async () => ({ code: 200, data: 'body' }),
      },
    )
    await expect(dataSourceMap.info.load()).resolves.toBe('body')
  })

  it('receives the handler result unchanged', async () => {
    const raw = { payload: 42 }
    const { dataSourceMap } = setup(
      {
        list: [
          item({
            type: 'custom',
            dataHandler: fn('function (res) { return res }'),
          }),
        ],
      },
      { custom: async () => raw },
    )
    await expect(dataSourceMap.info.load()).resolves.toBe(raw)
  })

  it('may return a promise', async () => {
    const { dataSourceMap, scope } = setup(
      {
        list: [
          item({
            type: 'custom',
            dataHandler: fn(
              'async function (res) { return { wrapped: res.data } }',
            ),
          }),
        ],
      },
      { custom: resolved(1) },
    )
    await expect(dataSourceMap.info.load()).resolves.toEqual({ wrapped: 1 })
    expect(dataSourceMap.info.data).toEqual({ wrapped: 1 })
    expect(scope.state.info).toEqual({ wrapped: 1 })
  })

  it('fails the load when it throws or rejects', async () => {
    const onError = vi.fn()
    const { dataSourceMap } = setup(
      {
        list: [
          item({
            id: 'sync',
            type: 'custom',
            dataHandler: fn('function () { throw new Error("bad sync") }'),
            errorHandler: fn('function (err) { this.onError(err) }'),
          }),
          item({
            id: 'async',
            type: 'custom',
            dataHandler: fn(
              'async function () { throw new Error("bad async") }',
            ),
          }),
        ],
      },
      { custom: resolved(1) },
      { onError },
    )
    await expect(dataSourceMap.sync.load()).rejects.toThrow('bad sync')
    await expect(dataSourceMap.async.load()).rejects.toThrow('bad async')
    expect(dataSourceMap.async.status).toBe(RuntimeDataSourceStatus.Error)
    expect(onError).toHaveBeenCalledTimes(1)
  })

  it('applies the global dataHandler to items without their own', async () => {
    const { dataSourceMap } = setup(
      {
        list: [
          item({ id: 'plain', type: 'custom' }),
          item({
            id: 'own',
            type: 'custom',
            dataHandler: fn('function (res) { return "own:" + res.data }'),
          }),
        ],
        dataHandler: fn('function (res) { return "global:" + res.data }'),
      },
      { custom: resolved('x') },
    )
    await expect(dataSourceMap.plain.load()).resolves.toBe('global:x')
    await expect(dataSourceMap.own.load()).resolves.toBe('own:x')
  })
})

describe('errorHandler', () => {
  it('receives request failures, which still reject the load', async () => {
    const failure = new Error('boom')
    const onError = vi.fn()
    const { dataSourceMap, scope } = setup(
      {
        list: [
          item({
            type: 'custom',
            errorHandler: fn('function (err) { this.onError(err) }'),
          }),
        ],
      },
      { custom: () => Promise.reject(failure) },
      { onError },
    )
    await expect(dataSourceMap.info.load()).rejects.toBe(failure)
    expect(dataSourceMap.info.status).toBe(RuntimeDataSourceStatus.Error)
    expect(dataSourceMap.info.error).toBe(failure)
    expect(dataSourceMap.info.data).toBeUndefined()
    expect(onError).toHaveBeenCalledWith(failure)
    expect(scope.state.info).toBeUndefined()
  })
})

describe('reloadDataSource', () => {
  it('loads the isInit items and resolves to their data', async () => {
    const handler = vi.fn(async (options: Record<string, unknown>) => ({
      data: options.uri,
    }))
    const { reloadDataSource, scope } = setup(
      {
        list: [
          item({
            id: 'a',
            type: 'custom',
            isInit: true,
            options: { uri: 'a' },
          }),
          item({ id: 'b', type: 'custom', options: { uri: 'b' } }),
          item({
            id: 'c',
            type: 'custom',
            isInit: expr('this.state.flag'),
            options: { uri: 'c' },
          }),
          item({
            id: 'd',
            type: 'custom',
            isInit: false,
            options: { uri: 'd' },
          }),
        ],
      },
      { custom: handler },
    )
    scope.state = { flag: true }
    await expect(reloadDataSource()).resolves.toEqual(['a', 'c'])
    expect(handler.mock.calls.map(([options]) => options.uri)).toEqual([
      'a',
      'c',
    ])
  })

  it('loads one item by id with params', async () => {
    const handler = resolved('x')
    const { reloadDataSource } = setup(
      { list: [item({ type: 'custom' })] },
      { custom: handler },
    )
    await expect(reloadDataSource('info', { a: 2 })).resolves.toBe('x')
    expect(handler.mock.calls[0][0].params).toEqual({ a: 2 })
    await expect(reloadDataSource('missing')).rejects.toThrow(
      'data source not found: missing',
    )
  })

  it('loads isSync items in order, the others in parallel', async () => {
    vi.useFakeTimers()
    const log: string[] = []
    const handler = (options: Record<string, unknown>) => {
      log.push(`start ${options.uri}`)
      return new Promise((resolve) =>
        setTimeout(() => {
          log.push(`end ${options.uri}`)
          resolve({ data: options.uri })
        }, 100),
      )
    }
    const { reloadDataSource } = setup(
      {
        list: [
          item({
            id: 's1',
            type: 'c',
            isInit: true,
            isSync: true,
            options: { uri: 's1' },
          }),
          item({ id: 'p1', type: 'c', isInit: true, options: { uri: 'p1' } }),
          item({
            id: 's2',
            type: 'c',
            isInit: true,
            isSync: expr('true'),
            options: { uri: 's2' },
          }),
          item({ id: 'p2', type: 'c', isInit: true, options: { uri: 'p2' } }),
        ],
      },
      { c: handler },
    )
    const reload = reloadDataSource()
    await vi.runAllTimersAsync()
    await expect(reload).resolves.toEqual(['s1', 'p1', 's2', 'p2'])
    expect(log).toEqual([
      'start p1',
      'start p2',
      'start s1',
      'end p1',
      'end p2',
      'end s1',
      'start s2',
      'end s2',
    ])
  })

  it('keeps loading after a failure and rejects with the first one', async () => {
    const { reloadDataSource, dataSourceMap } = setup(
      {
        list: [
          item({ id: 'bad', type: 'bad', isInit: true, isSync: true }),
          item({ id: 'next', type: 'ok', isInit: true, isSync: true }),
          item({ id: 'other', type: 'bad', isInit: true }),
        ],
      },
      {
        bad: () => Promise.reject(new Error('first')),
        ok: resolved('fine'),
      },
    )
    await expect(reloadDataSource()).rejects.toThrow('first')
    expect(dataSourceMap.next.status).toBe(RuntimeDataSourceStatus.Loaded)
    expect(dataSourceMap.other.status).toBe(RuntimeDataSourceStatus.Error)
  })
})
