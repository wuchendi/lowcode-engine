/**
 * `src/lowcode/index.js` of generated projects: the page context (data
 * sources, utils, constants, i18n). The data sources run on the protocol
 * core (`./data-source`, copied from @cdlab996/lowcode-protocol), like in
 * the renderer. Plain JavaScript: it is copied as it is.
 */
import {
  defineComponent,
  nextTick,
  onMounted,
  reactive,
  shallowReactive,
} from 'vue'
import { createDataSourceManager } from './data-source'
import { constants, locale, messages, utils } from './project'

/** Marks a schema expression: evaluated with the page. */
export function expression(fn) {
  fn.isExpression = true
  return fn
}

/**
 * A data source value as the core reads it: expressions evaluated with the
 * page, functions called with it.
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
 * The page of a component, called in `setup()`: its `state`, `setState`,
 * `props` and context (`dataSourceMap`, `reloadDataSource`, `utils`,
 * `constants`, `i18n`, `currentLocale`), the `this` of the data source functions. `state`
 * holds the data source results and, once `bind` is called, the refs and
 * reactive objects of `setup()` (read and written unwrapped); its keys are
 * declared up front (`config.state` and the data source ids), as Vue 2
 * tracks no added key. Data sources with `isInit` load when the page is
 * mounted.
 */
export function usePage(config = {}, props = {}) {
  const dataSource = config.dataSource || []
  const keys = [...(config.state || []), ...dataSource.map((item) => item.id)]
  const state = reactive(
    Object.fromEntries(keys.map((key) => [key, undefined])),
  )
  const setState = (patch, callback) => {
    Object.assign(state, typeof patch === 'function' ? patch(state) : patch)
    if (callback) nextTick(callback)
  }
  const page = {
    state,
    setState,
    props,
    utils,
    constants,
    i18n,
    currentLocale: locale,
  }
  const { dataSourceMap, reloadDataSource } = createDataSourceManager(
    { list: dataSource },
    {
      parse: (value) => resolve(value, page),
      setState,
      reactive: shallowReactive,
    },
  )
  Object.assign(page, {
    dataSourceMap,
    reloadDataSource,
    /** Puts the refs and reactive objects of `setup()` in `state`. */
    bind(bindings) {
      Object.assign(state, bindings)
    },
  })
  onMounted(() => {
    // Failures are recorded on the items and passed to their errorHandler
    reloadDataSource().catch(() => {})
  })
  return page
}

/**
 * Renders its default slot with its other slots as its props: the slots in
 * prop values (`:columns="[{ render: lcSlot0 }]"`) of the template.
 */
export const LcSlots = defineComponent({
  setup(_, { slots }) {
    return () => slots.default?.({ ...slots })
  },
})
