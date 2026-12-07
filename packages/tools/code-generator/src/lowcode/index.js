/**
 * `src/lowcode/index.js` of generated projects: the page context (data
 * sources, utils, constants, i18n). The data sources run on the protocol
 * core (`./data-source`, copied from @cdlab996/lowcode-protocol), like in
 * the renderer. Plain JavaScript: it is copied as it is.
 */
import { shallowReactive } from 'vue'
import { createDataSourceManager } from './data-source'
import { constants, locale, messages, utils } from './project'

/** Marks a schema expression: evaluated with the component instance. */
export function expression(fn) {
  fn.isExpression = true
  return fn
}

/**
 * A data source value as the core reads it: expressions evaluated with the
 * page instance, functions called with it (the instance of the moment, as
 * the context is shared by the instances of a page).
 */
function resolve(value, getVm) {
  if (typeof value === 'function') {
    if (value.isExpression) return value.call(getVm())
    return (...args) => value.apply(getVm(), args)
  }
  if (Array.isArray(value)) return value.map((item) => resolve(item, getVm))
  if (value && typeof value === 'object') {
    const result = {}
    for (const key of Object.keys(value)) {
      result[key] = resolve(value[key], getVm)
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
 * Context of a page: `this.dataSourceMap`, `this.reloadDataSource()`,
 * `this.utils`, `this.constants` and `this.i18n()` through `mixin`; data
 * sources with `isInit` load when the page is mounted.
 */
export function createPageContext({ dataSource = [] } = {}) {
  let vm = null
  const getVm = () => vm
  const { dataSourceMap, reloadDataSource } = createDataSourceManager(
    { list: dataSource },
    {
      parse: (value) => resolve(value, getVm),
      setState: (state) => {
        if (vm) Object.assign(vm, state)
      },
      reactive: shallowReactive,
    },
  )
  const mixin = {
    data() {
      const data = {}
      for (const id of Object.keys(dataSourceMap)) {
        if (!(id in this)) data[id] = undefined
      }
      return data
    },
    computed: {
      dataSourceMap: () => dataSourceMap,
      utils: () => utils,
      constants: () => constants,
    },
    methods: { i18n, reloadDataSource },
    beforeCreate() {
      vm = this
    },
    mounted() {
      // Failures are recorded on the items and passed to their errorHandler
      reloadDataSource().catch(() => {})
    },
  }
  return { dataSourceMap, reloadDataSource, utils, constants, i18n, mixin }
}
