/**
 * Conformance of the React renderer and the React code generator: every
 * fixture page is rendered by the renderer and by the page component the
 * code generator writes for it (its modules compiled here, `src/lowcode`
 * included), with the same stub components; the HTML (after the same
 * interactions) and the recorded calls must match.
 */
import * as React from 'react'
import { act } from 'react'
import * as JsxRuntime from 'react/jsx-runtime'
import { createRoot } from 'react-dom/client'
import { moduleRunnerTransform, transformWithOxc } from 'vite'
import { afterEach, describe, expect, it, vi } from 'vitest'
import '../utils/react-env-init'
import { generateProject } from '../../../../../tools/code-generator/src'
import rendererFactory from '../../../src/core/renderer/renderer'

const Renderer = rendererFactory()

;(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true

/** Calls recorded by the stubs and the page methods, for both sides. */
const calls: unknown[][] = []
;(globalThis as { conformanceCalls?: unknown[][] }).conformanceCalls = calls

/** Props the renderer adds for itself. */
const ownProps = (props: Record<string, unknown>) =>
  Object.fromEntries(
    Object.entries(props).filter(
      ([key]) => !key.startsWith('__') && key !== '_leaf',
    ),
  )

const native = (tag: string) =>
  React.forwardRef<HTMLElement, Record<string, unknown>>((props, ref) =>
    React.createElement(tag, { ...ownProps(props), ref }),
  )

const stubs: Record<string, React.ElementType> = {
  XBox: ({ title, header, children, className, style }: any) => (
    <section className={className} style={style} data-title={title}>
      {typeof header === 'function' ? header({ label: 'L' }) : header}
      {typeof children === 'function' ? children({ label: 'C' }) : children}
    </section>
  ),
  XButton: ({ onPress, children }: any) => (
    <button type="button" className="x-button" onClick={() => onPress?.('p1')}>
      {children}
    </button>
  ),
  /** Shows the props it gets: one `none` without a value is `undefined`. */
  XProps: ({ none = 'default', items, config, children, ...rest }: any) => (
    <pre className="x-props">
      {JSON.stringify({ none, items, config, rest: ownProps(rest) })}
      {children}
    </pre>
  ),
  Text: ({ text, children }: any) => (
    <p className="x-text" data-text={text}>
      {children}
    </p>
  ),
  XList: ({ items, renderItem }: any) => (
    <ul>
      {(items as unknown[]).map((item, index) => (
        <li key={index}>{renderItem(item, index)}</li>
      ))}
    </ul>
  ),
}

/** Exports of `icons`; `XIcon` shows the one its `name` names. */
const icons: Record<string, React.ElementType> = {
  Star: (props: any) => <i className="star" {...ownProps(props)} />,
  Sun: (props: any) => <i className="sun" {...ownProps(props)} />,
}
const XIcon = ({ name, ...props }: any) => {
  const Icon = icons[name]
  return Icon ? <Icon {...props} /> : null
}

const expr = (value: string) => ({ type: 'JSExpression', value })
const fn = (value: string) => ({ type: 'JSFunction', value })

interface Fixture {
  name: string
  /** The page schema (`componentName: 'Page'` added). */
  page: Record<string, unknown>
  i18n?: Record<string, Record<string, string>>
  /** Elements clicked, in order, before comparing again. */
  click?: string[]
  /** Warnings of the code generator. */
  warnings?: RegExp[]
  /** JSON bodies of `fetch`, by URL. */
  fetch?: Record<string, unknown>
  /** Text content both sides must show. */
  text?: string
}

/** Props that must not reach the sandboxed iframe of an HtmlContent. */
const HOSTILE = {
  sandbox: 'allow-scripts allow-same-origin',
  SandBox: 'allow-scripts',
  src: 'https://evil.test/',
  SRC: 'https://evil.test/',
  srcdoc: 'evil',
  srcDoc: 'evil',
  SRCDOC: 'evil',
  dangerouslySetInnerHTML: { __html: 'evil' },
  innerHTML: 'evil',
  'v-html': 'evil',
  attrs: { sandbox: 'allow-scripts', srcdoc: 'evil' },
  domProps: { srcdoc: 'evil', innerHTML: 'evil' },
  onLoad: 'globalThis.evil = 1',
  children: 'evil',
}

const fixtures: Fixture[] = [
  {
    name: 'native elements',
    page: {
      state: { url: '/bound' },
      children: [
        ...['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p'].map((tag) => ({
          componentName: tag,
          props: { children: `text of ${tag}`, className: 'x' },
        })),
        { componentName: 'img', props: { src: '/i.png', alt: 'An image' } },
        {
          componentName: 'a',
          props: { href: expr('this.state.url'), target: '_blank' },
          children: ['link'],
        },
        {
          componentName: 'video',
          props: {
            src: '/v.mp4',
            poster: '/p.png',
            controls: true,
            loop: true,
          },
        },
        { componentName: 'audio', props: { src: '/a.mp3', controls: false } },
        { componentName: 'iframe', props: { src: '/frame', title: 'Frame' } },
      ],
    },
  },
  {
    name: 'HtmlContent',
    page: {
      state: { html: '<b>{{ bound }}</b>' },
      children: [
        {
          componentName: 'HtmlContent',
          props: {
            className: 'c',
            style: { width: '10px' },
            title: 'T',
            html: '<p class="a" id=\'b\'>{{ x }} {y} &amp; `${z}`\n\\n</p></template><script>1</script>',
          },
        },
        {
          componentName: 'HtmlContent',
          props: { html: expr('this.state.html') },
        },
        {
          componentName: 'HtmlContent',
          props: { html: expr('this.item') },
          loop: ['<i>1</i>', '<i>2</i>'],
        },
        { componentName: 'HtmlContent', props: {} },
        { componentName: 'HtmlContent', props: { html: 'safe', ...HOSTILE } },
      ],
    },
  },
  {
    name: 'a component whose library export a prop names',
    page: {
      state: { list: ['a', 'b'], on: false },
      children: [
        {
          componentName: 'XIcon',
          props: {
            name: 'Star',
            id: 'star',
            style: { color: 'red' },
            onClick: fn(
              'function () { globalThis.conformanceCalls.push(["star"]) }',
            ),
          },
        },
        {
          componentName: 'XBox',
          props: {
            header: {
              type: 'JSSlot',
              value: [{ componentName: 'XIcon', props: { name: 'Sun' } }],
            },
          },
        },
        {
          componentName: 'XIcon',
          loop: expr('this.state.list'),
          props: { name: 'Star', title: expr('this.item') },
        },
        {
          componentName: 'XIcon',
          condition: expr('this.state.on'),
          props: { name: 'Sun' },
        },
      ],
    },
    click: ['#star'],
  },
  {
    name: 'a component whose prop names no library export',
    page: {
      children: [
        { componentName: 'XIcon', props: { name: 'Nope' } },
        { componentName: 'XIcon' },
        {
          componentName: 'XBox',
          props: {
            header: {
              type: 'JSSlot',
              value: [{ componentName: 'XIcon', props: { name: 'Nope' } }],
            },
          },
          children: 'rest',
        },
      ],
    },
    text: 'rest',
    warnings: [/Nope/, /XIcon/],
  },
  {
    name: 'null props',
    page: {
      state: { none: null },
      props: { className: null, style: null, id: null },
      children: [
        {
          componentName: 'XProps',
          props: {
            none: null,
            items: [null, { label: 'a', value: null }, [null]],
            config: { none: null, nested: { none: null } },
          },
        },
        { componentName: 'XProps', props: {} },
        { componentName: 'XProps', props: { children: null } },
        {
          componentName: 'XProps',
          props: { children: null },
          children: ['node children'],
        },
        { componentName: 'XProps', props: { none: expr('this.state.none') } },
        {
          componentName: 'span',
          props: {
            id: null,
            title: null,
            className: null,
            style: null,
            key: null,
            ref: null,
            onClick: null,
          },
          children: 'x',
        },
        {
          componentName: 'span',
          props: { style: { color: null, width: '1px' } },
          children: 'x',
        },
        {
          componentName: 'XBox',
          props: { title: null, header: null },
          children: 'x',
        },
        {
          componentName: 'XBox',
          props: { header: { type: 'JSSlot', value: null } },
          children: 'x',
        },
        { componentName: 'XButton', props: { onPress: null }, children: 'x' },
        { componentName: 'HtmlContent', props: { html: null, title: null } },
      ],
    },
  },
  {
    name: 'null condition, loop, loop arguments and page options (as if unset)',
    page: {
      state: null,
      methods: null,
      lifeCycles: null,
      dataSource: null,
      css: null,
      meta: null,
      children: [
        { componentName: 'span', condition: null, children: 'shown' },
        { componentName: 'span', loop: null, children: 'once' },
        {
          componentName: 'span',
          loop: [null, 'b'],
          loopArgs: null,
          condition: null,
          children: [expr('this.item'), expr('this.index')],
        },
        {
          componentName: 'span',
          loop: ['a'],
          loopArgs: [null, 'i'],
          children: [expr('this.item'), expr('this.i')],
        },
        {
          componentName: 'Fragment',
          condition: null,
          children: [{ componentName: 'i', children: 'x' }],
        },
        { componentName: 'span', children: null },
      ],
    },
    text: 'shownonce0b1a0x',
  },
  {
    name: 'text and expressions',
    page: {
      state: { name: 'Ada', n: 2 },
      children: [
        {
          componentName: 'div',
          children: ['Hello ', expr('this.state.name'), expr('this.state.n')],
        },
      ],
    },
  },
  {
    name: 'props: className, style, bound and literal values',
    page: {
      props: { className: 'home' },
      state: { title: 'bound' },
      children: [
        {
          componentName: 'XBox',
          props: {
            className: 'a b',
            style: { color: 'red' },
            title: expr('this.state.title'),
          },
          children: 'body',
        },
        {
          componentName: 'span',
          props: { title: 'literal', 'data-x': '1', id: 's' },
          children: 'x',
        },
      ],
    },
  },
  {
    name: 'conditions',
    page: {
      state: { flag: true },
      children: [
        { componentName: 'span', condition: true, children: 'shown' },
        { componentName: 'span', condition: false, children: 'hidden' },
        {
          componentName: 'span',
          condition: expr('this.state.flag'),
          children: 'flag',
        },
        {
          componentName: 'span',
          condition: expr('!this.state.flag'),
          children: 'not',
        },
      ],
    },
  },
  {
    name: 'loops with default and named arguments',
    page: {
      state: { list: [{ name: 'a' }, { name: 'b' }] },
      children: [
        {
          componentName: 'span',
          loop: expr('this.state.list'),
          children: [expr('this.item.name'), expr('this.index')],
        },
        {
          componentName: 'i',
          loop: expr('this.state.list'),
          loopArgs: ['row', 'i'],
          children: [expr('this.row.name'), expr('this.i')],
        },
        {
          componentName: 'b',
          loop: ['x', 'y'],
          children: [expr('this.item')],
        },
      ],
    },
  },
  {
    name: 'a condition with a loop (evaluated for each item)',
    page: {
      state: { list: [1, 2, 3] },
      children: [
        {
          componentName: 'span',
          condition: expr('this.item !== 2'),
          loop: expr('this.state.list'),
          children: [expr('this.item')],
        },
      ],
    },
  },
  {
    name: 'a loop evaluating to a number (renders nothing)',
    page: {
      state: { n: 3, obj: { a: 1, b: 2 }, str: 'ab', none: null },
      children: [
        {
          componentName: 'span',
          loop: expr('this.state.n'),
          children: [expr('this.item')],
        },
        { componentName: 'b', children: 'sibling' },
      ],
    },
  },
  {
    name: 'a loop evaluating to a plain object (renders nothing)',
    page: {
      state: { n: 3, obj: { a: 1, b: 2 }, str: 'ab', none: null },
      children: [
        {
          componentName: 'span',
          loop: expr('this.state.obj'),
          children: [expr('this.item')],
        },
        { componentName: 'b', children: 'sibling' },
      ],
    },
  },
  {
    name: 'a loop evaluating to a string (renders nothing)',
    page: {
      state: { n: 3, obj: { a: 1, b: 2 }, str: 'ab', none: null },
      children: [
        {
          componentName: 'span',
          loop: expr('this.state.str'),
          children: [expr('this.item')],
        },
        { componentName: 'b', children: 'sibling' },
      ],
    },
  },
  {
    name: 'a loop evaluating to null (renders nothing)',
    page: {
      state: { n: 3, obj: { a: 1, b: 2 }, str: 'ab', none: null },
      children: [
        {
          componentName: 'span',
          loop: expr('this.state.none'),
          children: [expr('this.item')],
        },
        { componentName: 'b', children: 'sibling' },
      ],
    },
  },
  {
    name: 'a literal non-array loop (renders nothing)',
    page: {
      children: [
        { componentName: 'span', loop: 3, children: [expr('this.item')] },
        { componentName: 'b', children: 'sibling' },
      ],
    },
  },
  {
    name: 'a falsy literal loop 0 (renders once)',
    page: {
      children: [
        { componentName: 'span', loop: 0, children: 'once' },
        { componentName: 'b', children: 'sibling' },
      ],
    },
    text: 'oncesibling',
  },
  {
    name: 'a falsy literal loop false (renders once)',
    page: {
      children: [
        { componentName: 'span', loop: false, children: 'once' },
        { componentName: 'b', children: 'sibling' },
      ],
    },
    text: 'oncesibling',
  },
  {
    name: 'a falsy literal loop of an empty string (renders once)',
    page: {
      children: [
        { componentName: 'span', loop: '', children: 'once' },
        { componentName: 'b', children: 'sibling' },
      ],
    },
    text: 'oncesibling',
  },
  {
    name: 'a falsy literal loop null (renders once)',
    page: {
      children: [
        { componentName: 'span', loop: null, children: 'once' },
        { componentName: 'b', children: 'sibling' },
      ],
    },
    text: 'oncesibling',
  },
  {
    name: 'a falsy literal loop undefined (renders once)',
    page: {
      children: [
        { componentName: 'span', loop: undefined, children: 'once' },
        { componentName: 'b', children: 'sibling' },
      ],
    },
    text: 'oncesibling',
  },
  {
    name: 'named slots with and without params',
    page: {
      state: { rows: ['r1', 'r2'] },
      children: [
        {
          componentName: 'XBox',
          props: {
            title: 'T',
            header: {
              type: 'JSSlot',
              params: ['scope'],
              value: [
                { componentName: 'span', children: [expr('this.scope.label')] },
              ],
            },
          },
          children: [{ componentName: 'span', children: 'body' }],
        },
        {
          componentName: 'XBox',
          props: {
            header: {
              type: 'JSSlot',
              value: [{ componentName: 'em', children: 'plain' }],
            },
            footer: { type: 'JSSlot' },
          },
        },
        {
          componentName: 'XList',
          props: {
            items: expr('this.state.rows'),
            renderItem: {
              type: 'JSSlot',
              params: ['row', 'n'],
              value: [
                {
                  componentName: 'span',
                  children: [expr('this.row'), expr('this.n')],
                },
              ],
            },
          },
        },
      ],
    },
  },
  {
    name: 'a children slot as the default slot',
    page: {
      children: [
        {
          componentName: 'XBox',
          props: {
            children: {
              type: 'JSSlot',
              value: [{ componentName: 'span', children: 'slot' }],
            },
          },
        },
      ],
    },
  },
  {
    name: 'a children slot with params as a render function',
    page: {
      children: [
        {
          componentName: 'XBox',
          props: {
            children: {
              type: 'JSSlot',
              params: ['scope'],
              value: [
                { componentName: 'span', children: [expr('this.scope.label')] },
              ],
            },
          },
          children: [{ componentName: 'span', children: 'ignored' }],
        },
      ],
    },
  },
  {
    name: 'a children prop overriding the node children',
    page: {
      children: [
        {
          componentName: 'div',
          props: { children: 'from prop' },
          children: 'from node',
        },
        { componentName: 'XButton', props: { children: 'prop only' } },
      ],
    },
  },
  {
    name: 'state change through a method',
    page: {
      state: { count: 1 },
      methods: {
        inc: fn(
          'function inc(by) { globalThis.conformanceCalls.push([by]); this.setState({ count: this.state.count + 1 }) }',
        ),
      },
      children: [
        {
          componentName: 'XButton',
          props: { onPress: fn('function (v) { this.inc(v) }') },
          children: [expr('this.state.count')],
        },
      ],
    },
    click: ['.x-button', '.x-button'],
  },
  {
    name: 'events bound to methods with extra params',
    page: {
      methods: {
        record: fn(
          'function record() { globalThis.conformanceCalls.push(Array.from(arguments)) }',
        ),
      },
      children: [
        {
          componentName: 'XButton',
          props: {
            onPress: fn(
              'function(){return this.record.apply(this,Array.prototype.slice.call(arguments).concat([{ "k": 1 }])) }',
            ),
          },
          children: 'Go',
        },
      ],
    },
    click: ['.x-button'],
  },
  {
    name: 'an isInit data source loads on mount',
    page: {
      state: { user: { name: 'nobody' } },
      dataSource: {
        list: [
          {
            id: 'user',
            isInit: true,
            type: 'fetch',
            options: {
              uri: 'https://example.test/user',
              params: { id: expr('this.state.user.name') },
            },
          },
          {
            id: 'lazy',
            type: 'fetch',
            options: { uri: 'https://example.test/lazy' },
          },
        ],
      },
      children: [
        { componentName: 'span', children: [expr('this.state.user.name')] },
        { componentName: 'span', children: [expr('this.state.lazy')] },
      ],
    },
    fetch: {
      'https://example.test/user?id=nobody': { name: 'Ada' },
    },
  },
  {
    name: 'i18n in props and children',
    page: {
      children: [
        {
          componentName: 'XBox',
          props: { title: { type: 'i18n', key: 'title' } },
          children: [
            { type: 'i18n', key: 'hello', params: { name: 'Ada' } },
            { type: 'i18n', key: 'missing' },
          ],
        },
        {
          componentName: 'span',
          children: [expr('this.i18n("hello", { name: "Bob" })')],
        },
      ],
    },
    i18n: {
      'zh-CN': { title: '标题', hello: '你好 {name}' },
      'en-US': { title: 'Title', hello: 'Hello {name}' },
    },
  },
  {
    name: 'Fragment with static children (inline, no wrapper)',
    page: {
      children: [
        {
          componentName: 'Fragment',
          children: [
            { componentName: 'span', children: 'a' },
            'text',
            { componentName: 'b', children: 'b' },
          ],
        },
      ],
    },
    text: 'atextb',
  },
  {
    name: 'Fragment with an expression child',
    page: {
      state: { name: 'Ada' },
      children: [
        { componentName: 'Fragment', children: expr('this.state.name') },
      ],
    },
    text: 'Ada',
  },
  {
    name: 'Fragment nested in a parent with siblings',
    page: {
      children: [
        {
          componentName: 'div',
          children: [
            { componentName: 'i', children: 'before' },
            {
              componentName: 'Fragment',
              children: [
                { componentName: 'span', children: 'x' },
                { componentName: 'span', children: 'y' },
              ],
            },
            { componentName: 'i', children: 'after' },
          ],
        },
      ],
    },
    text: 'beforexyafter',
  },
  {
    name: 'Fragment with condition',
    page: {
      state: { flag: true },
      children: [
        {
          componentName: 'Fragment',
          condition: false,
          children: [{ componentName: 'span', children: 'literal' }],
        },
        {
          componentName: 'Fragment',
          condition: expr('this.state.flag'),
          children: [
            { componentName: 'span', children: 'shown' },
            { componentName: 'b', children: '!' },
          ],
        },
        {
          componentName: 'Fragment',
          condition: expr('!this.state.flag'),
          children: [{ componentName: 'span', children: 'hidden' }],
        },
        { componentName: 'i', children: 'sibling' },
      ],
    },
    text: 'shown!sibling',
  },
  {
    name: 'Fragment with loop',
    page: {
      state: { list: [{ name: 'a' }, { name: 'b' }] },
      children: [
        {
          componentName: 'Fragment',
          loop: expr('this.state.list'),
          loopArgs: ['row', 'i'],
          children: [
            { componentName: 'span', children: [expr('this.row.name')] },
            { componentName: 'i', children: [expr('this.i')] },
          ],
        },
        {
          componentName: 'Fragment',
          loop: expr('this.state.list'),
          children: [
            { componentName: 'b', children: [expr('this.item.name')] },
          ],
        },
        { componentName: 'i', children: 'sibling' },
      ],
    },
    text: 'a0b1absibling',
  },
  {
    name: 'Text with props.text (component with the text as children)',
    page: {
      state: { n: 1 },
      children: [
        { componentName: 'Text', props: { text: 'hello', className: 't' } },
        {
          componentName: 'Text',
          props: { text: 'over' },
          children: 'ignored',
        },
        { componentName: 'Text', props: { text: expr('this.state.n') } },
      ],
    },
    text: 'helloover',
  },
]

/** HTML without comments, with sorted class names. */
const normalize = (html: string) =>
  html
    .replace(
      / class="([^"]*)"/g,
      (_, names: string) =>
        ` class="${names.split(/\s+/).filter(Boolean).sort().join(' ')}"`,
    )
    .replace(/<!--[\s\S]*?-->/g, '')

