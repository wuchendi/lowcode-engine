// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest'
import type { BlockCode, FrameworkName } from '../src/frameworks'
import { getFramework } from '../src/frameworks'

// The editor's declarations: a virtual module of the build
vi.mock('../src/components/JsEditor/types', () => ({}))

const react = getFramework('react')
const vue = getFramework('vue3')

const reactBlock = (name: string): BlockCode => ({
  state: `{\n  keyword: '',\n  rows: [],\n}`,
  functions: [
    `function ${name}Input(keyword) {\n  setState({ ${name}: { ...state.${name}, keyword } });\n}`,
    `async function ${name}Submit() {\n  ${name}Input('');\n}`,
  ],
})

const vueBlock = (name: string): BlockCode => ({
  state: `{\n  keyword: '',\n}`,
  functions: [
    `function ${name}Input(keyword) {\n  ${name}.keyword = keyword;\n}`,
    `async function ${name}Submit() {\n  ${name}Input('');\n}`,
  ],
})

/** `after` is `before` with text added: removing it gives `before` back. */
function expectOnlyAdditions(before: string, after: string) {
  let at = 0
  for (const char of after) if (char === before[at]) at++
  expect(at).toBe(before.length)
}

const readReact = (code: string) => react.transform('page', code, {})
const readVue = (code: string) => vue.transform('page', code, vue.globals)
const bindings = (code: string) => readVue(code).meta?.setupBindings as any

/** Runs the setup() of a transformed Vue page, `reactive` as is. */
function runSetup(code: string, cache: Record<string, unknown> = {}) {
  const { lifeCycles } = readVue(code) as any
  const scope = {
    Vue: {
      reactive: (value: unknown) => value,
      ref: (value: unknown) => ({ value }),
      defineComponent: (value: unknown) => value,
    },
  }
  const exports = lifeCycles.initModule
    ? new Function(`return ${lifeCycles.initModule.value}`)()(cache, scope)
    : {}
  const setup = new Function(
    ...Object.keys(exports),
    `return (${lifeCycles.setup.value})`,
  )(...Object.values(exports))
  return setup()
}

