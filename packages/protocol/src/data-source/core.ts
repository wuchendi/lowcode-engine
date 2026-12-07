import { isFunction, isPlainObject } from '../check'
import { withGlobalDataHandler } from '../schema'
import type { JsonpOptions } from './jsonp'
import { jsonp } from './jsonp'
import type { RequestOptions } from './request'
import { request } from './request'
import type { InterpretDataSource, InterpretDataSourceConfig } from './types'
import { RuntimeDataSourceStatus } from './types'

/**
 * Requests the data of a data source type. The result goes through the
 * item's `dataHandler` (by default its `data`).
 */
export type DataSourceRequestHandler = (
  options: Record<string, any>,
  scope?: unknown,
) => Promise<unknown>

export type DataSourceRequestHandlers = Record<string, DataSourceRequestHandler>

/** What the core needs from the container it runs in. */
export interface DataSourceContext {
  /**
   * Evaluates a schema value against the scope: JSExpression and JSFunction
   * (functions bound to the scope), nested in objects and arrays.
   */
  parse(value: unknown): any
  /** Receives `{ [id]: data }` when a load writes its data to the scope. */
  setState(state: Record<string, unknown>): void
  /** Handlers by data source type; they take precedence over the built-in ones. */
  requestHandlersMap?: DataSourceRequestHandlers | null
  /** Passed to the request handlers as their second argument. */
  scope?: unknown
  /**
   * Makes an item observable (e.g. Vue's `shallowReactive`); the core writes
   * the item's state through what it returns.
   */
  reactive?<T extends object>(item: T): T
}

/** Options of one load, merged over the configured options. */
export interface DataSourceLoadOptions {
  headers?: Record<string, unknown>
  /** Write the data to the scope (`setState`); true by default. */
  assignToScope?: boolean
  [option: string]: unknown
}

export type DataSourceLoad<T = unknown> = (
  params?: Record<string, unknown>,
  options?: DataSourceLoadOptions,
) => Promise<T | undefined>

/** A data source at runtime: `this.dataSourceMap[id]`. */
export interface DataSourceItem<T = unknown> {
  data: T | undefined
  error: unknown
  status: RuntimeDataSourceStatus
  readonly loading: boolean
  /** `isInit` of the schema, evaluated now. */
  readonly isInit: boolean
  load: DataSourceLoad<T>
}

export interface DataSourceManager {
  /** `this.dataSource[id](params)`: loads without writing to the scope. */
  dataSource: Record<string, DataSourceLoad>
  dataSourceMap: Record<string, DataSourceItem>
  /**
   * Loads one item by id, or every `isInit` item: the `isSync` ones one after
   * the other in list order, the others in parallel. Resolves to their data
   * in list order; rejects with the first failure once all have settled.
   */
  reloadDataSource(
    id?: string,
    params?: Record<string, unknown>,
    options?: DataSourceLoadOptions,
  ): Promise<unknown>
}

/** Handlers of the data source types supported without registration. */
const BUILTIN_HANDLERS: DataSourceRequestHandlers = {
  fetch: (options) => request(options as RequestOptions),
  jsonp: (options) => jsonp(options as JsonpOptions),
}

const defaultDataHandler = (response: unknown) =>
  (response as { data?: unknown } | undefined)?.data

