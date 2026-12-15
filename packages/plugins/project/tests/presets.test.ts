// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { ProjectApis } from '../src/options'
import type { BlocksOptions, PresetBlock } from '../src/utils/presets'
import { preparePreset, uniqueName } from '../src/utils/presets'

// The engine itself (its builds): what a history step is, is up to it
const engine = (path: string) =>
  import(
    new URL(`../../../engine/${path}/dist/index.mjs`, import.meta.url).href
  )
const [{ Designer }, { createServices }, { Project, Node, SettingField }] =
  await Promise.all(['designer', 'core', 'shell'].map(engine))

const page = (rest: object = {}) =>
  ({ componentName: 'Page', id: 'page', props: {}, ...rest }) as never
const expression = (value: string) => ({ type: 'JSExpression', value })

describe('uniqueName', () => {
  it('is the name, when nothing of the page starts with it', () => {
    expect(uniqueName('search', page())).toBe('search')
    const near = { state: { research: 1, search2: 1, Search: 1, _search: 1 } }
    expect(uniqueName('search', page(near))).toBe('search')
  })

  it.each([
    ['the source', { meta: { originCode: 'function searchInput() {}' } }],
    ['the state', { state: { search: 1 } }],
    ['the methods', { methods: { searchInput: {} } }],
    ['the life cycles', { lifeCycles: { a: expression('this.search') } }],
    ['a data source', { dataSource: { list: [{ id: 'searchList' }] } }],
    [
      'a node',
      {
        children: [
          {
            componentName: 'A',
            children: [
              { componentName: 'B', props: { v: expression('a + search$') } },
            ],
          },
        ],
      },
    ],
    [
      'a slot',
      {
        props: {
          s: {
            type: 'JSSlot',
            value: [{ componentName: 'B', condition: expression('search') }],
          },
        },
      },
    ],
    [
      'loop arguments',
      { children: [{ componentName: 'A', loopArgs: ['search', 'i'] }] },
    ],
    [
      'a ref',
      { children: [{ componentName: 'A', props: { ref: 'searchForm' } }] },
    ],
  ])('keeps apart from %s', (_name, root) => {
    expect(uniqueName('search', page(root))).toBe('search2')
  })

  it('is no name the page only shows', () => {
    const children = [
      { componentName: 'A', props: { text: 'search', search: 1 } },
    ]
    expect(uniqueName('search', page({ children }))).toBe('search')
  })

  it('counts up, over unsaved code too', () => {
    const state = { search: 1, search2Rows: 1, search33: 1 }
    expect(uniqueName('search', page({ state }))).toBe('search3')
    expect(uniqueName('search', page({ state }), 'let search3')).toBe('search4')
  })
})

const preset: PresetBlock = {
  id: 'search',
  title: { 'zh-CN': '查询', 'en-US': 'Search' },
  name: 'search',
  build: (name) => ({
    schema: {
      componentName: 'Div',
      id: 'fixed',
      props: { text: expression(`this.state.${name}.n`) as never },
      children: [{ componentName: 'Span', id: 'fixed2', props: {} }],
    },
    code: { state: '{ n: 1 }', functions: [`function ${name}Run() {}`] },
  }),
}

const blocks = (insertCode?: BlocksOptions['insertCode']): BlocksOptions => ({
  library: 'Lib',
  presets: [preset],
  insertCode:
    insertCode ??
    ((_engine, root, name) => ({
      ...root,
      state: { ...root.state, [name]: { n: 1 } },
      methods: {
        ...root.methods,
        [`${name}Run`]: { type: 'JSFunction', value: 'function () {}' },
      },
      meta: {
        ...root.meta,
        originCode: `${(root.meta?.originCode as string) ?? ''}+${name}`,
      },
    })),
})

const apis = {} as ProjectApis

describe('preparePreset', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  function open() {
    const services = createServices()
    const designer = new Designer({
      services,
      shellModelFactory: {
        createNode: (node: unknown) => Node.create(node),
        createSettingField: (prop: unknown) => SettingField.create(prop),
      },
    })
    const doc = new Project(designer.project).openDocument({
      componentName: 'Page',
      id: 'page',
      props: {},
      state: { count: 0 },
      meta: { originCode: 'page', title: 'kept' },
      lifeCycles: { old: { type: 'JSFunction', value: 'function () {}' } },
      children: [{ componentName: 'Div', id: 'first', props: {} }],
    })!
    const settle = () => vi.advanceTimersByTime(2000)
    settle()
    return { doc, settle, schema: () => doc.exportSchema('save') }
  }

  it('is one history step: nodes and code', () => {
    const { doc, settle, schema } = open()
    const before = schema()
    const insertion = preparePreset(blocks(), apis, doc, preset)!
    expect(schema()).toEqual(before)

    const node = doc.insertNode(doc.root, insertion.schema, null, true)
    insertion.writeCode()
    settle()
    const after = schema()
    expect(after.children).toHaveLength(2)
    expect(after.state).toEqual({ count: 0, search: { n: 1 } })
    expect(after.methods).toHaveProperty('searchRun')
    expect(after.meta).toEqual({ originCode: 'page+search', title: 'kept' })
    expect(node.id).toBe(insertion.schema.id)
    expect(doc.getNodeById('fixed2')).toBeNull()

    doc.history.back()
    expect(schema()).toEqual(before)
    expect(doc.history.getState() & 1).toBe(0)
    doc.history.forward()
    expect(schema()).toEqual(after)
    expect(doc.history.getState() & 2).toBe(0)
  })

  it('builds under a new name each time', () => {
    const { doc, settle, schema } = open()
    for (let i = 0; i < 2; i++) {
      const insertion = preparePreset(blocks(), apis, doc, preset)!
      doc.insertNode(doc.root, insertion.schema, null, true)
      insertion.writeCode()
      settle()
    }
    expect(Object.keys(schema().state)).toEqual(['count', 'search', 'search2'])
    expect(
      schema()
        .children.slice(1)
        .map((node: any) => node.props.text.value),
    ).toEqual(['this.state.search.n', 'this.state.search2.n'])
  })

  it('removes what the new code no longer has', () => {
    const { doc, schema } = open()
    const insertion = preparePreset(
      blocks((_engine, { lifeCycles: _, ...root }) => root as never),
      apis,
      doc,
      preset,
    )!
    insertion.writeCode()
    expect(schema()).not.toHaveProperty('lifeCycles')
  })

  it('throws before anything changes when the code cannot be extended', () => {
    const { doc, settle, schema } = open()
    const before = schema()
    expect(() =>
      preparePreset(
        blocks(() => {
          throw new Error('no page')
        }),
        apis,
        doc,
        preset,
      ),
    ).toThrow('no page')
    settle()
    expect(schema()).toEqual(before)
    expect(doc.history.getState() & 1).toBe(0)
  })
})
