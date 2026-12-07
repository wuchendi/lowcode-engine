// @vitest-environment jsdom
/// <reference path="../../../packages/plugins/code-editor/src/shims.d.ts" />
import { describe, expect, it, vi } from 'vitest'
import react from '../src/assets/assets-react.json'
import vue2 from '../src/assets/assets-vue2.json'
import vue3 from '../src/assets/assets-vue3.json'
import { withBaseElements } from '../src/assets/base-elements'
import { PRESET_LIBRARIES, presetBlocks } from '../src/blocks/presets'

// The editor's declarations: a virtual module of the build
vi.mock(
  '../../../packages/plugins/code-editor/src/components/JsEditor/types',
  () => ({}),
)
const { getFramework } = await import(
  '../../../packages/plugins/code-editor/src/frameworks'
)

type Json = Record<string, any>
type Locale = 'zh-CN' | 'en-US'

const CJK = /[一-鿿]/
const IDS = ['searchForm', 'crudTable', 'detailPage', 'loginForm', 'resultPage']
const RUNTIMES = ['react', 'vue2', 'vue3'] as const
const ASSETS: Record<string, Json> = { react, vue2, vue3 }
const MATERIALS = { react: 'antd', vue2: 'element-ui', vue3: 'element-plus' }
const LOCALES: Locale[] = ['zh-CN', 'en-US']

const metas = import.meta.glob<Json>(
  '../../../packages/materials/{antd,element-ui,element-plus}/src/lowcode/*/meta.ts',
  { eager: true, import: 'default' },
)

/** The components of a runtime's library and the base elements. */
function componentsOf(runtime: (typeof RUNTIMES)[number]) {
  const dir = `/materials/${MATERIALS[runtime]}/`
  return new Set<string>([
    ...Object.entries(metas)
      .filter(([path]) => path.includes(dir))
      .map(([, meta]) => meta.componentName),
    ...(withBaseElements(ASSETS[runtime] as never).components as Json[]).map(
      (item) => item.componentName,
    ),
  ])
}

const cases = RUNTIMES.flatMap((runtime) =>
  IDS.flatMap((id) =>
    LOCALES.map((locale) => ({ runtime, id, locale, name: `${id}2` })),
  ),
)
const build = (
  runtime: (typeof RUNTIMES)[number],
  id: string,
  locale: Locale,
  name = id,
) =>
  presetBlocks(runtime, () => locale)
    .find((preset) => preset.id === id)!
    .build(name)

function walk(value: unknown, visit: (value: any, key: string) => void) {
  const inner = (value: unknown, key: string) => {
    visit(value, key)
    if (value && typeof value === 'object') {
      for (const [key, child] of Object.entries(value)) inner(child, key)
    }
  }
  inner(value, '')
}

const nodesOf = (schema: unknown) => {
  const nodes: Json[] = []
  walk(schema, (value) => {
    if (typeof value?.componentName === 'string') nodes.push(value)
  })
  return nodes
}

/** The sources of the expressions and functions of nodes. */
const codeOf = (schema: unknown) => {
  const code: string[] = []
  walk(schema, (value) => {
    if (value?.type === 'JSExpression' || value?.type === 'JSFunction') {
      code.push(value.value)
    }
  })
  return code
}

/** A page whose own code has been written by the user. */
const PAGE_CODE = {
  react: `import { useState } from 'react';

export default function Page(props) {
  const [state, setState] = useState({ rows: [], keyword: 'own' });

  function save() {
    setState({ keyword: state.keyword + '!' });
  }
}
`,
  vue: `import { defineComponent, ref } from 'vue';

export default defineComponent({
  setup() {
    const keyword = ref('own');
    function save() {
      keyword.value += '!';
    }
    return { keyword, save };
  },
});
`,
}

const pageCode = (runtime: string) =>
  PAGE_CODE[runtime === 'react' ? 'react' : 'vue']

/** The page with a block (twice with `names`), as the renderer gets it. */
function pageWith(
  runtime: (typeof RUNTIMES)[number],
  id: string,
  names: string[],
) {
  const framework = getFramework(runtime)
  const code = names.reduce(
    (code, name) =>
      framework.insertBlock(
        code,
        name,
        build(runtime, id, 'en-US', name).code!,
      ),
    pageCode(runtime),
  )
  return { code, ...framework.transform('page', code, framework.globals) }
}

