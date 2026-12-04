/**
 * The scenarios of the scene tests of the former data source engine package, on the core.
 * Request handlers resolve after timers driven by fake time.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { InterpretDataSourceConfig } from '../../src'
import { RuntimeDataSourceStatus as Status } from '../../src'
import { expr, fn, setup } from './_context'

const USER_URI = 'https://mocks.example/user.json'
const ORDERS_URI = 'https://mocks.example/orders.json'
const USER_DATA = { id: 9527, name: 'Alice' }
const ORDERS_DATA = [{ id: 123 }, { id: 456 }]
const ERROR_MSG = 'test error'

const delay = (ms: number) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

/** A handler answering `answer(options)` after 100ms. */
const delayed = (answer: (options: Record<string, any>) => unknown) =>
  vi.fn(async (options: Record<string, any>) => {
    await delay(100)
    return answer(options)
  })

/** A schema `requestHandler` answering after 1000ms. */
const slowHandler = fn(`function (options) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ data: { id: 9527, name: 'Alice', uri: options.uri } }), 1000)
  })
}`)

const user = (config: Partial<InterpretDataSourceConfig> = {}) =>
  ({
    id: 'user',
    isInit: true,
    type: 'fetch',
    options: { uri: USER_URI },
    ...config,
  }) as InterpretDataSourceConfig

const settle = (promise: Promise<unknown>) => promise.catch((error) => error)

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
})

describe('custom request handlers', () => {
  it('uses the requestHandler of each item; an item without one fails', async () => {
    const { dataSourceMap, reloadDataSource, scope, context } = setup({
      list: [
        user({ type: 'custom', isSync: true, requestHandler: slowHandler }),
        {
          id: 'orders',
          isInit: true,
          type: 'custom',
          isSync: true,
          requestHandler: fn(`function () {
            return new Promise((resolve, reject) => {
              setTimeout(() => reject(new Error('${ERROR_MSG}')), 1000)
            })
          }`),
          options: {
            uri: ORDERS_URI,
            params: expr('{ userId: this.state.user.id }'),
          },
        },
        {
          id: 'members',
          isInit: true,
          type: 'custom',
          isSync: true,
          options: { uri: 'https://mocks.example/members.json' },
        },
      ],
    })
    const setState = vi.spyOn(context, 'setState')
    expect(dataSourceMap.user.status).toBe(Status.Initial)
    expect(dataSourceMap.orders.status).toBe(Status.Initial)
    expect(dataSourceMap.members.status).toBe(Status.Initial)

    const reload = settle(reloadDataSource())
    await vi.advanceTimersByTimeAsync(50)
    expect(dataSourceMap.user.status).toBe(Status.Loading)
    await vi.advanceTimersByTimeAsync(1050)
    expect(dataSourceMap.orders.status).toBe(Status.Loading)
    await vi.advanceTimersByTimeAsync(1050)
    expect(dataSourceMap.members.status).toBe(Status.Error)
    await vi.runAllTimersAsync()
    expect(await reload).toBeInstanceOf(Error)

    expect(dataSourceMap.user.status).toBe(Status.Loaded)
    expect(dataSourceMap.user.data).toEqual({ ...USER_DATA, uri: USER_URI })
    expect(dataSourceMap.user.error).toBeUndefined()
    expect(dataSourceMap.orders.status).toBe(Status.Error)
    expect(dataSourceMap.orders.data).toBeUndefined()
    expect((dataSourceMap.orders.error as Error).message).toBe(ERROR_MSG)
    expect((dataSourceMap.members.error as Error).message).toBe(
      'unsupported data source type: custom',
    )
    expect(setState).toHaveBeenCalledTimes(1)
    expect(scope.state).toEqual({ user: { ...USER_DATA, uri: USER_URI } })
  })
})

