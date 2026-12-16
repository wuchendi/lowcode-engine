// @vitest-environment jsdom

import * as React from 'react'
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { transformWithOxc } from 'vite'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { MaterialPackage } from '../src'
import { generateProject, reactInitialCode } from '../src'

;(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true

const packages: MaterialPackage[] = [
  {
    package: '@cdlab996/lowcode-materials-antd',
    codegen: {
      exports: {
        Button: { package: 'antd', exportName: 'Button' },
        Card: { package: 'antd', exportName: 'Card' },
        List: { package: 'antd', exportName: 'List' },
        Tag: { package: 'antd', exportName: 'Tag' },
        Select: { package: 'antd', exportName: 'Select' },
      },
      styles: [],
      dependencies: { antd: '6.7.2' },
    },
  },
]

const fn = (value: string) => ({ type: 'JSFunction', value })
const expr = (value: string) => ({ type: 'JSExpression', value })

const home = {
  componentName: 'Page',
  fileName: 'home',
  props: { className: 'home' },
  css: '.home { color: red; }',
  state: {
    count: 1,
    visible: true,
    list: [{ name: 'a' }, { name: 'b' }],
  },
  methods: {
    onClick: fn(
      'function onClick() {\n  this.setState({ count: this.state.count + 1 });\n}',
    ),
  },
  lifeCycles: {
    componentDidMount: fn('function () {\n  this.utils.log(this.props.id);\n}'),
  },
  dataSource: {
    list: [
      {
        id: 'info',
        isInit: true,
        type: 'fetch',
        options: {
          uri: 'https://example.com/api',
          params: expr('{ id: this.state.count }'),
        },
      },
    ],
  },
  children: [
    {
      componentName: 'Button',
      props: {
        type: 'primary',
        onClick: fn('function () { this.onClick() }'),
        children: expr('this.state.count'),
      },
    },
    {
      componentName: 'Card',
      condition: expr('this.state.visible'),
      props: {
        title: { type: 'i18n', key: 'card.title' },
        extra: {
          type: 'JSSlot',
          value: [{ componentName: 'Button', props: {}, children: 'More' }],
        },
      },
      children: [{ componentName: 'info', props: {} }],
    },
    {
      componentName: 'Tag',
      loop: expr('this.state.list'),
      loopArgs: ['row', 'i'],
      condition: expr("this.row.name !== 'x'"),
      props: { color: expr('this.row.name') },
      children: [expr('this.i'), ' item'],
    },
    {
      componentName: 'List',
      props: {
        dataSource: expr('this.state.list'),
        renderItem: {
          type: 'JSSlot',
          params: ['record'],
          value: [
            {
              componentName: 'span',
              props: { className: 'row' },
              children: [expr('this.record.name')],
            },
          ],
        },
      },
    },
    {
      componentName: 'Select.Option',
      props: { value: 'a', 'data-x': '1', 'v-odd:key': 2 },
    },
    {
      componentName: 'div',
      props: {
        title: expr('this.unknown'),
        onBlur: fn('function () { return send(this) }'),
        style: { color: 'red' },
      },
      children: ['text {x}'],
    },
  ],
}

const source = `import { useEffect, useState } from 'react';
import { usePage } from 'lowcode';

export default function Page(props) {
  const { dataSourceMap, utils: u } = usePage();
  const [state, setState] = useState({ count: 5 });

  useEffect(() => {
    u.log(props.id);
  }, []);

  const onClick = () => {
    setState({ count: state.count + 1 });
  };
}
`

const project = {
  version: '1.0.0',
  componentsMap: [],
  i18n: { 'zh-CN': { 'card.title': '标题' } },
  componentsTree: [
    home,
    {
      componentName: 'Page',
      fileName: 'source',
      props: {},
      state: { count: 5 },
      meta: { originCode: source },
      children: [
        {
          componentName: 'Button',
          props: {
            onClick: fn('function () { this.onClick() }'),
            children: [expr('this.state.count')],
          },
        },
        {
          componentName: 'span',
          props: {},
          children: [expr('this.dataSourceMap.info.status')],
        },
        {
          componentName: 'span',
          props: {},
          children: [expr('this.constants.size')],
        },
      ],
    },
    {
      componentName: 'Block',
      fileName: 'info',
      props: {},
      state: {},
      children: [
        { componentName: 'span', props: {}, children: ['info'] },
        { componentName: 'span', props: {}, children: [expr('this.props.a')] },
      ],
    },
  ],
} as never

describe('React page components', async () => {
  const { files, warnings } = await generateProject(project, {
    framework: 'react',
    packages,
    format: true,
  })
  const page = files['src/pages/home.jsx']
  const withSource = files['src/pages/source.jsx']
  const block = files['src/components/info.jsx']

  it('is formatted and parses as JSX', () => {
    expect(warnings.filter((w) => w.startsWith('Could not format'))).toEqual([])
    expect(page).toContain('export default function Home(props) {')
    expect(block).toContain('export default function Info(props) {')
  })

  it('imports the components, the page context and the CSS', () => {
    expect(page).toContain(
      "import { Button, Card, Tag, List, Select } from 'antd';",
    )
    expect(page).toContain("import Info from '../components/info.jsx';")
    expect(page).toContain('const SelectOption = Select.Option;')
    expect(page).toContain(
      "import { expression, usePage, useState } from '../lowcode';",
    )
    expect(page).toContain("import './home.css';")
    expect(files['src/pages/home.css']).toContain('.home {\n  color: red;\n}')
    expect(page).not.toContain("from 'lowcode'")
    expect(block).not.toContain('home.css')
  })

  it('writes the props, events, i18n and slots', () => {
    expect(page).toContain('<div className="lce-page lce-home home">')
    expect(page).toContain('type="primary"\n        onClick={function () {')
    expect(page).toContain('onClick();')
    expect(page).toContain('{state.count}')
    expect(page).toContain("title={i18n('card.title')}")
    expect(page).toContain('extra={<Button>More</Button>}')
    expect(page).toContain(
      'renderItem={(record) => <span className="row">{record.name}</span>}',
    )
    expect(page).toContain(
      '<SelectOption value="a" data-x="1" {...{ \'v-odd:key\': 2 }} />',
    )
    expect(page).toContain("style={{ color: 'red' }}")
    expect(page).toContain("{'text {x}'}")
  })

  it('writes conditions and loops with their arguments', () => {
    expect(page).toContain('{!!state.visible && (')
    expect(page).toContain('<Info />')
    expect(page).toContain(
      '{(Array.isArray(state.list) ? state.list : []).map(',
    )
    expect(page).toContain('(row, i) =>')
    expect(page).toContain("!!(row.name !== 'x') && (")
    expect(page).toContain('<Tag key={i} color={row.name}>')
    expect(page).toContain('{i} item')
  })

  it('rewrites `this` to the names in scope, keeps and reports the rest', () => {
    // Data source options run with the page as `this`
    expect(page.slice(page.indexOf('useEffect('))).not.toMatch(
      /this\.(state|props|onClick|row|record)\b/,
    )
    expect(page).toContain('title={this.unknown}')
    expect(page).toContain('return send(this);')
    expect(warnings).toContain(
      'src/pages/home.jsx: `this.unknown` has no name in the component; kept',
    )
    expect(warnings).toContain(
      'src/pages/home.jsx: `this` is not the page in a function component; kept',
    )
  })

  it('writes a page without source from its state, methods and lifecycles', () => {
    expect(page).toContain('const [state, setState] = useState({')
    expect(page).toContain('function onClick() {')
    expect(page).toContain('setState({ count: state.count + 1 });')
    expect(page).toContain('useEffect(() => {')
    expect(page).toContain('utils.log(props.id);')
    expect(page).toContain("import { useEffect } from 'react';")
    expect(page).toContain('return (')
  })

  it('passes the data sources and the scope to usePage', () => {
    expect(page).toContain(
      'const { utils, i18n } = usePage(\n    {\n      dataSource: [',
    )
    expect(page).toContain("uri: 'https://example.com/api'")
    expect(page).toContain('params: expression(function () {')
    expect(page).toContain('return { id: this.state.count };')
    expect(page).toContain('{ state, setState, props },')
  })

  it('keeps the function source and adds the imports and the JSX', () => {
    expect(withSource).toContain("import { useEffect } from 'react';")
    expect(withSource).toContain(
      "import { usePage, useState } from '../lowcode';",
    )
    expect(withSource).toContain('export default function Source(props) {')
    expect(withSource).toContain(
      'const [state, setState] = useState({ count: 5 });',
    )
    // after the state it reads
    expect(withSource.indexOf('usePage(')).toBeGreaterThan(
      withSource.indexOf('useState({'),
    )
    expect(withSource).toContain(
      'const {\n    dataSourceMap,\n    utils: u,\n    constants,\n  } = usePage({}, { state, setState, props });',
    )
    expect(withSource).toContain('u.log(props.id);')
    expect(withSource).toContain('const onClick = () => {')
    expect(withSource).toContain('{dataSourceMap.info.status}')
    expect(withSource).toContain('{constants.size}')
    expect(withSource).toMatch(
      /return \(\n {4}<div className="lce-page lce-source">/,
    )
  })

  it('writes blocks with their props', () => {
    expect(block).toContain('<div className="lce-block lce-info">')
    expect(block).toContain('{props.a}')
    expect(block).not.toContain('usePage')
  })

  describe('runs', () => {
    let root: ReturnType<typeof createRoot> | undefined
    afterEach(() => {
      act(() => root?.unmount())
      root = undefined
      vi.unstubAllGlobals()
    })

    /** Compiles a generated module with this React; imports from `modules`. */
    async function load(code: string, modules: Record<string, unknown>) {
      const { code: js } = await transformWithOxc(code, 'page.jsx', {
        lang: 'jsx',
        jsx: { runtime: 'classic' },
      })
      const imports: string[] = []
      const body = js
        .replace(
          /^import\s+(?:([\w$]+)|\{([^}]*)\})\s+from\s+["']([^"']+)["'];?$/gm,
          (_, def: string, named: string, from: string) => {
            const target = `__modules[${JSON.stringify(from)}]`
            imports.push(
              def
                ? `const ${def} = ${target}.default;`
                : `const {${named.replace(/ as /g, ': ')}} = ${target};`,
            )
            return ''
          },
        )
        .replace(/^import\s+["'][^"']+["'];?$/gm, '')
        .replace(/^export default /m, 'return ')
      return new Function(
        'React',
        '__modules',
        `${imports.join('\n')}\n${body}`,
      )(React, modules)
    }

    /** `src/lowcode` with this React. */
    function lowcode() {
      const strip = (code: string) =>
        code.replace(/^export (\{[^}]*\};?)?/gm, '')
      const code = [
        strip(files['src/lowcode/data-source.js']),
        strip(files['src/lowcode/index.js'])
          .replace(/^import \{[^}]*\} from 'react';?/m, '')
          .replace(/^import \{[^}]*\} from '\.\/data-source';?/m, '')
          .replace(/^import \{[^}]*\} from '\.\/project';?/m, ''),
      ].join('\n')
      return new Function(
        'React',
        `const { useCallback, useEffect, useReducer, useRef, useState: useReactState } = React
const utils = { log: () => {} }, constants = { size: 3 }, locale = 'zh-CN', messages = { 'zh-CN': { 'card.title': '标题' } }
${code}
return { useState, usePage, expression }`,
      )(React)
    }

    it('renders the page and updates its state', async () => {
      const fetch = vi.fn(async (_url: string) => ({
        ok: true,
        status: 200,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: async () => ({}),
        text: async () => '{}',
      }))
      vi.stubGlobal('fetch', fetch)
      const h = React.createElement
      const antd = {
        Button: (p: any) => h('button', { onClick: p.onClick }, p.children),
        Card: (p: any) => h('section', null, p.title, p.extra, p.children),
        Tag: (p: any) => h('i', { title: p.color }, p.children),
        List: (p: any) => h('ul', null, p.dataSource.map(p.renderItem)),
        Select: { Option: () => null },
      }
      const Info = await load(block, { '../lowcode': lowcode() })
      const Home = await load(page, {
        react: React,
        antd,
        '../lowcode': lowcode(),
        '../components/info.jsx': { default: Info },
      })
      const container = document.createElement('div')
      root = createRoot(container)
      await act(async () => {
        root?.render(h(Home, { id: 1 }))
      })
      expect(container.querySelector('button')?.textContent).toBe('1')
      expect(container.querySelector('section')?.textContent).toContain('标题')
      expect(
        [...container.querySelectorAll('i')].map((i) => i.textContent),
      ).toEqual(['0 item', '1 item'])
      expect(
        [...container.querySelectorAll('ul span')].map((s) => s.textContent),
      ).toEqual(['a', 'b'])
      expect(String(fetch.mock.calls[0][0])).toContain('id=1')
      await act(async () => {
        container.querySelector('button')?.click()
      })
      expect(container.querySelector('button')?.textContent).toBe('2')
    })
  })
})

