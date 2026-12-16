import type {
  IPublicModelSettingField,
  SetterValueType,
} from '@cdlab996/lowcode-types'
import {
  isI18nData,
  isJSExpression,
  isJSFunction,
  isJSSlot,
  isPlainObject,
} from '@cdlab996/lowcode-utils'

/** The kind of a schema value; undefined when there is none. */
export function kindOf(value: unknown): SetterValueType | undefined {
  if (value == null) return undefined
  if (isJSExpression(value)) return 'JSExpression'
  if (isJSFunction(value)) return 'JSFunction'
  if (isJSSlot(value)) return 'JSSlot'
  if (isI18nData(value)) return 'i18n'
  if (Array.isArray(value)) return 'array'
  if (isPlainObject(value)) return 'object'
  const type = typeof value
  return type === 'string' || type === 'number' || type === 'boolean'
    ? type
    : undefined
}

const LITERALS: unknown[] = ['string', 'number', 'boolean']

/** Whether a setter edits nothing but texts, numbers or booleans. */
export const isLiteral = (types?: unknown[]) =>
  !!types?.length && types.every((type) => LITERALS.includes(type))

/** What the settings pane shows for a field: the default without a value. */
export function shownValue(field: IPublicModelSettingField) {
  const value = field.getValue()
  return value === undefined ? field.getDefaultValue() : value
}

/** Whether ArraySetter can edit the value. */
export const isList = (value: unknown) =>
  value == null || kindOf(value) === 'array'

/** Whether ObjectSetter can edit the value. */
export const isRecord = (value: unknown) =>
  value == null || kindOf(value) === 'object'

/**
 * What a cleared field holds: nothing, which removes its prop; `empty` in a
 * list, where an item keeps its place.
 */
export function cleared<T>(
  field: Pick<IPublicModelSettingField, 'name'>,
  empty: T,
): T | undefined {
  return /(^|\.)\d+$/.test(String(field.name)) ? empty : undefined
}

/** What a cleared field holds where a default must not come back. */
export const emptied = (field: IPublicModelSettingField) =>
  field.getDefaultValue() == null ? cleared(field, '') : ''

/** A deep copy of plain data; anything else is kept as it is. */
export function clone<T>(value: T): T {
  if (Array.isArray(value)) return value.map(clone) as T
  if (isPlainObject(value)) {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, clone(item)]),
    ) as T
  }
  return value
}
