// @vitest-environment jsdom

import { afterEach, describe, expect, it, vi } from 'vitest'
import * as Vue from 'vue'
import { compileScript, compileTemplate, parse } from 'vue/compiler-sfc'
import { generateProject } from '../src'

const fn = (value: string) => ({ type: 'JSFunction', value })
const expr = (value: string) => ({ type: 'JSExpression', value })
const node = (componentName: string, props: object, children?: unknown) => ({
  componentName,
  props,
  ...(children === undefined ? {} : { children }),
})

/** A page with every part of the scope, written from its schema. */
const home = {
  componentName: 'Page',
  fileName: 'home',
  meta: { props: ['id'] },
  state: { count: 1, form: { name: 'a' } },
  computed: { double: fn('function () { return this.state.count * 2 }') },
  watch: [
    {
      source: fn('function () { return this.state.count }'),
      handler: fn("function (v) { this.state.form.name = 'n' + v }"),
    },
  ],
  methods: { increase: fn('function () { this.state.count += 1 }') },
  lifeCycles: {
    componentDidMount: fn('function () { this.utils.log(this.props.id) }'),
  },
  dataSource: {
    list: [
      {
        id: 'info',
        isInit: true,
        type: 'fetch',
        options: {
          uri: 'https://example.com/api',
          params: { id: expr('this.props.id') },
        },
      },
    ],
  },
  children: [
    node(
      'button',
      { onClick: fn('function () { this.increase() }') },
      expr('this.state.count'),
    ),
    node('span', {}, expr('this.double')),
    node('b', {}, expr('this.state.form.name')),
    node('p', {}, { type: 'i18n', key: 'card.title' }),
    node('i', {}, expr('this.state.info && this.state.info.ok')),
    node('em', {}, expr('this.props.id')),
  ],
}

/** Evaluates module code with this Vue; imports come from `modules`. */
function load(code: string, modules: Record<string, unknown>) {
  const imports: string[] = []
  const body = code
    .replace(
      /^import\s+\{([^}]*)\}\s+from\s+["']([^"']+)["'];?$/gm,
      (_, named: string, from: string) => {
        imports.push(
          `const {${named.replace(/ as /g, ': ')}} = __modules[${JSON.stringify(from)}];`,
        )
        return ''
      },
    )
    .replace(/^export default /m, 'const __default = ')
    .replace(/^export function /gm, 'function ')
    .replace(/^export (\{[^}]*\};?)?/gm, '')
  return new Function('__modules', `${imports.join('\n')}\n${body}`)(modules)
}

describe('generated Vue pages', async () => {
  const { files, warnings } = await generateProject(
    {
      version: '1.0.0',
      componentsMap: [],
      componentsTree: [home],
    } as never,
    { framework: 'vue', vue: 3, packages: [] },
  )
  const page = files['src/pages/home.vue']

  it('writes the page as setup() with usePage', () => {
    expect(warnings).toEqual([])
    expect(page).toContain("import { expression, usePage } from '../lowcode'")
    expect(page).toContain('page.bind({ count, form });')
    expect(page).toContain(
      'return { count, form, double, increase, state: page.state, props, i18n: page.i18n };',
    )
  })

  describe('runs', () => {
    let app: Vue.App | undefined
    afterEach(() => {
      app?.unmount()
      app = undefined
      vi.unstubAllGlobals()
    })

    /** `src/lowcode` with this Vue. */
    function lowcode(log: (v: unknown) => void) {
      const strip = (code: string) =>
        code
          .replace(/^import \{[^}]*\} from '[^']*';?$/gm, '')
          .replace(/^export (\{[^}]*\};?)?/gm, '')
          .replace(/^export function /gm, 'function ')
      return new Function(
        'Vue',
        'log',
        `const { defineComponent, nextTick, onMounted, reactive, shallowReactive } = Vue
const utils = { log }, constants = {}, locale = 'zh-CN', messages = { 'zh-CN': { 'card.title': '标题' } }
${strip(files['src/lowcode/data-source.js'])}
${strip(files['src/lowcode/index.js'])}
return { usePage, expression }`,
      )(Vue, log)
    }

    it('setState takes an updater and a callback', async () => {
      let page: any
      app = Vue.createApp({
        setup() {
          page = lowcode(() => {}).usePage({ state: ['n'] })
          page.state.n = 1
          return () => null
        },
      })
      app.mount(document.createElement('div'))
      const done = vi.fn()
      page.setState((state: any) => ({ n: state.n + 1 }), done)
      expect(page.state.n).toBe(2)
      await Vue.nextTick()
      expect(done).toHaveBeenCalledTimes(1)
      page.setState({ n: 5 })
      page.setState(() => null)
      expect(page.state.n).toBe(5)
    })

    it('renders the page and updates its state', async () => {
      const fetch = vi.fn(async (_url: string) => ({
        ok: true,
        status: 200,
        headers: new Headers({ 'content-type': 'application/json' }),
        json: async () => ({ ok: 'loaded' }),
        text: async () => '{"ok":"loaded"}',
      }))
      vi.stubGlobal('fetch', fetch)
      const log = vi.fn()

      const { descriptor } = parse(page, { filename: 'home.vue' })
      const script = compileScript(descriptor, { id: 'home' })
      const template = compileTemplate({
        source: descriptor.template?.content ?? '',
        filename: 'home.vue',
        id: 'home',
        compilerOptions: { bindingMetadata: script.bindings },
      })
      const component = load(
        `${script.content}\n${template.code}\n__default.render = render\nreturn __default`,
        { vue: Vue, '../lowcode': lowcode(log) },
      )

      const container = document.createElement('div')
      app = Vue.createApp(component, { id: 7 })
      app.mount(container)
      await vi.waitFor(() =>
        expect(container.querySelector('i')?.textContent).toBe('loaded'),
      )
      const text = (tag: string) => container.querySelector(tag)?.textContent
      expect(text('button')).toBe('1')
      expect(text('span')).toBe('2')
      expect(text('b')).toBe('a')
      expect(text('p')).toBe('标题')
      expect(text('em')).toBe('7')
      expect(log).toHaveBeenCalledWith(7)
      expect(String(fetch.mock.calls[0][0])).toContain('id=7')

      container.querySelector('button')?.click()
      await Vue.nextTick()
      await Vue.nextTick()
      expect(text('button')).toBe('2')
      expect(text('span')).toBe('4')
      expect(text('b')).toBe('n2')
    })
  })
})
