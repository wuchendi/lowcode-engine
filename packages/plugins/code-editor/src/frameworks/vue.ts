import type { IPublicTypeRootSchema } from '@cdlab996/lowcode-types'
import { isJSExpression, isJSFunction, isObject } from '@cdlab996/lowcode-utils'
import { insertFunction } from '../components/JsEditor/insert'
import { parseCode } from '../components/JsEditor/parse'
import type { VueVersion } from '../components/JsEditor/types'
import { loadVueTypes } from '../components/JsEditor/types'
import { defaultCode, defaultSetupCode, defaultStateCode } from '../config'
import { isString } from '../utils'
import type { Framework } from './types'
import { insertBlock } from './vue-block'

function getIndentStr(indent: number) {
  let indentStr = ''
  while (indent--) {
    indentStr += ' '
  }
  return indentStr
}

function guessValueType(val: unknown) {
  if (isString(val)) {
    return 'String'
  } else if (Array.isArray(val)) {
    return 'Array'
  } else if (isObject(val)) {
    return 'Object'
  }
  return 'null'
}

function guessStrValueType(val: string) {
  if (val === 'true' || val === 'false') {
    return 'Boolean'
  } else if (val.trim() && !isNaN(Number(val))) {
    return 'Number'
  } else if (val[0] === '/' && val[val.length - 1] === '/') {
    return 'RegExp'
  } else {
    try {
      return guessValueType(JSON.parse(val))
    } catch {
      return 'String'
    }
  }
}

/** A property name of an object literal. */
const keyCode = (name: string) =>
  /^[A-Za-z_$][\w$]*$/.test(name) ? name : JSON.stringify(name)

/** A value of the schema as code. */
function valueCode(value: unknown): string {
  if (isJSExpression(value) || isJSFunction(value)) return value.value
  if (Array.isArray(value)) return `[${value.map(valueCode).join(', ')}]`
  if (isObject(value)) {
    const entries = Object.entries(value).map(
      ([key, item]) => `${keyCode(key)}: ${valueCode(item)}`,
    )
    return entries.length ? `{ ${entries.join(', ')} }` : '{}'
  }
  return JSON.stringify(value) ?? 'undefined'
}

function parseSchemaToCode(
  schema: Record<string, unknown>,
  indent: number,
): string {
  const indentStr = [getIndentStr(indent)]
  const code: string[] = []
  for (const name in schema) {
    const schemaItem = schema[name]
    if (isJSExpression(schemaItem)) {
      code.push(`${indentStr[0]}${keyCode(name)}: ${schemaItem.value},`)
    } else if (isJSFunction(schemaItem)) {
      code.push(
        `${indentStr[0]}${schemaItem.value
          .replace(/^function\s*/, '')
          .replace(/\n\s*/g, `$&${indentStr[0]}`)},`,
      )
    } else {
      const type = isString(schemaItem)
        ? guessStrValueType(schemaItem)
        : guessValueType(schemaItem)
      code.push(
        `${indentStr[0]}${keyCode(name)}: ${
          type === 'String' || !isString(schemaItem)
            ? valueCode(schemaItem)
            : schemaItem
        },`,
      )
    }
  }
  return code.join('\n')
}

function parsePropsToCode(
  schema: Record<string, unknown>,
  indent: number,
): string {
  const indentStr = [getIndentStr(indent)]
  const code: string[] = []

  for (const name in schema) {
    // Attributes of the root element, reserved in Vue 2
    if (['style', 'class', 'className'].includes(name)) continue
    const schemaItem = schema[name]
    if (isJSExpression(schemaItem)) {
      code.push(`${indentStr[0]}${keyCode(name)}: {`)
      indentStr.unshift(indentStr[0] + '  ')
      code.push(`${indentStr[0]}type: ${guessValueType(schemaItem.value)},`)
      code.push(`${indentStr[0]}default: ${schemaItem.value},`)
      indentStr.shift()
      code.push(`${indentStr[0]}},`)
    } else if (isJSFunction(schemaItem)) {
      code.push(`${indentStr[0]}${keyCode(name)}: {`)
      indentStr.unshift(indentStr[0] + '  ')
      code.push(`${indentStr[0]}type: Function,`)
      code.push(
        `${indentStr[0]}default${schemaItem.value
          .replace(/^function[^(]*/, '')
          .replace(/\n\s*/g, `$&${indentStr[0]}`)},`,
      )
      indentStr.shift()
      code.push(`${indentStr[0]}},`)
    } else if (schemaItem != null && schemaItem !== '') {
      const type = isString(schemaItem)
        ? guessStrValueType(schemaItem)
        : guessValueType(schemaItem)
      code.push(`${indentStr[0]}${keyCode(name)}: {`)
      indentStr.unshift(indentStr[0] + '  ')
      code.push(`${indentStr[0]}type: ${type},`)
      const value =
        type === 'String' || !isString(schemaItem)
          ? valueCode(schemaItem)
          : schemaItem
      // Vue takes an object or an array from a function
      const isFactory = type === 'Object' || type === 'Array'
      code.push(
        `${indentStr[0]}default: ${isFactory ? `() => (${value})` : value},`,
      )
      indentStr.shift()
      code.push(`${indentStr[0]}},`)
    } else {
      code.push(`${indentStr[0]}${keyCode(name)}: {},`)
    }
  }
  return code.join('\n')
}

function initialCode(schema: IPublicTypeRootSchema) {
  // A page with Options API data keeps showing it; a new page starts with
  // the Composition API
  if (!schema.state && !schema.methods && !schema.lifeCycles) {
    return defaultSetupCode
  }
  return defaultCode
    .replace(
      /\s*props: {(\s*\/\*@{props:(\d+)}\*\/)\s*},/,
      (matched, placeholder, indent) => {
        const code = schema.props
          ? '\n' + parsePropsToCode(schema.props, Number(indent))
          : ''
        return code.trim() ? matched.replace(placeholder, code) : ''
      },
    )
    .replace(
      /\s*data: \(\) => \({(\s*\/\*@{data:(\d+)}\*\/)\s*}\),/,
      (matched, placeholder, indent) => {
        const code = schema.state
          ? '\n' + parseSchemaToCode(schema.state, Number(indent))
          : defaultStateCode
        return code.trim() ? matched.replace(placeholder, code) : ''
      },
    )
    .replace(
      /\s*methods: {(\s*\/\*@{methods:(\d+)}\*\/)\s*},/,
      (matched, placeholder, indent) => {
        const code = schema.methods
          ? '\n' + parseSchemaToCode(schema.methods, Number(indent))
          : ''
        return code.trim() ? matched.replace(placeholder, code) : ''
      },
    )
    .replace(/\s*\/\*@{lifeCycles:(\d+)}\*\//, (_, indent) => {
      const code = schema.lifeCycles
        ? '\n' + parseSchemaToCode(schema.lifeCycles, Number(indent))
        : ''
      return code.trim() ? code : ''
    })
    .trimStart()
}

export function vue(version: VueVersion): Framework {
  return {
    initialCode,
    transform(id, code, libraryMap) {
      const { setupBindings, ...result } = parseCode(id, code, libraryMap)
      const hasBindings =
        setupBindings.methods.length > 0 ||
        Object.keys(setupBindings.state).length > 0
      // Bindings of setup(), for the designer's binding dialogs
      return {
        ...result,
        meta: { setupBindings: hasBindings ? setupBindings : undefined },
      }
    },
    insertFunction,
    insertBlock,
    loadTypes: () => loadVueTypes(version),
    globals: { vue: 'Vue', 'vue-router': 'VueRouter' },
  }
}