describe('simplest defaults', () => {
  const schema = {
    list: [
      { id: 'user', type: 'fetch', options: { uri: USER_URI } },
    ] as InterpretDataSourceConfig[],
  }

  it('does not load an item without isInit; load() fetches its data', async () => {
    const fetchHandler = delayed(() => ({ data: USER_DATA }))
    const { dataSourceMap, reloadDataSource, scope } = setup(schema, {
      fetch: fetchHandler,
    })
    await expect(reloadDataSource()).resolves.toEqual([])
    expect(fetchHandler).not.toHaveBeenCalled()

    const load = dataSourceMap.user.load()
    await vi.advanceTimersByTimeAsync(50)
    expect(dataSourceMap.user.status).toBe(Status.Loading)
    await vi.runAllTimersAsync()
    await expect(load).resolves.toEqual(USER_DATA)

    expect(dataSourceMap.user.status).toBe(Status.Loaded)
    expect(dataSourceMap.user.data).toEqual(USER_DATA)
    expect(dataSourceMap.user.error).toBeUndefined()
    expect(scope.state.user).toEqual(USER_DATA)
    expect(fetchHandler).toHaveBeenCalledTimes(1)
    expect(fetchHandler.mock.calls[0][0].uri).toBe(USER_URI)
  })

  it('records a failed request', async () => {
    const fetchHandler = delayed(() => {
      throw new Error(ERROR_MSG)
    })
    const { dataSourceMap, context } = setup(schema, { fetch: fetchHandler })
    const setState = vi.spyOn(context, 'setState')
    const load = settle(dataSourceMap.user.load())
    await vi.advanceTimersByTimeAsync(50)
    expect(dataSourceMap.user.status).toBe(Status.Loading)
    await vi.runAllTimersAsync()
    expect(await load).toBeInstanceOf(Error)

    expect(dataSourceMap.user.status).toBe(Status.Error)
    expect(dataSourceMap.user.data).toBeUndefined()
    expect((dataSourceMap.user.error as Error).message).toBe(ERROR_MSG)
    expect(setState).not.toHaveBeenCalled()
    expect(fetchHandler).toHaveBeenCalledTimes(1)
  })
})

describe('sync data sources in serial', () => {
  const schema = {
    list: [
      user({ isSync: true }),
      {
        id: 'orders',
        isInit: true,
        type: 'fetch',
        isSync: true,
        options: {
          uri: ORDERS_URI,
          params: expr('{ userId: this.state.user.id }'),
        },
      },
      {
        id: 'orderList',
        isInit: true,
        type: 'fetch',
        isSync: true,
        options: {
          uri: ORDERS_URI,
          params: { keyword: expr('this.state.user.id') },
        },
      },
    ] as InterpretDataSourceConfig[],
  }

  it('loads each after the previous one, with its data in the state', async () => {
    const fetchHandler = delayed(({ uri }) => ({
      data: uri === USER_URI ? USER_DATA : ORDERS_DATA,
    }))
    const { dataSourceMap, reloadDataSource, scope, context } = setup(schema, {
      fetch: fetchHandler,
    })
    const setState = vi.spyOn(context, 'setState')

    const reload = reloadDataSource()
    await vi.advanceTimersByTimeAsync(50)
    expect(dataSourceMap.user.status).toBe(Status.Loading)
    expect(dataSourceMap.orders.status).toBe(Status.Initial)
    await vi.advanceTimersByTimeAsync(100)
    expect(dataSourceMap.orders.status).toBe(Status.Loading)
    await vi.advanceTimersByTimeAsync(100)
    expect(dataSourceMap.orderList.status).toBe(Status.Loading)
    await vi.runAllTimersAsync()
    await expect(reload).resolves.toEqual([USER_DATA, ORDERS_DATA, ORDERS_DATA])

    expect(dataSourceMap.user.status).toBe(Status.Loaded)
    expect(dataSourceMap.orders.status).toBe(Status.Loaded)
    expect(dataSourceMap.orderList.status).toBe(Status.Loaded)
    expect(setState).toHaveBeenCalledTimes(3)
    expect(scope.state.user).toEqual(USER_DATA)
    expect(scope.state.orders).toEqual(ORDERS_DATA)
    expect(fetchHandler.mock.calls.map(([options]) => options.params)).toEqual([
      undefined,
      { userId: 9527 },
      { keyword: 9527 },
    ])
  })

  it('goes on after a failure', async () => {
    const fetchHandler = delayed(({ uri }) => {
      if (uri === USER_URI) return { data: USER_DATA }
      throw new Error(ERROR_MSG)
    })
    const { dataSourceMap, reloadDataSource, scope } = setup(schema, {
      fetch: fetchHandler,
    })
    const reload = settle(reloadDataSource())
    await vi.advanceTimersByTimeAsync(50)
    expect(dataSourceMap.user.status).toBe(Status.Loading)
    await vi.advanceTimersByTimeAsync(100)
    expect(dataSourceMap.orders.status).toBe(Status.Loading)
    await vi.runAllTimersAsync()
    expect(((await reload) as Error).message).toBe(ERROR_MSG)

    expect(dataSourceMap.user.status).toBe(Status.Loaded)
    expect(dataSourceMap.user.data).toEqual(USER_DATA)
    expect(dataSourceMap.orders.status).toBe(Status.Error)
    expect(dataSourceMap.orders.data).toBeUndefined()
    expect((dataSourceMap.orders.error as Error).message).toBe(ERROR_MSG)
    expect(dataSourceMap.orderList.status).toBe(Status.Error)
    expect(scope.state.user).toEqual(USER_DATA)
    expect(scope.state.orders).toBeUndefined()
    expect(fetchHandler).toHaveBeenCalledTimes(3)
  })
})

