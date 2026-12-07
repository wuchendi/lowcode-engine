// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest'
import {
  deriveFields,
  fromFormValues,
  mergeSchema,
  switchValue,
  toFormValues,
} from '../src/utils/form-schema'

vi.mock('@cdlab996/lowcode-engine', () => import('./engine-mock'))

const fetchType = { type: 'fetch', schema: undefined as never }
const mtopType = {
  type: 'mtop',
  schema: {
    type: 'object',
    properties: {
      options: {
        type: 'object',
        properties: {
          uri: { title: 'api' },
          v: { title: 'v', type: 'string' },
          dataType: {
            title: 'dataType',
            type: 'string',
            enum: ['jsonp', 'json'],
          },
          timeout: { 'x-display': 'hidden' },
        },
      },
    },
  },
}

describe('deriveFields', () => {
  it('lists the base fields of a data source with their controls', () => {
    const { fields, lifecycles } = deriveFields(mergeSchema(fetchType))
    expect(
      fields.map((f) => [f.path.join('.'), f.kind, f.required, f.expression]),
    ).toEqual([
      ['type', 'input', false, false],
      ['id', 'input', true, false],
      ['isInit', 'switch', false, true],
      ['options.uri', 'input', true, true],
      ['options.params', 'params', false, true],
      ['options.method', 'select', true, true],
      ['options.isCors', 'switch', true, true],
      ['options.timeout', 'number', false, true],
      ['options.headers', 'params', false, true],
    ])
    expect(fields[0].readOnly).toBe(true)
    expect(fields[5].options?.[0]).toEqual({ label: 'GET', value: 'GET' })
    expect(lifecycles.map((f) => [f.path.join('.'), f.kind])).toEqual([
      ['shouldFetch', 'jsfunction'],
      ['willFetch', 'jsfunction'],
      ['dataHandler', 'jsfunction'],
      ['errorHandler', 'jsfunction'],
    ])
  })

  it('merges the fields of the data source type and drops hidden ones', () => {
    const { fields } = deriveFields(mergeSchema(mtopType))
    const byPath = Object.fromEntries(fields.map((f) => [f.path.join('.'), f]))
    expect(byPath['options.uri'].title).toBe('api')
    expect(byPath['options.v'].kind).toBe('input')
    expect(byPath['options.dataType'].kind).toBe('select')
    expect(byPath['options.dataType'].options).toEqual([
      { label: 'jsonp', value: 'jsonp' },
      { label: 'json', value: 'json' },
    ])
    expect(byPath['options.timeout']).toBeUndefined()
  })
})

describe('form values', () => {
  it('fills defaults and turns params and headers into rows', () => {
    const values = toFormValues(
      {
        id: 'info',
        type: 'fetch',
        options: {
          uri: '/info',
          params: { a: '1', b: { type: 'JSExpression', value: 'this.x' } },
          headers: { type: 'JSExpression', value: 'this.headers' },
        },
      },
      fetchType,
      mergeSchema(fetchType),
    )
    expect(values).toMatchObject({
      type: 'fetch',
      id: 'info',
      isInit: true,
      options: {
        uri: '/info',
        method: 'GET',
        isCors: true,
        timeout: 5000,
        params: [
          { name: 'a', value: '1' },
          { name: 'b', value: { type: 'JSExpression', value: 'this.x' } },
        ],
        headers: { type: 'JSExpression', value: 'this.headers' },
      },
    })
    expect(values.shouldFetch).toBeUndefined()
  })

  it('turns rows back into objects and drops removed handlers', () => {
    expect(
      fromFormValues({
        id: 'info',
        dataHandler: undefined,
        options: {
          params: [
            { name: 'a', value: '1' },
            { name: '', value: 'ignored' },
          ],
          headers: [],
        },
      }),
    ).toEqual({ id: 'info', options: { params: { a: '1' }, headers: {} } })
  })
})

describe('switchValue', () => {
  it('turns a value into an expression and back by control', () => {
    expect(switchValue('switch', true)).toEqual({
      type: 'JSExpression',
      value: 'true',
    })
    expect(switchValue('switch', { type: 'JSExpression', value: 'true' })).toBe(
      true,
    )
    expect(switchValue('number', { type: 'JSExpression', value: 'x' })).toBe(0)
    expect(switchValue('number', { type: 'JSExpression', value: '12' })).toBe(
      12,
    )
    expect(
      switchValue('params', { type: 'JSExpression', value: '[]' }),
    ).toEqual([])
    expect(switchValue('input', { type: 'JSExpression', value: 'a' })).toBe('a')
  })
})
