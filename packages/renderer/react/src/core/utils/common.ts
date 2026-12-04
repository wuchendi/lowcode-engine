/* eslint-disable no-console */
/* eslint-disable no-new-func */
import type { I18nMessages } from '@cdlab996/lowcode-protocol'
import {
  getI18nMessage,
  inSameDomain,
  isNodeSchemaLike,
  isString,
  parseI18n,
} from '@cdlab996/lowcode-protocol'
import type {
  IPublicTypeNodeSchema,
  IPublicTypeRootSchema,
} from '@cdlab996/lowcode-types'
import { isI18nData, isJSExpression } from '@cdlab996/lowcode-utils'
import IntlMessageFormat from 'intl-messageformat'
import { isEmpty } from 'lodash'
import pkg from '../../../package.json'
import logger from './logger'

;(window as any).sdkVersion = pkg.version

export {
  cloneDeep as clone,
  debounce,
  isEmpty,
  isEqualWith as deepEqual,
  pick,
  throttle,
} from 'lodash'

/**
 * check if schema passed in is a container type, including : Component Block Page
 * @param schema
 * @returns boolean
 */
export function isFileSchema(
  schema: IPublicTypeNodeSchema,
): schema is IPublicTypeRootSchema {
  return (
    isNodeSchemaLike(schema) &&
    ['Page', 'Block', 'Component'].includes(schema.componentName)
  )
}

/**
 * get value from an object
 * @returns string
 */
export function getValue(obj: any, path: string, defaultValue = {}) {
  // array is not valid type, return default value
  if (Array.isArray(obj)) {
    return defaultValue
  }

  if (isEmpty(obj) || typeof obj !== 'object') {
    return defaultValue
  }

  const res = path.split('.').reduce((pre, cur) => {
    return pre && pre[cur]
  }, obj)
  if (res === undefined) {
    return defaultValue
  }
  return res
}

/**
 * 用于处理国际化字符串
 * @param {*} key 语料标识
 * @param {*} values 字符串模版变量
 * @param {*} locale 国际化标识，例如 zh-CN、en-US
 * @param {*} messages 国际化语言包
 */
export function getI18n(
  key: string,
  values = {},
  locale = 'zh-CN',
  messages: I18nMessages = {},
) {
  const message = getI18nMessage(messages, locale, key)
  if (!message) {
    return ''
  }
  return new IntlMessageFormat(message, locale).format(values)
}

/**
 * 判断当前组件是否能够设置ref
 * @param {*} Comp 需要判断的组件
 */
export function canAcceptsRef(Comp: any) {
  const hasSymbol = typeof Symbol === 'function' && Symbol.for
  const REACT_FORWARD_REF_TYPE = hasSymbol
    ? Symbol.for('react.forward_ref')
    : 0xead0
  // eslint-disable-next-line max-len
  return (
    Comp?.$$typeof === REACT_FORWARD_REF_TYPE ||
    Comp?.prototype?.isReactComponent ||
    Comp?.prototype?.setState ||
    Comp._forwardRef
  )
}

/**
 * transform array to a object
 * @param arr array to be transformed
 * @param key key of array item, which`s value will be used as key in result map
 * @param overwrite overwrite existing item in result or not
 * @returns object result map
 */
export function transformArrayToMap(arr: any[], key: string, overwrite = true) {
  if (isEmpty(arr) || !Array.isArray(arr)) {
    return {}
  }
  const res: any = {}
  arr.forEach((item) => {
    const curKey = item[key]
    if (item[key] === undefined) {
      return
    }
    if (res[curKey] && !overwrite) {
      return
    }
    res[curKey] = item
  })
  return res
}

/**
 * transform string to a function
 * @param str function in string form
 * @returns funtion
 */
export function transformStringToFunction(str: string) {
  if (typeof str !== 'string') {
    return str
  }
  if (inSameDomain() && (window.parent as any).__newFunc) {
    return (window.parent as any).__newFunc(`"use strict"; return ${str}`)()
  } else {
    return new Function(`"use strict"; return ${str}`)()
  }
}

