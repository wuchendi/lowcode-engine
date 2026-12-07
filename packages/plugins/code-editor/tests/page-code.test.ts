// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest'
import { getFramework } from '../src/frameworks'
import { insertBlockCode } from '../src/page-code'

// The editor's declarations: a virtual module of the build
vi.mock('../src/components/JsEditor/types', () => ({}))

const material = {
  getAssets: () => ({ packages: [{ package: 'lib', library: 'Lib' }] }),
} as never
const page = { componentName: 'Page', id: 'page', props: {} } as never

describe('insertBlockCode', () => {
  it('starts a page without source from the initial code', () => {
    const root = insertBlockCode(getFramework('react'), material, page, 'a', {
      state: '{ n: 1 }',
      functions: ['function aRun() {}'],
    })
    expect(root.state).toMatchObject({ a: { n: 1 } })
    expect(root.methods).toHaveProperty('aRun')
    expect(root.meta?.originCode).toContain('function aRun() {}')
    // the schema given is left as it was
    expect(page).toEqual({ componentName: 'Page', id: 'page', props: {} })
  })

  it('extends the saved source, with the libraries of the materials', () => {
    const root = insertBlockCode(
      getFramework('vue3'),
      material,
      {
        ...(page as object),
        meta: {
          title: 'kept',
          originCode:
            "import { x } from 'lib'\nexport default { setup() { return { x } } }",
        },
      } as never,
      'a',
      { state: '{}', functions: [] },
    )
    expect(root.meta).toMatchObject({
      title: 'kept',
      setupBindings: { state: { x: null, a: {} }, methods: [] },
    })
    expect((root.lifeCycles as any).initModule.value).toContain('$scope["Lib"]')
  })
})

describe('initial code of a Vue page saved without source', () => {
  const state = {
    list: [1, 'a', { deep: [true] }],
    form: { name: "it's", size: 2, 'data-x': '' },
    empty: {},
    sum: { type: 'JSExpression', value: '1 + 1' },
    nested: { sum: { type: 'JSExpression', value: '1 + 1' } },
    text: 'plain',
    blank: '',
    'a-b': 1,
  }
  const root = {
    ...(page as object),
    props: {
      className: 'home wide',
      style: { padding: '24px' },
      title: 'two words',
      size: { width: 1 },
      'data-tags': ['a', 'b'],
    },
    state,
  } as never

  it.each(['vue2', 'vue3'] as const)('%s: keeps its objects', (name) => {
    const next = insertBlockCode(getFramework(name), material, root, 'a', {
      state: '{}',
      functions: [],
    })
    expect(next.state).toEqual(state)
    const { value } = (next.lifeCycles as any).initProps
    const props = new Function(`return (${value})`)()
    // The attributes of the root element are no props
    expect(Object.keys(props)).toEqual(['title', 'size', 'data-tags'])
    expect(props.title).toEqual({ type: String, default: 'two words' })
    expect(props.size.type).toBe(Object)
    expect(props.size.default()).toEqual({ width: 1 })
    expect(props['data-tags'].type).toBe(Array)
    expect(props['data-tags'].default()).toEqual(['a', 'b'])
  })
})