describe('url params', () => {
  it('loads through a registered urlParams handler without options', async () => {
    const URL_PARAMS = { name: 'Alice', age: '18' }
    const urlParamsHandler = vi.fn(async () => ({ data: URL_PARAMS }))
    const { dataSourceMap, reloadDataSource, scope } = setup(
      { list: [{ id: 'urlParams', isInit: true, type: 'urlParams' }] },
      { urlParams: urlParamsHandler },
    )
    expect(dataSourceMap.urlParams.status).toBe(Status.Initial)
    await expect(reloadDataSource()).resolves.toEqual([URL_PARAMS])

    expect(dataSourceMap.urlParams.status).toBe(Status.Loaded)
    expect(dataSourceMap.urlParams.data).toEqual(URL_PARAMS)
    expect(scope.state.urlParams).toEqual(URL_PARAMS)
    expect(urlParamsHandler).toHaveBeenCalledTimes(1)
    expect(urlParamsHandler.mock.calls[0]).toEqual([
      { headers: {}, params: undefined },
      scope,
    ])
  })
})

describe('custom response status', () => {
  const schema = {
    list: [
      user({
        dataHandler: fn(`function dataHandler(response) {
          const { data } = response
          if (!data) throw new Error('empty data!')
          if (data.success) return data.data
          this.recordError({ type: 'FETCH_ERROR', detail: data })
          throw new Error(data.message)
        }`),
      }),
    ],
  }

  it('unwraps a successful response', async () => {
    const recordError = vi.fn()
    const fetchHandler = delayed(() => ({
      data: { success: true, data: USER_DATA },
    }))
    const { dataSourceMap, reloadDataSource, scope } = setup(
      schema,
      { fetch: fetchHandler },
      { recordError },
    )
    const reload = reloadDataSource()
    await vi.advanceTimersByTimeAsync(50)
    expect(dataSourceMap.user.status).toBe(Status.Loading)
    await vi.runAllTimersAsync()
    await reload

    expect(dataSourceMap.user.status).toBe(Status.Loaded)
    expect(dataSourceMap.user.data).toEqual(USER_DATA)
    expect(scope.state.user).toEqual(USER_DATA)
    expect(fetchHandler.mock.calls[0][0].uri).toBe(USER_URI)
    expect(recordError).not.toHaveBeenCalled()
  })

  it('turns a failure status into an error', async () => {
    const recordError = vi.fn()
    const detail = { success: false, message: ERROR_MSG, code: 'E_FOO' }
    const fetchHandler = delayed(() => ({ data: detail }))
    const { dataSourceMap, reloadDataSource, scope } = setup(
      schema,
      { fetch: fetchHandler },
      { recordError },
    )
    const reload = settle(reloadDataSource())
    await vi.runAllTimersAsync()
    await reload

    expect(dataSourceMap.user.status).toBe(Status.Error)
    expect(dataSourceMap.user.data).toBeUndefined()
    expect((dataSourceMap.user.error as Error).message).toBe(ERROR_MSG)
    expect(scope.state.user).toBeUndefined()
    expect(recordError).toHaveBeenCalledExactlyOnceWith({
      type: 'FETCH_ERROR',
      detail,
    })
  })
})