/**
 * Runs the code of a page with blocks: `get` reads its state, `call` calls a
 * function, both as a node's expression would.
 */
function run(
  runtime: (typeof RUNTIMES)[number],
  id: string,
  names: string[],
): Json {
  const { state, methods, lifeCycles } = pageWith(runtime, id, names) as Json
  if (runtime === 'react') {
    const page: Json = {
      state: structuredClone(state),
      setState(patch: any) {
        page.state = {
          ...page.state,
          ...(typeof patch === 'function' ? patch(page.state) : patch),
        }
      },
    }
    for (const [name, { value }] of Object.entries<Json>(methods)) {
      page[name] = new Function(`return (${value})`)().bind(page)
    }
    return new Proxy(page, {
      get: (page, key) => page[key as string] ?? page.state[key as string],
    })
  }
  const exports = new Function(`return ${lifeCycles.initModule.value}`)()(
    {},
    {
      Vue: {
        reactive: (value: unknown) => value,
        ref: (value: unknown) => ({ value }),
        defineComponent: (value: unknown) => value,
      },
    },
  )
  return new Function(
    ...Object.keys(exports),
    `return (${lifeCycles.setup.value})`,
  )(...Object.values(exports))()
}

describe('preset blocks', () => {
  it.each(RUNTIMES)('%s: the five, titled in both languages', (runtime) => {
    const presets = presetBlocks(runtime, () => 'zh-CN')
    expect(presets.map((preset) => preset.id)).toEqual(IDS)
    for (const { title } of presets) {
      expect(title).toEqual({
        'zh-CN': expect.stringMatching(CJK),
        'en-US': expect.stringMatching(/^[A-Z][^一-鿿]*$/),
      })
    }
    expect(PRESET_LIBRARIES[runtime]).toBeTruthy()
    // No name starts with another: numbering keeps insertions apart
    const names = presets.map((preset) => preset.name)
    for (const name of names) {
      expect(names.filter((other) => other.startsWith(name))).toEqual([name])
    }
  })

  it.each(cases)('$runtime $id $locale builds', (item) => {
    const { runtime, id, locale, name } = item
    const { schema, code } = build(runtime, id, locale, name)
    const components = componentsOf(runtime)
    for (const node of nodesOf(schema)) {
      expect([...components]).toContain(node.componentName)
    }
    // Nothing that an export drops
    walk(schema, (value) => expect(value).not.toBeNull())
    walk(new Function(`return (${code!.state})`)(), (value) => {
      expect(value).not.toBeNull()
      expect(value).not.toBeUndefined()
    })
    if (locale === 'en-US') {
      expect(JSON.stringify([schema, code])).not.toMatch(CJK)
    }
  })

  it.each(cases)('$runtime $id $locale adds its code to a page', (item) => {
    const { runtime, id, locale, name } = item
    const { schema, code } = build(runtime, id, locale, name)
    const framework = getFramework(runtime)
    for (const page of [
      pageCode(runtime),
      framework.initialCode({ componentName: 'Page' } as never),
    ]) {
      const inserted = framework.insertBlock(page, name, code!)
      const result: Json = framework.transform(
        'page',
        inserted,
        framework.globals,
      )
      const own = framework.transform('page', page, framework.globals) as Json
      const [state, methods, ownState, ownMethods] =
        runtime === 'react'
          ? [
              Object.keys(result.state),
              Object.keys(result.methods),
              Object.keys(own.state),
              Object.keys(own.methods),
            ]
          : [
              Object.keys(result.meta.setupBindings.state),
              result.meta.setupBindings.methods,
              Object.keys(own.meta.setupBindings?.state ?? {}),
              own.meta.setupBindings?.methods ?? [],
            ]
      // One state entry, functions with the block's prefix
      expect(state).toEqual([...ownState, name])
      const added = methods.filter((key: string) => !ownMethods.includes(key))
      expect(added).toHaveLength(code!.functions.length)
      for (const key of added) expect(key).toMatch(new RegExp(`^${name}[A-Z]`))
      // The nodes use these only
      const known = new Set([...added, name, 'record', 'scope'])
      for (const source of codeOf(schema)) {
        new Function(`return (${source})`)
        for (const [, key, sub] of source.matchAll(
          /this\.(\w+)(?:\.(\w+))?/g,
        )) {
          expect([...known]).toContain(key === 'state' ? sub : key)
        }
      }
    }
  })

  it.each(RUNTIMES.flatMap((runtime) => IDS.map((id) => ({ runtime, id }))))(
    '$runtime $id has every text in both languages',
    ({ runtime, id }) => {
      const zh = build(runtime, id, 'zh-CN')
      const en = build(runtime, id, 'en-US')
      const shape = (value: unknown) =>
        JSON.stringify(value, (key, item) =>
          typeof item === 'string' && key !== 'componentName' && key !== 'type'
            ? ''
            : item,
        )
      expect(shape(en.schema)).toBe(shape(zh.schema))
      expect(JSON.stringify(zh)).toMatch(CJK)
      // Only Chinese texts in Chinese, but for expressions and addresses
      for (const node of nodesOf(zh.schema)) {
        for (const key of ['title', 'label', 'header', 'placeholder']) {
          const text = node.props?.[key]
          if (typeof text === 'string') expect(text).toMatch(CJK)
        }
        if (typeof node.children === 'string') {
          expect(node.children).toMatch(/[一-鿿]|^[\d\w.@ :-]+$/)
        }
      }
    },
  )

  it.each(RUNTIMES)('%s: no password in the mock data', (runtime) => {
    const { code } = build(runtime, 'loginForm', 'en-US')
    expect(new Function(`return (${code!.state})`)().password).toBe('')
  })
})