describe('insertBlock: React', () => {
  it('extends the state object and appends the functions', () => {
    const code = `import { useState } from 'react';

// The page
export default function Page(props) {
  const [state, setState] = useState({
    count: 0, // a counter
  });

  function increase() {
    setState({ count: state.count + 1 });
  }
}
`
    const after = react.insertBlock(code, 'search', reactBlock('search'))
    expect(after).toBe(`import { useState } from 'react';

// The page
export default function Page(props) {
  const [state, setState] = useState({
    count: 0,
    search: {
      keyword: '',
      rows: [],
    }, // a counter
  });

  function increase() {
    setState({ count: state.count + 1 });
  }

  function searchInput(keyword) {
    setState({ search: { ...state.search, keyword } });
  }

  async function searchSubmit() {
    searchInput('');
  }
}
`)
    const { state, methods } = readReact(after)
    expect(state).toEqual({ count: 0, search: { keyword: '', rows: [] } })
    expect(Object.keys(methods)).toEqual([
      'increase',
      'searchInput',
      'searchSubmit',
    ])
    expect((methods.searchInput as any).value).toContain(
      'this.setState({ search: { ...this.state.search, keyword } })',
    )
  })

  it.each([
    ['a new page', react.initialCode({ componentName: 'Page' } as never)],
    ['an empty page', 'export default function Page() {}\n'],
    [
      'useState()',
      'export default function Page() {\n  const [state, setState] = useState()\n}',
    ],
    [
      'an empty state',
      'export default function Page() {\n  const [state, setState] = useState({})\n}',
    ],
    [
      'one line',
      'export default function Page() { const [state, setState] = useState({ a: 1 }) }',
    ],
    [
      'no setter',
      'export default function Page() {\n  const [state] = useState({ a: 1 })\n}',
    ],
    [
      'no names',
      'export default function Page() {\n  const [] = useState({ a: 1 })\n}',
    ],
    [
      'a last comment',
      'export default function Page() {\n  function a() {}\n  // end\n}',
    ],
    ['tabs', 'export default function Page() {\n\tfunction a() {}\n}'],
  ])('inserts into %s, twice', (_name, code) => {
    const once = react.insertBlock(code, 'search', reactBlock('search'))
    const twice = react.insertBlock(once, 'search2', reactBlock('search2'))
    expectOnlyAdditions(once, twice)
    const { state, methods } = readReact(twice)
    expect(state).toMatchObject({
      search: { keyword: '', rows: [] },
      search2: { keyword: '', rows: [] },
    })
    expect(Object.keys(methods)).toEqual(
      expect.arrayContaining(['searchInput', 'search2Input']),
    )
    expect((methods.search2Submit as any).value).toContain(
      "this.search2Input('')",
    )
    expect((methods.search2Input as any).value).toContain(
      'this.setState({ search2: { ...this.state.search2, keyword } })',
    )
  })

  it('imports useState when it adds one', () => {
    const add = (code: string) =>
      react.insertBlock(code, 'search', reactBlock('search'))
    const page = 'export default function Page() {\n}\n'
    expect(add(page)).toMatch(/^import \{ useState \} from 'react';\n/)
    expect(add(`import { useEffect } from 'react'\n${page}`)).toMatch(
      /^import \{ useEffect, useState \} from 'react'\n/,
    )
    expect(
      add(`import { useState } from 'react'\n${page}`).match(/import/g),
    ).toHaveLength(1)
  })

  it("uses the page's names of state and setState", () => {
    const code = `export default function Page() {
  const [values, update] = useState({ a: 1 });
}
`
    const after = react.insertBlock(code, 'search', {
      state: '{ n: 1 }',
      functions: [
        `function searchRun(update) {
  const values = [1];
  const rest = { state, setState, values };
  setState((state) => ({ search: state.search }));
  values.map((state) => state.state + update);
  return rest;
}`,
      ],
    })
    const { methods } = readReact(after)
    const run = new Function(`return (${(methods.searchRun as any).value})`)()
    const calls: any[] = []
    const self = {
      state: { search: { n: 1 } },
      setState: (fn: any) => calls.push(fn({ search: 'previous' })),
    }
    const rest = run.call(self, 2)
    expect(rest.state).toBe(self.state)
    expect(rest.setState).toBe(self.setState)
    expect(rest.values).toEqual([1])
    expect(calls).toEqual([{ search: 'previous' }])
  })

  it('names its state apart from a page function called state', () => {
    const code = `export default function Page(setState) {
  function state() {
    return 1;
  }
}
`
    const after = react.insertBlock(code, 'search', reactBlock('search'))
    expectOnlyAdditions(code, after)
    const { methods } = readReact(after)
    expect((methods.searchInput as any).value).toContain(
      'this.setState({ search: { ...this.state.search, keyword } })',
    )
    expect(methods).toHaveProperty('state')
  })

  it('keeps multi-line templates of the block as they are', () => {
    const after = react.insertBlock(
      'export default function Page() {\n}\n',
      'a',
      {
        state: '{}',
        functions: ['function aText() {\n  return `x\ny`;\n}'],
      },
    )
    expect(after).toContain('    return `x\ny`;\n  }')
  })

  it.each([
    ['a syntax error', 'export default function Page() {', /\(\d+:\d+\)/],
    ['no page', 'const a = 1', /export default function Page/],
    [
      'a state that is no object',
      'export default function Page() {\n  const [a, b] = useState(1)\n}',
      /useState.*line 2/,
    ],
  ])('refuses %s', (_name, code, message) => {
    expect(() =>
      react.insertBlock(code, 'search', reactBlock('search')),
    ).toThrow(message)
  })
})

