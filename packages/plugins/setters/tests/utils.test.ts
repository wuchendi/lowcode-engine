// @vitest-environment jsdom
import type { IPublicTypeRootSchema } from '@cdlab996/lowcode-types'
import { describe, expect, it } from 'vitest'
import { currentRoot, formatJson, rootMethods, rootState } from '../src/utils'

const root = {
  componentName: 'Page',
  state: { count: 1 },
  methods: { submit: { type: 'JSFunction', value: 'function () {}' } },
  meta: { setupBindings: { state: { list: [] }, methods: ['load', 'submit'] } },
} as unknown as IPublicTypeRootSchema

describe('root bindings', () => {
  it('merges the state of the schema and of setup()', () => {
    expect(rootState(root)).toEqual({ count: 1, list: [] })
  })

  it('lists the methods of the schema and of setup() once', () => {
    expect(rootMethods(root)).toEqual(['submit', 'load'])
  })

  it('reads nothing from a missing root', () => {
    expect(rootState(undefined)).toEqual({})
    expect(rootMethods(undefined)).toEqual([])
  })
})

describe('currentRoot', () => {
  const first = { componentName: 'Page', fileName: '/' }
  const second = { componentName: 'Page', fileName: '/about' }
  const exportSchema = () => ({ componentsTree: [first, second] })

  it('is the document being edited, not the first of the project', () => {
    const project = {
      currentDocument: { exportSchema: () => second },
      exportSchema,
    }
    expect(currentRoot(project as never)).toBe(second)
  })

  it('falls back to the first root without a current document', () => {
    expect(currentRoot({ currentDocument: null, exportSchema } as never)).toBe(
      first,
    )
  })
})

describe('formatJson', () => {
  it('indents valid JSON text by two spaces', () => {
    expect(formatJson('{"a":1,"b":[1,2]}')).toBe(
      '{\n  "a": 1,\n  "b": [\n    1,\n    2\n  ]\n}',
    )
  })

  it('serializes a value that is not a string', () => {
    expect(formatJson({ a: [1] })).toBe('{\n  "a": [\n    1\n  ]\n}')
    expect(formatJson(undefined)).toBe('')
  })

  it('keeps text that is not valid JSON as it is', () => {
    expect(formatJson('{ a: 1 ')).toBe('{ a: 1 ')
    expect(formatJson('')).toBe('')
  })
})