describe('data handler eats errors', () => {
  it('turns an error response into data instead of failing', async () => {
    const fetchHandler = delayed(() => ({
      data: { success: false, message: ERROR_MSG },
    }))
    const { dataSourceMap, reloadDataSource, scope } = setup(
      {
        list: [
          user({
            dataHandler: fn(`function (response) {
              return response.data.success ? response.data : { fallback: true }
            }`),
          }),
        ],
      },
      { fetch: fetchHandler },
    )
    const reload = reloadDataSource()
    await vi.runAllTimersAsync()
    await expect(reload).resolves.toEqual([{ fallback: true }])
    expect(dataSourceMap.user.status).toBe(Status.Loaded)
    expect(dataSourceMap.user.error).toBeUndefined()
    expect(scope.state.user).toEqual({ fallback: true })
  })

  it('does not see a failed request, which stays an error', async () => {
    const fetchHandler = delayed(() => {
      throw new Error(ERROR_MSG)
    })
    const dataHandler = vi.fn((response: { data: unknown }) => response.data)
    const { dataSourceMap, reloadDataSource } = setup(
      { list: [user({ dataHandler: dataHandler as never })] },
      { fetch: fetchHandler },
    )
    const reload = settle(reloadDataSource())
    await vi.advanceTimersByTimeAsync(50)
    expect(dataSourceMap.user.status).toBe(Status.Loading)
    await vi.runAllTimersAsync()
    await reload

    expect(dataHandler).not.toHaveBeenCalled()
    expect(dataSourceMap.user.status).toBe(Status.Error)
    expect(dataSourceMap.user.data).toBeUndefined()
    expect((dataSourceMap.user.error as Error).message).toBe(ERROR_MSG)
    expect(fetchHandler.mock.calls[0][0].uri).toBe(USER_URI)
  })
})

describe('data handler returns a promise', () => {
  const schema = {
    list: [
      user({
        dataHandler: fn(`async function dataHandler(response) {
          const { data } = response
          await new Promise((resolve) => setTimeout(resolve, 100))
          if (data.success) return data.data
          this.recordError({ type: 'FETCH_ERROR', detail: data })
          throw new Error(data.message)
        }`),
      }),
    ],
  }

  it('waits for the data', async () => {
    const recordError = vi.fn()
    const fetchHandler = delayed(() => ({
      data: { success: true, data: USER_DATA },
    }))
    const { dataSourceMap, reloadDataSource, scope } = setup(
      schema,
      { fetch: fetchHandler },
      { recordError },
    )
    const reload = reloadDataSource()
    await vi.advanceTimersByTimeAsync(150)
    expect(dataSourceMap.user.status).toBe(Status.Loading)
    await vi.runAllTimersAsync()
    await expect(reload).resolves.toEqual([USER_DATA])
    expect(dataSourceMap.user.status).toBe(Status.Loaded)
    expect(scope.state.user).toEqual(USER_DATA)
    expect(recordError).not.toHaveBeenCalled()
  })

  it('fails with its rejection', async () => {
    const recordError = vi.fn()
    const fetchHandler = delayed(() => ({
      data: { success: false, message: ERROR_MSG, code: 'E_FOO' },
    }))
    const { dataSourceMap, reloadDataSource, scope } = setup(
      schema,
      { fetch: fetchHandler },
      { recordError },
    )
    const reload = settle(reloadDataSource())
    await vi.runAllTimersAsync()
    await reload
    expect(dataSourceMap.user.status).toBe(Status.Error)
    expect((dataSourceMap.user.error as Error).message).toBe(ERROR_MSG)
    expect(scope.state.user).toBeUndefined()
    expect(recordError).toHaveBeenCalledTimes(1)
  })
})

describe('isInit false', () => {
  it('is never loaded by reloadDataSource', async () => {
    const fetchHandler = delayed(() => ({ data: USER_DATA }))
    const { dataSourceMap, reloadDataSource, context } = setup(
      { list: [user({ isInit: false })] },
      { fetch: fetchHandler },
    )
    const setState = vi.spyOn(context, 'setState')
    const reload = reloadDataSource()
    await vi.advanceTimersByTimeAsync(50)
    expect(dataSourceMap.user.status).toBe(Status.Initial)
    await vi.runAllTimersAsync()
    await reload
    expect(dataSourceMap.user.status).toBe(Status.Initial)
    expect(dataSourceMap.user.data).toBeUndefined()
    expect(setState).not.toHaveBeenCalled()
    expect(fetchHandler).not.toHaveBeenCalled()
  })
})

