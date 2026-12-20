import { isJSExpression } from '@cdlab996/lowcode-protocol'
import _cloneDeep from 'lodash/cloneDeep'
import _get from 'lodash/get'
import _isArray from 'lodash/isArray'
import _isPlainObject from 'lodash/isPlainObject'
import _mergeWith from 'lodash/mergeWith'
import _set from 'lodash/set'
import { intl } from '../locale'
import type { DataSourceType } from '../types'
import { filterXDisplay } from './filter-x-display'

/**
 * The form of a data source, as JSON Schema. A data source type extends it
 * with its own `schema` (merged into this one). Supported per property:
 * `type`, `title`, `required`, `default`, `enum`, `readOnly`, `x-display`
 * (`hidden` / `none`), `x-component` (`Input`, `NumberPicker`, `Switch`,
 * `Select`, `JSFunction`, `Code`, `LowcodeExpression`, `ParamValue`),
 * `x-component-props`, and `x-expression` (the value can switch to a
 * JS expression).
 */
export function baseSchema() {
  return {
    type: 'object',
    properties: {
      type: { title: intl('FieldType'), type: 'string', readOnly: true },
      id: { type: 'string', title: intl('FieldId'), required: true },
      isInit: {
        title: intl('FieldIsInit'),
        type: 'boolean',
        default: true,
        'x-expression': true,
      },
      options: {
        type: 'object',
        title: intl('FieldOptions'),
        properties: {
          uri: {
            type: 'string',
            title: intl('FieldUri'),
            required: true,
            'x-expression': true,
          },
          params: {
            title: intl('FieldParams'),
            type: 'array',
            default: [],
            'x-expression': true,
          },
          method: {
            type: 'string',
            title: intl('FieldMethod'),
            required: true,
            enum: ['GET', 'POST', 'OPTIONS', 'PUT', 'PATCH', 'DELETE'],
            default: 'GET',
            'x-expression': true,
          },
          isCors: {
            type: 'boolean',
            title: intl('FieldIsCors'),
            required: true,
            default: true,
            'x-expression': true,
          },
          timeout: {
            type: 'number',
            title: intl('FieldTimeout'),
            default: 5000,
            'x-expression': true,
          },
          headers: {
            title: intl('FieldHeaders'),
            type: 'array',
            default: [],
            'x-expression': true,
          },
        },
      },
      lifecycles: {
        type: 'void',
        title: intl('FieldLifecycles'),
        'x-component': 'FormLazyObj',
        properties: {
          shouldFetch: {
            title: intl('FieldShouldFetch'),
            'x-component': 'JSFunction',
            default: {
              type: 'JSFunction',
              value: 'function() { return true; }',
            },
          },
          willFetch: {
            title: intl('FieldWillFetch'),
            'x-component': 'JSFunction',
            default: {
              type: 'JSFunction',
              value: 'function(options) { return options; }',
            },
          },
          dataHandler: {
            title: intl('FieldDataHandler'),
            'x-component': 'JSFunction',
            default: {
              type: 'JSFunction',
              value: 'function(res) { return res.data }',
            },
          },
          errorHandler: {
            title: intl('FieldErrorHandler'),
            'x-component': 'JSFunction',
            default: { type: 'JSFunction', value: 'function(err) {}' },
          },
        },
      },
    },
  }
}

/** Paths whose values are `{ name: value }` objects edited as rows. */
const ROW_PATHS = ['options.params', 'options.headers']

export type FieldKind =
  | 'input'
  | 'number'
  | 'switch'
  | 'select'
  | 'jsfunction'
  | 'code'
  | 'expression'
  | 'param-value'
  | 'params'

export interface FieldDesc {
  path: string[]
  title?: string
  kind: FieldKind
  required: boolean
  readOnly: boolean
  /** The value can switch to a JS expression. */
  expression: boolean
  default?: unknown
  options?: { label: string; value: unknown }[]
  props?: Record<string, unknown>
}

type SchemaNode = Record<string, any>

const COMPONENT_KINDS: Record<string, FieldKind> = {
  Input: 'input',
  NumberPicker: 'number',
  Switch: 'switch',
  Select: 'select',
  JSFunction: 'jsfunction',
  Code: 'code',
  LowcodeExpression: 'expression',
  ParamValue: 'param-value',
}

const TYPE_KINDS: Record<string, FieldKind> = {
  string: 'input',
  number: 'number',
  boolean: 'switch',
}

