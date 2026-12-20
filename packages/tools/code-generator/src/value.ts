import type { JSSlot } from '@cdlab996/lowcode-protocol'
import {
  isI18nData,
  isJSExpression,
  isJSFunction,
  isJSSlot,
  isPlainObject,
} from '@cdlab996/lowcode-protocol'

const IDENTIFIER = /^[A-Za-z_$][\w$]*$/

export interface CodeOptions {
  /** Code of a schema expression. */
  expression?: (code: string) => string
  /** Code of a schema function. */
  fn?: (code: string) => string
  /** Code of a slot in a value (a render function); default `undefined`. */
  slot?: (slot: JSSlot) => string
}

/** A schema value as JavaScript code. */
export function toCode(value: unknown, options: CodeOptions = {}): string {
  const { expression = (code) => code, fn = (code) => code } = options
  if (isJSExpression(value)) return expression(value.value)
  if (isJSFunction(value)) return fn(value.value)
  if (isJSSlot(value)) return options.slot?.(value) ?? 'undefined'
  if (isI18nData(value)) {
    const params = value.params ? `, ${toCode(value.params, options)}` : ''
    const key = (value.key ?? '').replace(/\\/g, '\\\\').replace(/'/g, "\\'")
    return `i18n('${key}'${params})`
  }
  if (Array.isArray(value)) {
    return `[${value.map((item) => toCode(item, options)).join(', ')}]`
  }
  if (isPlainObject(value)) {
    const entries = Object.entries(value).map(
      ([key, item]) =>
        `${IDENTIFIER.test(key) ? key : JSON.stringify(key)}: ${toCode(item, options)}`,
    )
    return entries.length ? `{ ${entries.join(', ')} }` : '{}'
  }
  return value === undefined ? 'undefined' : JSON.stringify(value)
}

/** `home-page` -> `HomePage`. */
export function pascalCase(name: string) {
  return name
    .replace(/[^\w$]+(.)?/g, (_, char: string | undefined) =>
      char ? char.toUpperCase() : '',
    )
    .replace(/^./, (char) => char.toUpperCase())
}