describe('React page edge cases', () => {
  it('names the page function apart from the components it renders', async () => {
    const { files } = await generateProject(
      {
        componentsMap: [],
        componentsTree: [
          {
            componentName: 'Page',
            fileName: 'button',
            props: {},
            children: [{ componentName: 'Button', props: {} }],
          },
        ],
      } as never,
      { framework: 'react', packages },
    )
    expect(files['src/pages/button.jsx']).toContain(
      'export default function ButtonPage(props) {',
    )
  })

  it('warns of computed values and watchers', async () => {
    const { warnings } = await generateProject(
      {
        componentsMap: [],
        componentsTree: [
          {
            componentName: 'Page',
            fileName: 'derived',
            props: {},
            computed: { a: { type: 'JSFunction', value: 'function () {}' } },
            children: [],
          },
        ],
      } as never,
      { framework: 'react', packages },
    )
    expect(warnings).toContain(
      'src/pages/derived.jsx: `computed` and `watch` of the schema are not written for React',
    )
  })

  it('keeps the props of a page that destructures them', async () => {
    const { files } = await generateProject(
      {
        componentsMap: [],
        componentsTree: [
          {
            componentName: 'Page',
            fileName: 'card',
            props: {},
            meta: {
              props: ['title'],
              originCode:
                'export default function Card({ title, ...rest }) {\n  function show() {\n    return title + rest.n;\n  }\n}\n',
            },
            children: [
              {
                componentName: 'span',
                props: {},
                children: [{ type: 'JSExpression', value: 'this.props.title' }],
              },
            ],
          },
        ],
      } as never,
      { framework: 'react', packages },
    )
    const card = files['src/pages/card.jsx']
    expect(card).toContain('export default function Card(props) {')
    expect(card).toContain('const { title, ...rest } = props;')
    expect(card).toContain('{props.title}')
  })

  it('keeps the other props of a component apart from its declared ones', async () => {
    const { files } = await generateProject(
      {
        componentsMap: [],
        componentsTree: [
          {
            componentName: 'Page',
            fileName: 'card',
            props: {},
            meta: { props: ['title'] },
            methods: {
              show: fn(
                'function () { return this.props.title + this.props.n }',
              ),
            },
            children: [
              {
                componentName: 'span',
                props: {},
                children: [{ type: 'JSExpression', value: 'this.props.title' }],
              },
            ],
          },
        ],
      } as never,
      { framework: 'react', packages },
    )
    const card = files['src/pages/card.jsx']
    expect(card).toContain('export default function Card(_props) {')
    expect(card).toContain('const { title, ...props } = _props;')
    expect(card).toContain('return title + props.n }')
    expect(card).toContain('{_props.title}')
  })

  it('writes the page from the schema when the source is not a function component', async () => {
    const { files, warnings } = await generateProject(
      {
        componentsMap: [],
        componentsTree: [
          {
            componentName: 'Page',
            fileName: 'vue',
            props: {},
            state: { a: 1 },
            meta: { originCode: 'export default { data() { return {} } }' },
            children: [],
          },
        ],
      } as never,
      { framework: 'react', packages },
    )
    expect(files['src/pages/vue.jsx']).toContain('a: 1,')
    expect(warnings).toContain(
      'src/pages/vue.jsx: The source code is not a function component (`export default function Page(props)`); written from the schema',
    )
  })
})

describe('reactInitialCode', () => {
  it('writes the function source of a schema', () => {
    const code = reactInitialCode({
      state: { a: 1 },
      methods: { go: fn('function go() {\n  this.utils.go(this.state.a);\n}') },
    } as never)
    expect(code).toContain("import { useState } from 'react';")
    expect(code).toContain("import { usePage } from 'lowcode';")
    expect(code).toContain('const { utils } = usePage();')
    expect(code).toContain('    a: 1,')
    expect(code).toContain('  function go() {\n    utils.go(state.a);\n  }')
  })

  it('writes an empty state for a schema without one', () => {
    expect(reactInitialCode({} as never)).toContain(
      'const [state, setState] = useState({\n\n  });',
    )
  })
})