/**
 * 对象类型JSExpression，支持省略this
 * @param str expression in string form
 * @param self scope object
 * @returns funtion
 */

function parseExpression(options: {
  str: any
  self: any
  thisRequired?: boolean
  logScope?: string
}): any
function parseExpression(str: any, self: any, thisRequired?: boolean): any
function parseExpression(a: any, b?: any, c = false) {
  let str: any
  let self: any
  let thisRequired: boolean | undefined
  let logScope: string | undefined
  if (typeof a === 'object' && b === undefined) {
    str = a.str
    self = a.self
    thisRequired = a.thisRequired
    logScope = a.logScope
  } else {
    str = a
    self = b
    thisRequired = c
  }
  try {
    const contextArr = ['"use strict";', 'var __self = arguments[0];']
    contextArr.push('return ')
    let tarStr: string

    tarStr = (str.value || '').trim()

    // NOTE: use __self replace 'this' in the original function str
    // may be wrong in extreme case which contains '__self' already
    tarStr = tarStr.replace(/this(\W|$)/g, (_a: any, b: any) => `__self${b}`)
    tarStr = contextArr.join('\n') + tarStr

    // 默认调用顶层窗口的parseObj, 保障new Function的window对象是顶层的window对象
    if (inSameDomain() && (window.parent as any).__newFunc) {
      return (window.parent as any).__newFunc(tarStr)(self)
    }
    const code = `with(${thisRequired ? '{}' : '$scope || {}'}) { ${tarStr} }`
    return new Function('$scope', code)(self)
  } catch (err) {
    logger.error(
      `${logScope || ''} parseExpression.error`,
      err,
      str,
      self?.__self ?? self,
    )
    return undefined
  }
}

export { parseExpression }

export function parseThisRequiredExpression(str: any, self: any) {
  return parseExpression(str, self, true)
}

/**
 * capitalize first letter
 * @param word string to be proccessed
 * @returns string capitalized string
 */
export function capitalizeFirstLetter(word: string) {
  if (!word || !isString(word) || word.length === 0) {
    return word
  }
  return word[0].toUpperCase() + word.slice(1)
}

/**
 * check if obj is type of variable structure
 * @param obj object to be checked
 * @returns boolean
 */
export function isVariable(obj: any) {
  if (!obj || Array.isArray(obj)) {
    return false
  }
  return typeof obj === 'object' && obj?.type === 'variable'
}

/**
 * for each key in targetObj, run fn with the value of the value, and the context paased in.
 * @param targetObj object that keys will be for each
 * @param fn function that process each item
 * @param context
 */
export function forEach(targetObj: any, fn: any, context?: any) {
  if (
    !targetObj ||
    Array.isArray(targetObj) ||
    isString(targetObj) ||
    typeof targetObj !== 'object'
  ) {
    return
  }

  Object.keys(targetObj).forEach((key) => fn.call(context, targetObj[key], key))
}

interface IParseOptions {
  thisRequiredInJSE?: boolean
  logScope?: string
}

export function parseData(
  schema: unknown,
  self: any,
  options: IParseOptions = {},
): any {
  if (isJSExpression(schema)) {
    return parseExpression({
      str: schema,
      self,
      thisRequired: options.thisRequiredInJSE,
      logScope: options.logScope,
    })
  } else if (isI18nData(schema)) {
    return parseI18n(schema, self)
  } else if (typeof schema === 'string') {
    return schema.trim()
  } else if (Array.isArray(schema)) {
    return schema.map((item) => parseData(item, self, options))
  } else if (typeof schema === 'function') {
    return schema.bind(self)
  } else if (typeof schema === 'object') {
    // 对于undefined及null直接返回
    if (!schema) {
      return schema
    }
    const res: any = {}
    forEach(schema, (val: any, key: string) => {
      if (key.startsWith('__')) {
        return
      }
      res[key] = parseData(val, self, options)
    })
    return res
  }
  return schema
}