describe.each(RUNTIMES)('what the presets do: %s', (runtime) => {
  it('the search form shows what was searched for', () => {
    const page = run(runtime, 'searchForm', ['s'])
    page.sUpdate({ keyword: ' a ', status: 'Enabled' })
    page.sSearch()
    expect(page.s).toMatchObject({
      searched: true,
      query: { keyword: 'a', number: '', status: 'Enabled' },
    })
    page.sReset()
    expect(page.s).toMatchObject({ keyword: '', status: '', searched: false })
  })

  it('the CRUD table searches, pages, adds, edits and deletes', () => {
    const page = run(runtime, 'crudTable', ['t', 't2'])
    const names = () => page.tRows().map((row: Json) => row.name)
    expect(names()).toEqual(['Alice', 'Bruno', 'Chloe', 'David', 'Elena'])
    page.tUpdate({ page: 3 })
    expect(names()).toEqual(['Karen', 'Louis'])
    // The page that remains when the last one is empty
    page.tRemove(11)
    page.tRemove(12)
    expect(names()).toEqual(['Frank', 'Grace', 'Henry', 'Irene', 'James'])
    page.tUpdate({ keyword: 'ALI' })
    page.tSearch()
    expect(names()).toEqual(['Alice'])
    page.tReset()

    page.tAdd()
    page.tSave()
    expect(page.t).toMatchObject({ open: true, submitted: true })
    page.tUpdate({ form: { id: 0, name: 'New', email: 'x', role: 'Admin' } })
    expect(['name', 'email', 'role'].map(page.tInvalid)).toEqual([
      false,
      true,
      false,
    ])
    page.tSave()
    expect(page.t.open).toBe(true)
    page.tUpdate({ form: { ...page.t.form, email: 'x@example.com' } })
    page.tSave()
    expect(page.t.open).toBe(false)
    expect(names()[0]).toBe('New')
    expect(page.tFound()).toHaveLength(11)

    page.tEdit(page.tRows()[1])
    expect(page.t.form.name).toBe('Alice')
    page.tUpdate({ form: { ...page.t.form, name: 'Alicia' } })
    page.tSave()
    expect(names().slice(0, 2)).toEqual(['New', 'Alicia'])
    // The other table is its own
    expect(page.t2Found()).toHaveLength(12)
    expect(page.t2Rows()[0].name).toBe('Alice')
  })

  it('the login form validates, waits and succeeds', () => {
    vi.useFakeTimers()
    const page = run(runtime, 'loginForm', ['l'])
    page.lSubmit()
    expect(page.l).toMatchObject({ submitted: true, loading: false })
    page.lUpdate({ username: 'ada', password: 'x', remember: false })
    page.lSubmit()
    expect(page.l).toMatchObject({ loading: true, done: false })
    vi.runAllTimers()
    vi.useRealTimers()
    expect(page.l).toMatchObject({ loading: false, done: true, password: '' })
    page.lLogout()
    expect(page.l).toMatchObject({ done: false, username: '' })
  })
})