function createItem(
  config: InterpretDataSourceConfig,
  context: DataSourceContext,
): DataSourceItem {
  const parse = (value: unknown) =>
    value === undefined ? undefined : context.parse(value)
  const type = config.type ?? 'fetch'
  const handlers = context.requestHandlersMap ?? {}
  const handler: DataSourceRequestHandler | undefined =
    parse(config.requestHandler) ??
    (Object.prototype.hasOwnProperty.call(handlers, type)
      ? handlers[type]
      : BUILTIN_HANDLERS[type])
  const shouldFetch = parse(config.shouldFetch)
  const willFetch = parse(config.willFetch)
  const dataHandler = parse(config.dataHandler) ?? defaultDataHandler
  const errorHandler = parse(config.errorHandler)

  const target: DataSourceItem = {
    data: undefined,
    error: undefined,
    status: RuntimeDataSourceStatus.Initial,
    get loading() {
      return this.status === RuntimeDataSourceStatus.Loading
    },
    get isInit() {
      return !!parse(config.isInit)
    },
    load,
  }
  const item = context.reactive ? context.reactive(target) : target

  async function load(
    inputParams?: Record<string, unknown>,
    inputOptions: DataSourceLoadOptions = {},
  ) {
    const {
      headers: inputHeaders,
      assignToScope = true,
      ...otherOptions
    } = inputOptions
    try {
      if (!handler) {
        throw new Error(`unsupported data source type: ${config.type}`)
      }
      const fetching = isFunction(shouldFetch)
        ? shouldFetch()
        : typeof shouldFetch === 'boolean'
          ? shouldFetch
          : true
      if (!fetching) return undefined

      const { params, headers, ...options } = parse(config.options ?? {}) ?? {}
      item.status = RuntimeDataSourceStatus.Loading
      const requestOptions = {
        ...options,
        ...otherOptions,
        headers: { ...headers, ...inputHeaders },
        params:
          isPlainObject(params) && isPlainObject(inputParams)
            ? { ...params, ...inputParams }
            : (inputParams ?? params),
      }
      const response = await handler(
        isFunction(willFetch)
          ? await willFetch(requestOptions)
          : requestOptions,
        context.scope,
      )
      const data = await dataHandler(response)
      item.data = data
      item.status = RuntimeDataSourceStatus.Loaded
      if (data !== undefined && assignToScope) {
        context.setState({ [config.id]: data })
      }
      return data
    } catch (error) {
      item.status = RuntimeDataSourceStatus.Error
      item.error = error
      if (isFunction(errorHandler)) errorHandler(error)
      throw error
    }
  }

  return item
}

type Settled = { ok: true; value: unknown } | { ok: false; error: unknown }

const settle = (promise: Promise<unknown>): Promise<Settled> =>
  promise.then(
    (value) => ({ ok: true, value }),
    (error) => ({ ok: false, error }),
  )

/**
 * The data sources of a container (page, block, component) from its
 * `dataSource` schema: `list` and the global `dataHandler`, the default
 * `dataHandler` of the items without their own.
 */
export function createDataSourceManager(
  { list = [], dataHandler }: InterpretDataSource,
  context: DataSourceContext,
): DataSourceManager {
  const configs = withGlobalDataHandler(list, dataHandler)
  const dataSource: Record<string, DataSourceLoad> = {}
  const dataSourceMap: Record<string, DataSourceItem> = {}
  for (const config of configs) {
    const item = createItem(config, context)
    dataSourceMap[config.id] = item
    dataSource[config.id] = (params, options) =>
      item.load(params, { assignToScope: false, ...options })
  }

  async function reloadDataSource(
    id?: string,
    params?: Record<string, unknown>,
    options?: DataSourceLoadOptions,
  ) {
    if (id) {
      const item = dataSourceMap[id]
      if (!item) throw new Error(`data source not found: ${id}`)
      return item.load(params, options)
    }
    const init = configs.filter((config) => dataSourceMap[config.id].isInit)
    const isSync = (config: InterpretDataSourceConfig) =>
      config.isSync !== undefined && !!context.parse(config.isSync)
    const results = new Map<string, Promise<Settled>>()
    for (const config of init) {
      if (!isSync(config)) {
        results.set(config.id, settle(dataSourceMap[config.id].load()))
      }
    }
    for (const config of init) {
      if (isSync(config)) {
        const result = await settle(dataSourceMap[config.id].load())
        results.set(config.id, Promise.resolve(result))
      }
    }
    const settled = await Promise.all(
      init.map((config) => results.get(config.id) as Promise<Settled>),
    )
    const failure = settled.find((result) => !result.ok)
    if (failure && !failure.ok) throw failure.error
    return settled.map((result) => (result.ok ? result.value : undefined))
  }

  return { dataSource, dataSourceMap, reloadDataSource }
}