describe('shouldFetch controls the request', () => {
  it('skips the item it returns false for', async () => {
    const fetchHandler = delayed(() => ({ data: USER_DATA }))
    const { dataSourceMap, reloadDataSource, scope } = setup(
      {
        list: [
          user({ isSync: true }),
          {
            id: 'orders',
            isInit: true,
            type: 'fetch',
            isSync: true,
            shouldFetch: fn('function () { return false }'),
            options: {
              uri: ORDERS_URI,
              params: expr('{ userId: this.state.user.id }'),
            },
          },
        ],
      },
      { fetch: fetchHandler },
    )
    const reload = reloadDataSource()
    await vi.advanceTimersByTimeAsync(50)
    expect(dataSourceMap.user.status).toBe(Status.Loading)
    await vi.runAllTimersAsync()
    await expect(reload).resolves.toEqual([USER_DATA, undefined])

    expect(dataSourceMap.user.status).toBe(Status.Loaded)
    expect(dataSourceMap.orders.status).toBe(Status.Initial)
    expect(dataSourceMap.orders.error).toBeUndefined()
    expect(scope.state.user).toEqual(USER_DATA)
    expect(fetchHandler).toHaveBeenCalledTimes(1)
    expect(fetchHandler.mock.calls[0][0].uri).toBe(USER_URI)
  })
})

describe('willFetch options', () => {
  it('modifies the options of each load, params included', async () => {
    const requestHandler = vi.fn(async (options: Record<string, any>) => {
      await delay(1000)
      return { data: { ...USER_DATA, uri: options.uri } }
    })
    const { dataSourceMap, reloadDataSource } = setup({
      list: [
        user({
          type: 'custom',
          isSync: true,
          requestHandler: requestHandler as never,
          options: { uri: USER_URI, params: { age: 8 } },
          willFetch: fn(`function (options) {
            options.params.name = 'Alice'
            return options
          }`),
        }),
      ],
    })
    const reload = reloadDataSource()
    await vi.advanceTimersByTimeAsync(50)
    expect(dataSourceMap.user.loading).toBe(true)
    await vi.advanceTimersByTimeAsync(1050)
    expect(requestHandler.mock.calls[0][0].params).toEqual({
      age: 8,
      name: 'Alice',
    })

    const load = dataSourceMap.user.load({ name: 'Tom', age: 30, company: 'x' })
    await vi.runAllTimersAsync()
    await Promise.all([reload, load])
    expect(requestHandler.mock.calls[1][0].params).toEqual({
      age: 30,
      name: 'Alice',
      company: 'x',
    })
    expect(dataSourceMap.user.status).toBe(Status.Loaded)
  })
})

describe('JSExpression params', () => {
  it('evaluates nested expressions against the state loaded before', async () => {
    const URL_PARAMS = { name: 'Lixue School', area: 'nanjing' }
    const requestHandler = vi.fn(async (options: Record<string, any>) => {
      await delay(1000)
      return { data: { ...USER_DATA, uri: options.uri } }
    })
    const { dataSourceMap, reloadDataSource } = setup(
      {
        list: [
          { id: 'urlParams', isInit: true, isSync: true, type: 'urlParams' },
          user({
            type: 'custom',
            isSync: true,
            requestHandler: requestHandler as never,
            options: {
              uri: USER_URI,
              params: {
                age: 8,
                school: {
                  name: expr('this.state.urlParams.name'),
                  area: expr('this.state.urlParams.area'),
                },
              },
            },
          }),
        ],
      },
      { urlParams: async () => ({ data: URL_PARAMS }) },
    )
    const reload = reloadDataSource()
    await vi.advanceTimersByTimeAsync(50)
    expect(dataSourceMap.urlParams.status).toBe(Status.Loaded)
    expect(dataSourceMap.user.loading).toBe(true)
    await vi.runAllTimersAsync()
    await reload
    expect(requestHandler.mock.calls[0][0].params).toEqual({
      age: 8,
      school: URL_PARAMS,
    })
    expect(dataSourceMap.user.status).toBe(Status.Loaded)
  })
})