/** The base schema with the data source type's schema merged in. */
export function mergeSchema(dataSourceType: DataSourceType): SchemaNode {
  const schema = _mergeWith(
    {},
    baseSchema(),
    dataSourceType.schema,
    (objValue, srcValue) => (_isArray(objValue) ? srcValue : undefined),
  )
  filterXDisplay(schema)
  return schema
}

function fieldOf(path: string[], node: SchemaNode): FieldDesc | null {
  const joined = path.join('.')
  let kind: FieldKind | undefined = ROW_PATHS.includes(joined)
    ? 'params'
    : (COMPONENT_KINDS[node['x-component']] ??
      (node.enum ? 'select' : TYPE_KINDS[node.type]))
  if (!kind) return null
  if (node.enum && kind === 'input') kind = 'select'
  return {
    path,
    title: node.title,
    kind,
    required: node.required === true,
    readOnly: node.readOnly === true,
    expression: node['x-expression'] === true,
    default: node.default,
    options: node.enum?.map((item: unknown) =>
      _isPlainObject(item)
        ? (item as { label: string; value: unknown })
        : { label: String(item), value: item },
    ),
    props: node['x-component-props'],
  }
}

/**
 * The fields of a schema in order (objects flattened into their properties),
 * and the optional handler fields (the `FormLazyObj` group).
 */
export function deriveFields(schema: SchemaNode): {
  fields: FieldDesc[]
  lifecycles: FieldDesc[]
  lifecyclesTitle?: string
} {
  const fields: FieldDesc[] = []
  const lifecycles: FieldDesc[] = []
  let lifecyclesTitle: string | undefined
  const walk = (properties: SchemaNode = {}, prefix: string[]) => {
    for (const [key, node] of Object.entries(properties)) {
      if (!_isPlainObject(node)) continue
      if (node['x-component'] === 'FormLazyObj') {
        lifecyclesTitle = node.title
        for (const [name, child] of Object.entries<SchemaNode>(
          node.properties ?? {},
        )) {
          const field = fieldOf([...prefix, name], child)
          if (field) lifecycles.push(field)
        }
      } else if (node.type === 'void') {
        walk(node.properties, prefix)
      } else if (node.type === 'object' && node.properties) {
        walk(node.properties, [...prefix, key])
      } else {
        const field = fieldOf([...prefix, key], node)
        if (field) fields.push(field)
      }
    }
  }
  walk(schema.properties, [])
  return { fields, lifecycles, lifecyclesTitle }
}

function toRows(value: unknown) {
  if (!_isPlainObject(value) || isJSExpression(value)) return value
  return Object.entries(value as object).map(([name, v]) => ({
    name,
    value: v,
  }))
}

function fromRows(value: unknown) {
  if (!_isArray(value)) return value
  return value.reduce<Record<string, unknown>>((acc, row) => {
    if (row?.name) acc[row.name] = row.value
    return acc
  }, {})
}

/** The form values of a data source: defaults filled, rows for params. */
export function toFormValues(
  dataSource: object | undefined,
  dataSourceType: DataSourceType,
  schema: SchemaNode,
): Record<string, any> {
  const values: Record<string, any> = _cloneDeep(dataSource ?? {})
  for (const path of ROW_PATHS) {
    if (_get(values, path) !== undefined) {
      _set(values, path, toRows(_get(values, path)))
    }
  }
  for (const field of deriveFields(schema).fields) {
    if (_get(values, field.path) === undefined && field.default !== undefined) {
      _set(values, field.path, _cloneDeep(field.default))
    }
  }
  values.type = dataSourceType.type
  return values
}

/** The data source of submitted form values. */
export function fromFormValues(values: Record<string, any>) {
  const result = _cloneDeep(values)
  for (const path of ROW_PATHS) {
    if (_get(result, path) !== undefined) {
      _set(result, path, fromRows(_get(result, path)))
    }
  }
  for (const key of Object.keys(result)) {
    if (result[key] === undefined) delete result[key]
  }
  return result
}

/**
 * Switches a value between its control and a JS expression: an expression
 * becomes a value of the control, anything else an expression.
 */
export function switchValue(kind: FieldKind, value: unknown): unknown {
  if (!isJSExpression(value)) {
    const plain = kind === 'params' ? fromRows(value) : value
    return {
      type: 'JSExpression',
      value: _isPlainObject(plain)
        ? JSON.stringify(plain)
        : String(plain ?? ''),
    }
  }
  const source = value.value
  switch (kind) {
    case 'switch':
      return source === 'true'
    case 'number': {
      const num = Number(source)
      return Number.isNaN(num) ? 0 : num
    }
    case 'params':
      return []
    default:
      return source ?? ''
  }
}
