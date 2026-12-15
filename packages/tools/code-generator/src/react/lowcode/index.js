/**
 * `src/lowcode/index.js` of generated React projects: the page state and
 * context (data sources, utils, constants, i18n). The data sources run on
 * the protocol core (`./data-source`, copied from @cdlab996/lowcode-protocol),
 * like in the renderer. Plain JavaScript: it is copied as it is.
 */
import {
  useCallback,
  useEffect,
  useState as useReactState,
  useReducer,
  useRef,
} from 'react'
import { createDataSourceManager } from './data-source'
import { constants, locale, messages, utils } from './project'

/** Marks a schema expression: evaluated with the page. */
export function expression(fn) {
  fn.isExpression = true
  return fn
}

/**
 * A data source value as the core reads it: expressions evaluated with the
 * page, functions called with it (the page of the latest render).
 */
function resolve(value, page) {
  if (typeof value === 'function') {
    if (value.isExpression) return value.call(page)
    return (...args) => value.apply(page, args)
  }
  if (Array.isArray(value)) return value.map((item) => resolve(item, page))
  if (value && typeof value === 'object') {
    const result = {}
    for (const key of Object.keys(value)) {
      result[key] = resolve(value[key], page)
    }
    return result
  }
  return value
}

/**
 * `i18n(key, params)`: the message of the current locale, `{name}` replaced;
 * empty without a message, like the renderer.
 */
export function i18n(key, params = {}) {
  const message = (messages[locale] || {})[key] || ''
  return String(message).replace(/\{(\w+)\}/g, (match, name) =>
    name in params ? String(params[name]) : match,
  )
}

/**
 * The page state: `setState` merges a partial state (or what an updater
 * returns from the previous state) into it, like the renderer's `setState`.
 */
export function useState(initial) {
  const [state, setFullState] = useReactState(initial)
  const setState = useCallback(
    (update) =>
      setFullState((prev) => ({
        ...prev,
        ...(typeof update === 'function' ? update(prev) : update),
      })),
    [],
  )
  return [state, setState]
}

/**
 * The data sources of one mount of the page: `page` is shared by the mounts
 * (`this` of the data source functions). Once the mount is gone (`active`
 * false), the results of its requests are ignored.
 */
function createMount(config, page, rerender) {
  const mount = { config, page, active: true }
  const { dataSourceMap, reloadDataSource } = createDataSourceManager(
    { list: config.dataSource || [] },
    {
      parse: (value) => resolve(value, page),
      setState: (state) => {
        if (mount.active) page.setState?.(state)
      },
      // Status and data changes of an item render the page again
      reactive: (item) =>
        new Proxy(item, {
          set(target, key, value) {
            target[key] = value
            if (mount.active) rerender()
            return true
          },
        }),
    },
  )
  mount.context = {
    dataSourceMap,
    reloadDataSource,
    utils,
    constants,
    i18n,
    currentLocale: locale,
  }
  Object.assign(page, mount.context)
  return mount
}

/**
 * The page context: `dataSourceMap`, `reloadDataSource`, `utils`,
 * `constants`, `i18n` and `currentLocale`. `config.dataSource` is the page's data source list;
 * its functions and expressions run with the page (`this`): the `scope` of
 * the latest render (`state`, `setState`, `props`) and the context. Loaded
 * data goes to `scope.setState`; data sources with `isInit` load on mount.
 */
export function usePage(config = {}, scope = {}) {
  const [, rerender] = useReducer((count) => count + 1, 0)
  const ref = useRef(null)
  if (!ref.current) ref.current = createMount(config, {}, rerender)
  const { page, context } = ref.current
  Object.assign(page, scope, context)

  useEffect(() => {
    // Mounted again after a cleanup (StrictMode): new data sources, the
    // previous ones stay inactive
    if (!ref.current.active) {
      const { config, page } = ref.current
      ref.current = createMount(config, page, rerender)
      rerender()
    }
    const mount = ref.current
    // Failures are recorded on the items and passed to their errorHandler
    mount.context.reloadDataSource().catch(() => {})
    return () => {
      mount.active = false
    }
  }, [])

  return context
}
