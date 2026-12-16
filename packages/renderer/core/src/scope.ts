import type {
  DataSourceItem,
  DataSourceLoad,
  DataSourceManager,
  DataSourceRequestHandlers,
  I18nMessages,
  InterpretDataSource,
} from '@cdlab996/lowcode-protocol'
import {
  createDataSourceManager,
  parseSchema,
} from '@cdlab996/lowcode-protocol'
import { mountCss } from './css'
import { formatMessage } from './i18n'
import type { Reactivity } from './reactivity'

/** What every root of an app shares. */
export interface AppContext {
  utils?: Record<string, unknown>
  constants?: Record<string, unknown>
  messages?: I18nMessages
  /** The current locale; read on every use, so it may be reactive. */
  locale(): string
  requestHandlers?: DataSourceRequestHandlers | null
}

/** The parts of a page, block or component schema the runtime reads. */
export interface RootSchema {
  componentName?: string
  fileName?: string
  state?: Record<string, unknown>
  methods?: Record<string, unknown>
  lifeCycles?: Record<string, unknown>
  dataSource?: InterpretDataSource
  css?: string
  /** Values derived from the state, read as `this.<name>`. */
  computed?: Record<string, unknown>
  watch?: WatchSchema[]
}

/** A watcher of a root: `source` and `handler` are functions of the scope. */
export interface WatchSchema {
  source: unknown
  handler: unknown
  deep?: boolean
  immediate?: boolean
}

/** The lifecycles of the protocol, called by the adapters. */
export type Lifecycle =
  | 'componentDidMount'
  | 'componentDidUpdate'
  | 'componentWillUnmount'
  | 'componentDidCatch'

type StatePatch = Record<string, unknown>

/**
 * `this` of the expressions, methods, lifecycles and data source handlers
 * of a root, the same for every framework.
 */
export interface Scope {
  readonly state: Record<string, any>
  /** Merges the patch into the state; `callback` runs after the renders. */
  setState(
    patch: StatePatch | ((state: Record<string, any>) => StatePatch | null),
    callback?: () => void,
  ): void
  readonly props: Record<string, any>
  readonly $refs: Record<string, unknown>
  $(ref: string): unknown
  readonly dataSource: Record<string, DataSourceLoad>
  readonly dataSourceMap: Record<string, DataSourceItem>
  reloadDataSource: DataSourceManager['reloadDataSource']
  i18n(key: string, values?: Record<string, unknown>): string
  readonly currentLocale: string
  readonly utils: Record<string, any>
  readonly constants: Record<string, any>
  [key: string]: any
}

export interface Root {
  readonly scope: Scope
  /** Calls a lifecycle of the schema, if it has it. */
  run(name: Lifecycle, ...args: unknown[]): void
  /**
   * Sets or clears (`null`) the instance of a `ref`. An item of a loop
   * passes its loop path: the ref is then the shown items in order.
   */
  setRef(name: string, instance: unknown, path?: number[]): void
  /** Stops the watchers and removes the root's CSS. */
  dispose(): void
}

export interface RootOptions {
  app: AppContext
  reactivity: Reactivity
  /** The props of a block or component root, reactive. */
  props?: Record<string, unknown>
}

const comparePaths = (a: number[], b: number[]) => {
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    if (a[i] !== b[i]) return a[i] - b[i]
  }
  return a.length - b.length
}

/**
 * Creates the scope of a root: methods, then state, computed values and
 * data sources; then runs `constructor`, starts the watchers and loads the
 * `isInit` data sources.
 */
