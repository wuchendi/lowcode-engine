// @vitest-environment jsdom
import { describe, expect, it, vi } from 'vitest'
import type { BlockCode } from '../src/frameworks'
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

    // What templates read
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

    // What templates read
    return { count, search, searchInput, searchSubmit };
  },
});
`)
    const { state, methods } = readVue(after)
    expect(state).toEqual({ count: 0, search: { keyword: '' } })
    expect(methods.searchInput).toEqual({
      type: 'JSFunction',
      value:
        'function searchInput(keyword) {\n      this.state.search.keyword = keyword;\n    }',
    })
  })

  it.each([
    ['a new page', vue.initialCode({ componentName: 'Page' } as never)],
    ['a page with setup()', setupPage],
    ['one line', "export default { name: 'page', setup() { return {} } }"],
    [
      'an arrow function',
      'export default {\n  setup: () => {\n    return { }\n  }\n}',
    ],
    [
      'no return',
      "import { ref } from 'vue'\nexport default {\n  setup() {\n    const a = ref(1)\n  }\n}",
    ],
    [
      'an alias',
      "import { reactive as box, defineComponent } from 'vue'\nexport default defineComponent({ setup() { return {} } })",
    ],
  ])('inserts into %s, twice', (_name, code) => {
    const once = vue.insertBlock(code, 'search', vueBlock('search'))
    const twice = vue.insertBlock(once, 'search2', vueBlock('search2'))
    expectOnlyAdditions(code, once)
    expectOnlyAdditions(once, twice)
    const { state, methods } = readVue(twice)
    expect(state).toMatchObject({
      search: { keyword: '' },
      search2: { keyword: '' },
    })
    expect(Object.keys(methods)).toEqual(
      expect.arrayContaining(['searchInput', 'search2Submit']),
    )
  })

  it('refuses a name of setup()', () => {
    expect(() =>
      vue.insertBlock(setupPage, 'count', vueBlock('count')),
    ).toThrow(/already a name/)
  })

  it('refuses a page without setup()', () => {
    expect(() =>
      vue.insertBlock(
        'export default { data: () => ({}) }',
        'search',
        vueBlock('search'),
      ),
    ).toThrow(/setup\(\)/)
  })
})