describe('insertBlock: Vue', () => {
  const setupPage = `import { defineComponent, ref } from 'vue';

export default defineComponent({
  setup() {
    const count = ref(0);

    // What the page reads
    return { count };
  },
});
`

  it('extends setup() and what it returns', () => {
    const after = vue.insertBlock(setupPage, 'search', vueBlock('search'))
    expect(after).toBe(`import { defineComponent, ref, reactive } from 'vue';

export default defineComponent({
  setup() {
    const count = ref(0);

    const search = reactive({
      keyword: '',
    });

    function searchInput(keyword) {
      search.keyword = keyword;
    }

    async function searchSubmit() {
      searchInput('');
    }

    // What the page reads
    return { count, search, searchInput, searchSubmit };
  },
});
`)
    expect(bindings(after)).toEqual({
      state: { count: 0, search: { keyword: '' } },
      methods: ['searchInput', 'searchSubmit'],
    })
  })

  it.each([
    ['a new page', vue.initialCode({ componentName: 'Page' } as never)],
    ['a page with setup()', setupPage],
    ['an options object', 'export default {}'],
    ['one line', "export default { name: 'page', setup() { return {} } }"],
    [
      'a multi-line return',
      'export default {\n  setup() {\n    const a = 1 // one\n    return {\n      a, // one\n    }\n  },\n}',
    ],
    [
      'an arrow function',
      'export default {\n  setup: () => {\n    return { }\n  }\n}',
    ],
    [
      'a spread return',
      'export default {\n  setup() {\n    const a = {}\n    return { ...a }\n  }\n}',
    ],
    [
      'a missing semicolon',
      'export default {\n  setup() {\n    const a = 1\n    return { a }\n  }\n}',
    ],
    [
      'a default import',
      "import Vue from 'vue'\nexport default { setup() { return {} } }",
    ],
    [
      'a namespace import',
      "import * as V from 'vue'\nexport default { setup() { return {} } }",
    ],
    [
      'an alias',
      "import { reactive as box, defineComponent } from 'vue'\nexport default defineComponent({ setup() { return {} } })",
    ],
    [
      'another reactive',
      'const reactive = 1\nexport default { setup() { return { reactive } } }',
    ],
  ])('inserts into %s, twice', (_name, code) => {
    const once = vue.insertBlock(code, 'search', vueBlock('search'))
    const twice = vue.insertBlock(once, 'search2', vueBlock('search2'))
    expectOnlyAdditions(code, once)
    expectOnlyAdditions(once, twice)
    const result = runSetup(twice)
    expect(result).toMatchObject({
      search: { keyword: '' },
      search2: { keyword: '' },
    })
    result.search2Input('x')
    expect(result.search2.keyword).toBe('x')
    expect(result.search.keyword).toBe('')
    expect(result.searchSubmit).toBeTypeOf('function')
  })

  it('imports reactive under its own name once', () => {
    const once = vue.insertBlock(
      "import { reactive as box } from 'vue'\nexport default { setup() { return {} } }",
      'search',
      vueBlock('search'),
    )
    expect(once).toContain('const search = box({')
    expect(once.match(/reactive/g)).toHaveLength(1)
  })

  it('adds setup() to an Options API page, its data and methods stay', () => {
    const code = `import { defineComponent } from 'vue';

export default defineComponent({
  // The data
  data: () => ({
    text: 'a',
  }),
  methods: {
    save() {},
  }, // last
})
`
    const after = vue.insertBlock(code, 'search', vueBlock('search'))
    expectOnlyAdditions(code, after)
    const { state, methods, lifeCycles } = readVue(after)
    expect(state).toEqual({ text: 'a' })
    expect(Object.keys(methods)).toEqual(['save'])
    expect(lifeCycles).toHaveProperty('setup')
    expect(Object.keys(runSetup(after))).toEqual([
      'search',
      'searchInput',
      'searchSubmit',
    ])
  })

  it('gives the canvas the new imports of a page it has run', () => {
    const cache = {}
    runSetup(setupPage, cache)
    const after = vue.insertBlock(setupPage, 'search', vueBlock('search'))
    expect(runSetup(after, cache).search).toEqual({ keyword: '' })
  })

  it.each([
    ['a syntax error', 'export default {', /\(\d+:\d+\)/],
    ['no component', 'const a = 1', /export default defineComponent/],
    [
      'a component function',
      'export default defineComponent(() => {})',
      /export default defineComponent/,
    ],
    [
      'a render function',
      'export default {\n  setup() {\n    return () => null\n  }\n}',
      /setup\(\).*return.*line/,
    ],
    ['no return', 'export default { setup() {} }', /setup\(\).*return/],
    [
      'another return',
      'export default { setup(p) { if (p.a) { return {} }\n return { p } } }',
      /setup\(\).*return/,
    ],
    [
      'a setup defined elsewhere',
      'function setup() {}\nexport default { setup }',
      /setup\(\)/,
    ],
    ['spread options', 'const a = {}\nexport default { ...a }', /spread/i],
  ])('refuses %s', (_name, code, message) => {
    expect(() => vue.insertBlock(code, 'search', vueBlock('search'))).toThrow(
      message,
    )
  })

  it.each(['vue2', 'vue3'] as FrameworkName[])('is there for %s', (name) => {
    expect(
      getFramework(name).insertBlock(setupPage, 'a', vueBlock('a')),
    ).toContain('const a = reactive({')
  })
})