/** The stubs as a material package of the code generator. */
const packages = [
  {
    package: 'stubs',
    codegen: {
      exports: {
        ...Object.fromEntries(
          Object.keys(stubs).map((name) => [
            name,
            { package: 'stubs', exportName: name },
          ]),
        ),
        XIcon: {
          package: 'icons',
          exportProp: 'name',
          exportNames: Object.keys(icons),
        },
      },
      styles: [],
      dependencies: {},
    },
  },
]

const AsyncFunction = (async () => {}).constructor as new (
  ...args: string[]
) => (...args: unknown[]) => Promise<void>

/**
 * Loads `entry` of the generated `files` as ES modules: relative imports
 * from the files, `react` and the stubs from this test, CSS ignored.
 */
async function loadModule(files: Record<string, string>, entry: string) {
  const external: Record<string, unknown> = {
    react: React,
    icons,
    'react/jsx-runtime': JsxRuntime,
    stubs,
  }
  const cache = new Map<string, Promise<Record<string, unknown>>>()
  const resolve = (from: string, specifier: string) => {
    const parts = from.split('/').slice(0, -1)
    for (const part of specifier.split('/')) {
      if (part === '..') parts.pop()
      else if (part !== '.') parts.push(part)
    }
    const path = parts.join('/')
    for (const candidate of [path, `${path}.js`, `${path}/index.js`]) {
      if (candidate in files) return candidate
    }
    throw new Error(`Cannot resolve ${specifier} from ${from}`)
  }
  const load = (path: string): Promise<Record<string, unknown>> => {
    let module = cache.get(path)
    if (!module) {
      module = (async () => {
        const exports: Record<string, unknown> = {}
        const { code: js } = await transformWithOxc(files[path], path, {
          lang: 'jsx',
          jsx: { runtime: 'automatic' },
        })
        const { code } = await moduleRunnerTransform(js, null, path, js)
        await new AsyncFunction(
          '__vite_ssr_import__',
          '__vite_ssr_exportName__',
          '__vite_ssr_exports__',
          '__vite_ssr_exportAll__',
          '__vite_ssr_import_meta__',
          code,
        )(
          (specifier: string) => {
            if (specifier in external) return external[specifier]
            if (specifier.endsWith('.css')) return {}
            return load(resolve(path, specifier))
          },
          (name: string, get: () => unknown) =>
            Object.defineProperty(exports, name, { get, enumerable: true }),
          exports,
          (source: Record<string, unknown>) => {
            for (const key of Object.keys(source)) {
              if (key !== 'default' && !(key in exports)) {
                Object.defineProperty(exports, key, {
                  get: () => source[key],
                  enumerable: true,
                })
              }
            }
          },
          {},
        )
        return exports
      })()
      cache.set(path, module)
    }
    return module
  }
  return load(entry)
}