export function createRoot(
  schema: RootSchema,
  { app, reactivity, props = {} }: RootOptions,
): Root {
  const scope = {} as Scope
  const refs: Record<string, unknown> = {}
  const loopRefs = new Map<string, Map<string, [number[], unknown]>>()
  // Read through a reactive holder: Vue 2 tracks there the keys added to
  // the state later
  let holder: { state: Record<string, any> } = { state: {} }

  const define = (key: string, get: () => unknown) =>
    Object.defineProperty(scope, key, { get, enumerable: true })
  define('state', () => holder.state)
  define('props', () => props)
  define('$refs', () => refs)
  define('currentLocale', () => app.locale())
  define('utils', () => app.utils ?? {})
  define('constants', () => app.constants ?? {})
  scope.$ = (ref) => refs[ref]
  scope.i18n = (key, values) =>
    formatMessage(app.messages, app.locale(), key, values)
  scope.setState = (patch, callback) => {
    const values = typeof patch === 'function' ? patch(holder.state) : patch
    for (const [key, value] of Object.entries(values ?? {})) {
      reactivity.set(holder.state, key, value)
    }
    if (callback) reactivity.nextTick(callback)
  }

  for (const [name, method] of Object.entries(schema.methods ?? {})) {
    const fn = parseSchema(method, scope)
    if (typeof fn === 'function') scope[name] = fn
  }
  holder = reactivity.reactive({
    state: (parseSchema(schema.state ?? {}, scope) ?? {}) as Record<
      string,
      any
    >,
  })
  for (const [name, getter] of Object.entries(schema.computed ?? {})) {
    const fn = parseSchema(getter, scope)
    if (name in scope) {
      console.warn(`[lowcode-renderer] computed ${name} is taken`)
    } else if (typeof fn === 'function') {
      const value = reactivity.computed(fn as () => unknown)
      define(name, () => value.value)
    }
  }

  const manager = createDataSourceManager(schema.dataSource ?? { list: [] }, {
    parse: (value) => parseSchema(value, scope),
    setState: (values) => scope.setState(values),
    requestHandlersMap: app.requestHandlers,
    scope,
    reactive: reactivity.shallowReactive,
  })
  define('dataSource', () => manager.dataSource)
  define('dataSourceMap', () => manager.dataSourceMap)
  scope.reloadDataSource = manager.reloadDataSource

  // No prototype: `constructor` is a lifecycle name
  const lifecycles: Record<string, (...args: unknown[]) => unknown> =
    Object.create(null)
  for (const [name, hook] of Object.entries(schema.lifeCycles ?? {})) {
    const fn = parseSchema(hook, scope)
    if (typeof fn === 'function') lifecycles[name] = fn as never
  }

  // A lifecycle of the page's code may fail while it is being written
  const run = (name: string, args: unknown[] = []) => {
    try {
      lifecycles[name]?.(...args)
    } catch (error) {
      console.warn(`[lowcode-renderer] ${name} failed`, error)
    }
  }

  const removeCss = mountCss(schema.css)
  run('constructor')
  const stops = (schema.watch ?? []).flatMap((entry) => {
    const source = parseSchema(entry.source, scope)
    const handler = parseSchema(entry.handler, scope)
    if (typeof source !== 'function' || typeof handler !== 'function') {
      console.warn('[lowcode-renderer] a watcher needs a source and a handler')
      return []
    }
    const guarded =
      (fn: (...args: unknown[]) => unknown) =>
      (...args: unknown[]) => {
        try {
          return fn(...args)
        } catch (error) {
          console.warn('[lowcode-renderer] a watcher failed', error)
        }
      }
    return [
      reactivity.watch(guarded(source as never), guarded(handler as never), {
        deep: !!entry.deep,
        immediate: !!entry.immediate,
      }),
    ]
  })
  manager.reloadDataSource().catch((error) => {
    console.warn('[lowcode-renderer] data source failed', error)
  })

  return {
    scope,
    run: (name, ...args) => run(name, args),
    setRef(name, instance, path) {
      if (!path) {
        if (instance != null) refs[name] = instance
        else delete refs[name]
        return
      }
      let items = loopRefs.get(name)
      if (!items) loopRefs.set(name, (items = new Map()))
      const id = path.join('.')
      if (instance != null) items.set(id, [path, instance])
      else items.delete(id)
      refs[name] = [...items.values()]
        .sort(([a], [b]) => comparePaths(a, b))
        .map(([, item]) => item)
    },
    dispose() {
      for (const stop of stops) stop()
      removeCss()
    },
  }
}
