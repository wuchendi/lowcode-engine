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

  it('extends the saved source', () => {
    const root = insertBlockCode(
      getFramework('vue3'),
      material,
      {
        ...(page as object),
        meta: {
          title: 'kept',
          originCode:
            "import { ref } from 'vue'\nexport default { setup() { const x = ref(1); return { x } } }",
        },
      } as never,
      'a',
      { state: '{}', functions: [] },
    )
    expect(root.meta).toMatchObject({ title: 'kept' })
    expect(root.state).toEqual({ x: 1, a: {} })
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
    state,
  } as never

  it.each(['vue2', 'vue3'] as const)('%s: keeps its objects', (name) => {
    const next = insertBlockCode(getFramework(name), material, root, 'a', {
      state: '{}',
      functions: [],
    })
    // A name that is no variable name cannot be a ref of setup()
    const { 'a-b': _dropped, ...kept } = state
    expect(next.state).toEqual({ ...kept, a: {} })
  })
})