/** Lets requests and their state updates settle. */
const settle = () =>
  act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0))
  })

function mount(element: React.ReactElement) {
  const container = document.createElement('div')
  document.body.appendChild(container)
  const root = createRoot(container)
  return {
    render: () => root.render(element),
    get el() {
      return container.firstElementChild as HTMLElement
    },
    destroy: () => {
      act(() => root.unmount())
      container.remove()
    },
  }
}

describe('React renderer and code generator conformance', () => {
  let cleanups: (() => void)[] = []

  afterEach(() => {
    for (const cleanup of cleanups) cleanup()
    cleanups = []
    calls.length = 0
    vi.unstubAllGlobals()
  })

  for (const fixture of fixtures) {
    it(fixture.name, async () => {
      const fetch = vi.fn(async (url: string) => {
        const body = fixture.fetch?.[String(url)]
        return new Response(JSON.stringify(body ?? {}), {
          status: body ? 200 : 404,
          headers: { 'Content-Type': 'application/json' },
        })
      })
      vi.stubGlobal('fetch', fetch)
      const schema = {
        componentName: 'Page',
        fileName: 'home',
        props: {},
        ...fixture.page,
      }
      const { files, warnings } = await generateProject(
        {
          version: '1.0.0',
          componentsMap: [],
          componentsTree: [schema],
          i18n: fixture.i18n,
        } as never,
        { framework: 'react', packages },
      )
      expect(warnings).toEqual(
        (fixture.warnings ?? []).map((w) => expect.stringMatching(w)),
      )
      const Page = (await loadModule(files, 'src/pages/home.jsx'))
        .default as React.ElementType

      const components = {
        ...stubs,
        XIcon,
        ...Object.fromEntries(
          ['div', 'span', 'i', 'b', 'em'].map((tag) => [tag, native(tag)]),
        ),
      }
      const rendered = mount(
        <Renderer
          schema={schema as never}
          components={components as never}
          locale="zh-CN"
          messages={fixture.i18n ?? {}}
        />,
      )
      cleanups.push(rendered.destroy)
      const generated = mount(<Page />)
      cleanups.push(generated.destroy)
      await act(async () => {
        rendered.render()
        generated.render()
      })
      await settle()

      const html = () => [
        normalize(rendered.el.outerHTML),
        normalize(generated.el.outerHTML),
      ]
      const [before, generatedBefore] = html()
      expect(generatedBefore, files['src/pages/home.jsx']).toBe(before)
      if (fixture.text !== undefined) {
        expect(rendered.el.textContent).toBe(fixture.text)
      }
      // Both sides requested the same
      const requests = fetch.mock.calls.map(([url]) => String(url)).sort()
      expect(requests.filter((_, i) => i % 2)).toEqual(
        requests.filter((_, i) => !(i % 2)),
      )

      for (const selector of fixture.click ?? []) {
        const bySide: unknown[][] = []
        for (const el of [rendered.el, generated.el]) {
          const start = calls.length
          await act(async () => {
            for (const target of el.querySelectorAll<HTMLElement>(selector)) {
              target.click()
            }
          })
          bySide.push(calls.slice(start))
        }
        expect(bySide[1]).toEqual(bySide[0])
        expect(bySide[0].length).toBeGreaterThan(0)
        const [after, generatedAfter] = html()
        expect(generatedAfter, files['src/pages/home.jsx']).toBe(after)
      }
    })
  }
})
