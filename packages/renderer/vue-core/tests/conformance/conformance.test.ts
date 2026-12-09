/**
 * Conformance of the renderer and the code generator: every fixture node is
 * rendered by the renderer (live mode) and by the template the code
 * generator writes for it (compiled with the running Vue's SFC compiler),
 * with the same state, methods and stub components; the HTML (after the
 * same interactions) and the recorded method calls must match.
 */
import { realpathSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { getAdapter } from '@cdlab996/lowcode-vue-core'
import { moduleRunnerTransform } from 'vite'
import { afterEach, describe, expect, it } from 'vitest'
import * as Vue from 'vue'
import { ComponentResolver } from '../../../../tools/code-generator/src/components'
import pageContext from '../../../../tools/code-generator/src/lowcode/index.js?raw'
import { TemplateBuilder } from '../../../../tools/code-generator/src/template'
import type {
  MountedRenderer,
  TestComponentsMap,
} from '../helpers/mount-renderer'
import {
  buildTestComponents,
  h,
  mountRenderer,
  testComponent,
} from '../helpers/mount-renderer'

const isVue2 = Vue.version.startsWith('2.')
const vueVersion = isVue2 ? 2 : 3

/** The SFC compiler of the running Vue version. */
// By the real path: Vitest resolves a bare `vue` to the project's version
const vueDir = realpathSync(
  join(
    dirname(fileURLToPath(import.meta.url)),
    '../../../vue' + vueVersion,
    'node_modules/vue',
  ),
)
const compiler = createRequire(import.meta.url)(
  join(vueDir, 'compiler-sfc/index.js'),
)

/** `src/lowcode/project.js` of the generated project: the fixture messages. */
const project = {
  locale: 'zh-CN',
  messages: {} as Record<string, Record<string, string>>,
  utils: {},
  constants: {},
}

/**
 * `i18n` of the page context generated projects get (`src/lowcode/index.js`
 * as it is copied), run with `project` as its `./project`.
 */
const { i18n } = await (async () => {
  const imports: Record<string, unknown> = {
    vue: Vue,
    './project': project,
    './data-source': { createDataSourceManager: () => ({}) },
  }
  const exports: Record<string, unknown> = {}
  const transformed = await moduleRunnerTransform(
    pageContext,
    null,
    'lowcode/index.js',
    pageContext,
  )
  const AsyncFunction = (async () => {}).constructor as new (
    ...args: string[]
  ) => (...args: unknown[]) => Promise<void>
  await new AsyncFunction(
    '__vite_ssr_import__',
    '__vite_ssr_exportName__',
    '__vite_ssr_exports__',
    transformed!.code,
  )(
    (specifier: string) => imports[specifier],
    (name: string, get: () => unknown) =>
      Object.defineProperty(exports, name, { get, enumerable: true }),
    exports,
  )
  return exports as { i18n: (...args: unknown[]) => string }
})()

/** Calls of the page methods, for both sides. */
const calls: unknown[][] = []
;(globalThis as { conformanceCalls?: unknown[][] }).conformanceCalls = calls

const stubs: TestComponentsMap = {
  div: 'div',
  span: 'span',
  XBox: testComponent({
    name: 'XBox',
    props: ['title'],
    render: ({ props, slots }) =>
      h('section', { class: 'x-box', 'data-title': props.title }, {
        default: () => [
          ...(slots.header ? (slots.header({ label: 'L' }) as object[]) : []),
          ...(slots.default ? (slots.default() as object[]) : []),
        ],
      } as never),
  }),
  XField: testComponent({
    name: 'XField',
    props: ['value', 'modelValue', 'show'],
    model: { prop: 'value', event: 'input' },
    render: ({ props, emit }) =>
      h('button', {
        class: 'x-field',
        'data-value': String(props[isVue2 ? 'value' : 'modelValue']),
        'data-show': String(props.show),
        onClick: () => {
          emit(isVue2 ? 'input' : 'update:modelValue', 'typed')
          emit('update:show', true)
        },
      }),
  }),
  /** Shows the props it gets: one `none` without a value is `undefined`. */
  XProps: testComponent({
    name: 'XProps',
    props: {
      none: { type: null, default: 'default' },
      items: null,
      config: null,
      value: null,
      modelValue: null,
    } as never,
    render: ({ props, slots }) =>
      h('pre', { class: 'x-props' }, {
        default: () => [
          JSON.stringify({ ...props }),
          ...(slots.default ? (slots.default() as object[]) : []),
        ],
      } as never),
  }),
  Text: testComponent({
    name: 'Text',
    props: ['text'],
    render: ({ props, slots }) =>
      h('p', { class: 'x-text', 'data-text': props.text }, {
        default: () => (slots.default ? slots.default() : []),
      } as never),
  }),
  XButton: testComponent({
    name: 'XButton',
    render: ({ emit, slots }) =>
      h('button', { class: 'x-button', onClick: () => emit('press', 'p1') }, {
        default: () => (slots.default ? slots.default() : []),
      } as never),
  }),
}

/** Exports of `icons`; `XIcon` shows the one its `name` names. */
const icon = (className: string) =>
  testComponent({
    name: className,
    props: ['title'],
    render: ({ props, emit }) =>
      h('i', {
        class: className,
        'data-title': props.title,
        onClick: () => emit('press', className),
      }),
  })
const icons: TestComponentsMap = { Star: icon('star'), Sun: icon('sun') }
const XIcon = testComponent({
  name: 'XIcon',
  props: ['name', 'title'],
  render: ({ props, emit }) =>
    props.name in icons
      ? h('i', {
          class: String(props.name).toLowerCase(),
          'data-title': props.title,
          onClick: () => emit('press', String(props.name).toLowerCase()),
        })
      : h('i', { class: 'none' }),
})

/** The material of the test components; the other tags are native. */
const packages = [
  {
    package: 'stubs',
    codegen: {
      exports: {
        ...Object.fromEntries(
          Object.keys(stubs)
            .filter((name) => typeof stubs[name] === 'object')
            .map((name) => [name, { package: 'stubs', exportName: name }]),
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

interface Fixture {
  name: string
  node: Record<string, unknown>
  state?: Record<string, unknown>
  methods?: Record<string, string>
  /** Elements clicked, in order, before comparing again. */
  click?: string[]
  /** Vue versions the fixture applies to. */
  vue?: (2 | 3)[]
  /** Root schema holding the node (default `Page`). */
  root?: 'Block'
  /** Messages by locale; the page locale is `zh-CN`. */
  i18n?: Record<string, Record<string, string>>
  /** Also compares the raw text, whitespace included. */
  exact?: boolean
}

const expr = (value: string) => ({ type: 'JSExpression', value })
const fn = (value: string) => ({ type: 'JSFunction', value })
const record =
  'function () { globalThis.conformanceCalls.push(Array.from(arguments)) }'

const fixtures: Fixture[] = [
  {
    name: 'native elements',
    node: {
      componentName: 'div',
      children: [
        ...['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p'].map((tag) => ({
          componentName: tag,
          props: { children: `text of ${tag}`, className: 'x' },
        })),
        { componentName: 'img', props: { src: '/i.png', alt: 'An image' } },
        {
          componentName: 'a',
          props: { href: expr('this.url'), target: '_blank' },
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
    state: { url: '/bound' },
  },
  {
    name: 'HtmlContent',
    node: {
      componentName: 'div',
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
        { componentName: 'HtmlContent', props: { html: expr('this.html') } },
        {
          componentName: 'HtmlContent',
          props: { html: expr('item') },
          loop: ['<i>1</i>', '<i>2</i>'],
        },
        { componentName: 'HtmlContent', props: {} },
        {
          componentName: 'HtmlContent',
          props: {
            html: 'safe',
            sandbox: 'allow-scripts allow-same-origin',
            SandBox: 'allow-scripts',
            src: 'https://evil.test/',
            srcdoc: 'evil',
            srcDoc: 'evil',
            SRCDOC: 'evil',
            '.srcdoc': 'evil',
            '^sandbox': 'allow-scripts',
            innerHTML: 'evil',
            'v-html': 'evil',
            attrs: { sandbox: 'allow-scripts', srcdoc: 'evil' },
            domProps: { srcdoc: 'evil', innerHTML: 'evil' },
            onLoad: 'globalThis.evil = 1',
            children: 'evil',
          },
        },
      ],
    },
    state: { html: '<b>{{ bound }}</b>' },
  },
  {
    name: 'a component whose library export a prop names',
    node: {
      componentName: 'div',
      children: [
        {
          componentName: 'XIcon',
          props: {
            name: 'Star',
            onPress: fn(
              'function(){return this.onPress.apply(this,Array.prototype.slice.call(arguments).concat([{ "k": 1 }])) }',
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
          loop: expr('this.list'),
          props: { name: 'Star', title: expr('this.item') },
        },
        {
          componentName: 'XIcon',
          condition: expr('this.on'),
          props: { name: 'Sun' },
        },
      ],
    },
    state: { list: ['a', 'b'], on: false },
    methods: { onPress: record },
    click: ['.star'],
  },
  {
    name: 'null props',
    node: {
      componentName: 'div',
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
        { componentName: 'XProps', props: { 'v-model': null } },
        { componentName: 'XProps', props: { none: expr('this.none') } },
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
          children: ['x'],
        },
        {
          componentName: 'span',
          props: { style: { color: null, width: '1px' } },
          children: ['x'],
        },
        {
          componentName: 'XBox',
          props: { title: null, header: null, default: null },
          children: ['x'],
        },
        {
          componentName: 'XBox',
          props: { header: { type: 'JSSlot', value: null } },
          children: ['x'],
        },
        { componentName: 'XButton', props: { onPress: null }, children: ['x'] },
        { componentName: 'HtmlContent', props: { html: null, title: null } },
      ],
    },
    state: { none: null },
    click: ['span', '.x-button'],
  },
  {
    name: 'null condition, loop and loop arguments (as if unset)',
    node: {
      componentName: 'div',
      children: [
        { componentName: 'span', condition: null, children: ['shown'] },
        { componentName: 'span', loop: null, children: ['once'] },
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
          children: [{ componentName: 'i', children: ['x'] }],
        },
        { componentName: 'span', children: null },
      ],
    },
  },
  {
    name: 'text and expressions',
    node: { componentName: 'div', children: ['Hello', expr('this.name')] },
    state: { name: 'Ada' },
  },
  {
    name: 'text with a trailing space before an expression',
    node: { componentName: 'div', children: ['Hello ', expr('this.name')] },
    state: { name: 'Ada' },
    exact: true,
  },
  {
    name: 'text with a leading space after an expression',
    node: { componentName: 'div', children: [expr('this.name'), ' world'] },
    state: { name: 'Ada' },
    exact: true,
  },
  {
    name: 'texts with spaces around an expression',
    node: { componentName: 'div', children: ['a ', expr('this.name'), ' b'] },
    state: { name: 'Ada' },
    exact: true,
  },
  {
    name: 'text with inner multiple spaces',
    node: { componentName: 'div', children: ['a   b'] },
    exact: true,
  },
  {
    name: 'spaced text with markup and mustache characters',
    node: { componentName: 'div', children: [' a<b> {{ c }} & d '] },
    exact: true,
  },
  {
    name: 'a whitespace-only text between two elements',
    node: {
      componentName: 'div',
      children: [
        { componentName: 'span', children: 'a' },
        ' ',
        { componentName: 'span', children: 'b' },
      ],
    },
    exact: true,
  },
  {
    name: 'Fragment children inline among siblings',
    node: {
      componentName: 'div',
      children: [
        { componentName: 'span', children: 'before' },
        {
          componentName: 'Fragment',
          children: [
            { componentName: 'span', children: 'a' },
            { componentName: 'span', children: 'b' },
          ],
        },
        { componentName: 'span', children: 'after' },
      ],
    },
  },
  {
    name: 'Fragment with an expression child',
    node: {
      componentName: 'div',
      children: [
        'Hello',
        {
          componentName: 'Fragment',
          children: [
            expr('this.name'),
            { componentName: 'span', children: '!' },
          ],
        },
      ],
    },
    state: { name: 'Ada' },
  },
  {
    name: 'Fragment with a condition',
    node: {
      componentName: 'div',
      children: [
        {
          componentName: 'Fragment',
          condition: expr('this.flag'),
          children: [{ componentName: 'span', children: 'shown' }],
        },
        {
          componentName: 'Fragment',
          condition: expr('!this.flag'),
          children: [{ componentName: 'span', children: 'hidden' }],
        },
        { componentName: 'span', children: 'sibling' },
      ],
    },
    state: { flag: true },
  },
  {
    name: 'Fragment with condition',
    node: {
      componentName: 'div',
      children: [
        {
          componentName: 'Fragment',
          condition: false,
          children: [{ componentName: 'span', children: 'literal' }],
        },
        {
          componentName: 'Fragment',
          condition: expr('this.flag'),
          children: [
            { componentName: 'span', children: 'shown' },
            { componentName: 'span', children: '!' },
          ],
        },
        {
          componentName: 'Fragment',
          condition: expr('!this.flag'),
          children: [{ componentName: 'span', children: 'hidden' }],
        },
        { componentName: 'div', children: 'sibling' },
      ],
    },
    state: { flag: true },
  },
  {
    name: 'Fragment with a loop (children once per item)',
    node: {
      componentName: 'div',
      children: [
        {
          componentName: 'Fragment',
          loop: expr('this.list'),
          loopArgs: ['row', 'i'],
          children: [
            { componentName: 'span', children: [expr('row.name')] },
            { componentName: 'div', children: [expr('i')] },
          ],
        },
        { componentName: 'span', children: 'sibling' },
      ],
    },
    state: { list: [{ name: 'a' }, { name: 'b' }] },
  },
  {
    name: 'Fragment with a condition and a loop',
    node: {
      componentName: 'div',
      children: [
        {
          componentName: 'Fragment',
          condition: expr('this.flag'),
          loop: expr('this.list'),
          children: [{ componentName: 'span', children: [expr('item')] }],
        },
        {
          componentName: 'Fragment',
          condition: expr('!this.flag'),
          loop: expr('this.list'),
          children: [{ componentName: 'div', children: [expr('item')] }],
        },
      ],
    },
    state: { flag: true, list: [1, 2] },
  },
  {
    name: 'Fragment with a non-array loop (renders nothing)',
    node: {
      componentName: 'div',
      children: [
        {
          componentName: 'Fragment',
          loop: expr('this.n'),
          children: [{ componentName: 'span', children: [expr('item')] }],
        },
        { componentName: 'span', children: 'sibling' },
      ],
    },
    state: { n: 3 },
  },
  {
    name: 'Fragment as the only content of a slot (inline, no wrapper)',
    node: {
      componentName: 'XBox',
      props: {
        header: {
          type: 'JSSlot',
          params: ['scope'],
          value: [
            {
              componentName: 'Fragment',
              children: [
                { componentName: 'span', children: [expr('scope.label')] },
                { componentName: 'span', children: 'h' },
              ],
            },
          ],
        },
      },
    },
  },
  {
    name: 'Fragment as a Block root (Vue 2: inside the Block <div>)',
    root: 'Block',
    node: {
      componentName: 'Fragment',
      children: [
        { componentName: 'span', children: [expr('this.name')] },
        { componentName: 'span', children: 'b' },
      ],
    },
    state: { name: 'Ada' },
  },
  {
    name: 'looped Fragment as a Block root (Vue 2: inside the Block <div>)',
    root: 'Block',
    node: {
      componentName: 'Fragment',
      loop: expr('this.list'),
      children: [{ componentName: 'span', children: [expr('item')] }],
    },
    state: { list: [1, 2] },
  },
  {
    name: 'Text with props.text (prop, no renderer rule on Vue)',
    node: {
      componentName: 'div',
      children: [
        { componentName: 'Text', props: { text: 'hello' } },
        { componentName: 'Text', props: { text: 'over' }, children: 'kept' },
      ],
    },
  },
  {
    name: 'conditions',
    node: {
      componentName: 'div',
      children: [
        { componentName: 'span', condition: true, children: 'shown' },
        { componentName: 'span', condition: false, children: 'hidden' },
        {
          componentName: 'span',
          condition: expr('this.flag'),
          children: 'flag',
        },
        {
          componentName: 'span',
          condition: expr('!this.flag'),
          children: 'not',
        },
      ],
    },
    state: { flag: true },
  },
  {
    name: 'loops with named arguments',
    node: {
      componentName: 'div',
      children: [
        {
          componentName: 'span',
          loop: expr('this.list'),
          loopArgs: ['row', 'i'],
          children: [expr('row.name'), expr('i')],
        },
      ],
    },
    state: { list: [{ name: 'a' }, { name: 'b' }] },
  },
  {
    name: 'a condition with a loop (false for every item)',
    node: {
      componentName: 'div',
      children: [
        {
          componentName: 'span',
          condition: expr('this.flag'),
          loop: expr('this.list'),
          children: [expr('item')],
        },
      ],
    },
    state: { flag: false, list: [1, 2] },
  },
  {
    name: 'a condition reading the item of its loop',
    node: {
      componentName: 'div',
      children: [
        {
          componentName: 'span',
          condition: expr('this.item.on'),
          loop: expr('this.list'),
          children: [expr('this.index + this.item.name')],
        },
        {
          componentName: 'Fragment',
          condition: expr('row.on'),
          loop: expr('this.list'),
          loopArgs: ['row', 'i'],
          children: [{ componentName: 'div', children: [expr('row.name')] }],
        },
      ],
    },
    state: {
      list: [
        { name: 'a', on: true },
        { name: 'b', on: false },
        { name: 'c', on: true },
      ],
    },
  },
  {
    name: 'a loop evaluating to a number (renders nothing)',
    node: {
      componentName: 'div',
      children: [
        {
          componentName: 'span',
          loop: expr('this.n'),
          children: [expr('item')],
        },
        { componentName: 'div', children: 'sibling' },
      ],
    },
    state: { n: 3, obj: { a: 1, b: 2 }, str: 'ab', none: null },
  },
  {
    name: 'a loop evaluating to a plain object (renders nothing)',
    node: {
      componentName: 'div',
      children: [
        {
          componentName: 'span',
          loop: expr('this.obj'),
          children: [expr('item')],
        },
        { componentName: 'div', children: 'sibling' },
      ],
    },
    state: { n: 3, obj: { a: 1, b: 2 }, str: 'ab', none: null },
  },
  {
    name: 'a loop evaluating to a string (renders nothing)',
    node: {
      componentName: 'div',
      children: [
        {
          componentName: 'span',
          loop: expr('this.str'),
          children: [expr('item')],
        },
        { componentName: 'div', children: 'sibling' },
      ],
    },
    state: { n: 3, obj: { a: 1, b: 2 }, str: 'ab', none: null },
  },
  {
    name: 'a loop evaluating to null (renders nothing)',
    node: {
      componentName: 'div',
      children: [
        {
          componentName: 'span',
          loop: expr('this.none'),
          children: [expr('item')],
        },
        { componentName: 'div', children: 'sibling' },
      ],
    },
    state: { n: 3, obj: { a: 1, b: 2 }, str: 'ab', none: null },
  },
  {
    name: 'a literal non-array loop (renders nothing)',
    node: {
      componentName: 'div',
      children: [
        { componentName: 'span', loop: 3, children: [expr('item')] },
        { componentName: 'div', children: 'sibling' },
      ],
    },
  },
  {
    name: 'a falsy literal loop 0 (renders once)',
    node: {
      componentName: 'div',
      children: [
        { componentName: 'span', loop: 0, children: 'once' },
        { componentName: 'div', children: 'sibling' },
      ],
    },
  },
  {
    name: 'a falsy literal loop false (renders once)',
    node: {
      componentName: 'div',
      children: [
        { componentName: 'span', loop: false, children: 'once' },
        { componentName: 'div', children: 'sibling' },
      ],
    },
  },
  {
    name: 'a falsy literal loop of an empty string (renders once)',
    node: {
      componentName: 'div',
      children: [
        { componentName: 'span', loop: '', children: 'once' },
        { componentName: 'div', children: 'sibling' },
      ],
    },
  },
  {
    name: 'a falsy literal loop null (renders once)',
    node: {
      componentName: 'div',
      children: [
        { componentName: 'span', loop: null, children: 'once' },
        { componentName: 'div', children: 'sibling' },
      ],
    },
  },
  {
    name: 'a falsy literal loop undefined (renders once)',
    node: {
      componentName: 'div',
      children: [
        { componentName: 'span', loop: undefined, children: 'once' },
        { componentName: 'div', children: 'sibling' },
      ],
    },
  },
  {
    name: 'named slots with params and default children',
    node: {
      componentName: 'XBox',
      props: {
        title: 'T',
        header: {
          type: 'JSSlot',
          params: ['scope'],
          value: [{ componentName: 'span', children: [expr('scope.label')] }],
        },
        footer: { type: 'JSSlot' },
      },
      children: [{ componentName: 'span', children: 'body' }],
    },
  },
  {
    name: 'a children prop overriding the node children',
    node: {
      componentName: 'div',
      props: { children: 'from prop' },
      children: 'from node',
    },
  },
  {
    name: 'a children slot as the default slot',
    node: {
      componentName: 'XBox',
      props: {
        children: {
          type: 'JSSlot',
          value: [{ componentName: 'span', children: 'slot' }],
        },
      },
    },
  },
  {
    name: 'className, style and bound props',
    node: {
      componentName: 'XBox',
      props: {
        className: 'a b',
        style: { color: 'red' },
        title: expr('this.title'),
      },
    },
    state: { title: 'bound' },
  },
  {
    name: 'v-model with an expression and a literal',
    node: {
      componentName: 'div',
      children: [
        {
          componentName: 'XField',
          props: { 'v-model': expr('this.text') },
        },
        { componentName: 'XField', props: { 'v-model': 'literal' } },
        { componentName: 'span', children: [expr('this.text')] },
      ],
    },
    state: { text: 'initial' },
    click: ['.x-field'],
  },
  {
    name: 'v-model:show',
    node: {
      componentName: 'div',
      children: [
        {
          componentName: 'XField',
          props: { 'v-model:show': expr('this.open') },
        },
        { componentName: 'span', children: [expr('String(this.open)')] },
      ],
    },
    state: { open: false },
    click: ['.x-field'],
  },
  {
    name: 'onUpdateXxx handlers',
    node: {
      componentName: 'XField',
      props: {
        show: expr('this.open'),
        onUpdateShow: fn('function (value) { this.open = value }'),
      },
    },
    state: { open: false },
    click: ['.x-field'],
  },
  {
    name: 'events bound to methods with extra params',
    node: {
      componentName: 'XButton',
      props: {
        onPress: fn(
          'function(){return this.onPress.apply(this,Array.prototype.slice.call(arguments).concat([{ "k": 1 }])) }',
        ),
      },
      children: 'Go',
    },
    methods: { onPress: record },
    click: ['.x-button'],
  },
  {
    // The renderer resolves no `{ type: 'i18n' }` values; the generated
    // template calls `i18n(...)` for them, so call it the same way here
    name: 'i18n in props and children',
    node: {
      componentName: 'div',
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
    i18n: { 'zh-CN': { title: '标题', hello: '你好 {name}' } },
  },
  {
    name: 'i18n in slot content',
    node: {
      componentName: 'XBox',
      props: {
        header: {
          type: 'JSSlot',
          params: ['scope'],
          value: [
            {
              componentName: 'span',
              props: { title: { type: 'i18n', key: 'title' } },
              children: [
                { type: 'i18n', key: 'hello', params: { name: 'Ada' } },
              ],
            },
            { type: 'i18n', key: 'title' },
          ],
        },
      },
      children: [{ type: 'i18n', key: 'hello', params: { name: 'Bob' } }],
    },
    i18n: { 'zh-CN': { title: '标题', hello: '你好 {name}' } },
    exact: true,
  },
  {
    name: 'i18n in looped nodes',
    node: {
      componentName: 'div',
      children: [
        {
          componentName: 'span',
          loop: [
            { type: 'i18n', key: 'title' },
            { type: 'i18n', key: 'hello', params: { name: 'Ada' } },
          ],
          props: { title: { type: 'i18n', key: 'title' } },
          children: [
            expr('this.item'),
            { type: 'i18n', key: 'hello', params: { name: 'Bob' } },
          ],
        },
      ],
    },
    i18n: { 'zh-CN': { title: '标题', hello: '你好 {name}' } },
  },
]

/**
 * HTML without comments and formatting whitespace, with sorted class names
 * (Vue 2 orders static and bound classes differently).
 */
const normalize = (html: string) =>
  html
    .replace(
      / class="([^"]*)"/g,
      (_, names: string) =>
        ` class="${names.split(/\s+/).filter(Boolean).sort().join(' ')}"`,
    )
    // Vue 3 templates write a null class as an empty one
    .replace(/ class=""/g, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/>\s+</g, '><')
    .replace(/\s+/g, ' ')
    .replace(/>\s/g, '>')
    .replace(/\s</g, '<')
    .trim()

function compileGenerated(template: string) {
  const { code, errors } = compiler.compileTemplate({
    source: template,
    filename: 'conformance.vue',
    id: 'conformance',
  })
  if (errors?.length) throw new Error(errors.map(String).join('\n'))
  if (isVue2) {
    return new Function(`${code}\nreturn { render, staticRenderFns }`)()
  }
  const body = code
    .replace(
      /^import \{([^}]*)\} from "vue"$/m,
      (_: string, names: string) =>
        `const {${names.replace(/ as /g, ': ')}} = Vue`,
    )
    .replace('export function render', 'function render')
  return { render: new Function('Vue', `${body}\nreturn render`)(Vue) }
}

/** Mounts the generated template of `fixture` with the same state and methods. */
function mountGenerated(fixture: Fixture) {
  // The test components are imported, the other tags are native
  const builder = new TemplateBuilder(
    new ComponentResolver(packages, [], new Map()),
    vueVersion,
    (message) => {
      throw new Error(message)
    },
  )
  const result = builder.root({
    componentName: fixture.root ?? 'Page',
    children: [fixture.node],
  })
  const template = result.template.replace(/^<template>\n|\n<\/template>$/g, '')
  const compiled = compileGenerated(template)
  const methods = Object.fromEntries(
    Object.entries(fixture.methods ?? {}).map(([name, code]) => [
      name,
      new Function(`return (${code})`)(),
    ]),
  )
  const testComponents = buildTestComponents({ ...stubs, ...icons })
  // Registered under the generated tags (aliases of reserved tag names)
  const components = Object.fromEntries(
    [...result.components].map(([tag, { importFrom }]) => [
      tag,
      testComponents[importFrom!.imported],
    ]),
  )
  const component = Vue.defineComponent({
    components,
    data: () => JSON.parse(JSON.stringify(fixture.state ?? {})),
    methods: { i18n, ...methods },
    ...compiled,
  } as never)
  const container = document.createElement('div')
  const host = document.createElement('div')
  container.appendChild(host)
  document.body.appendChild(container)
  const app = getAdapter().mount(component as never, {}, host)
  const root = () =>
    (container.firstElementChild === host
      ? host.firstElementChild
      : container.firstElementChild) as HTMLElement
  return {
    template,
    get el() {
      return root()
    },
    destroy: () => {
      app.unmount()
      container.remove()
    },
  }
}

describe(`renderer and code generator conformance (Vue ${vueVersion})`, () => {
  let cleanups: (() => void)[] = []

  afterEach(() => {
    for (const cleanup of cleanups) cleanup()
    cleanups = []
    calls.length = 0
  })

  for (const fixture of fixtures) {
    if (fixture.vue && !fixture.vue.includes(vueVersion)) continue
    it(fixture.name, async () => {
      const rendered: MountedRenderer = await mountRenderer({
        schema: {
          componentName: fixture.root ?? 'Page',
          id: 'page',
          state: fixture.state ?? {},
          methods: Object.fromEntries(
            Object.entries(fixture.methods ?? {}).map(([name, code]) => [
              name,
              fn(code),
            ]),
          ),
          children: [fixture.node],
        },
        components: { ...stubs, XIcon },
        locale: project.locale,
        messages: fixture.i18n ?? {},
      })
      cleanups.push(rendered.destroy)
      for (const locale of Object.keys(project.messages)) {
        delete project.messages[locale]
      }
      Object.assign(project.messages, fixture.i18n)
      const generated = mountGenerated(fixture)
      cleanups.push(generated.destroy)
      await Vue.nextTick()

      // Every root node: a Block may have several (Vue 3)
      const html = () => [
        normalize(rendered.el.parentElement!.innerHTML),
        normalize(generated.el.parentElement!.innerHTML),
      ]
      const [before, generatedBefore] = html()
      expect(generatedBefore, generated.template).toBe(before)
      if (fixture.exact) {
        expect(generated.el.textContent, generated.template).toBe(
          rendered.el.textContent,
        )
      }

      for (const selector of fixture.click ?? []) {
        const byRenderer: unknown[][] = []
        for (const el of [rendered.el, generated.el]) {
          const start = calls.length
          for (const target of el.querySelectorAll<HTMLElement>(selector)) {
            target.click()
          }
          await Vue.nextTick()
          byRenderer.push(calls.slice(start))
        }
        expect(byRenderer[1]).toEqual(byRenderer[0])
        const [after, generatedAfter] = html()
        expect(generatedAfter, generated.template).toBe(after)
      }
    })
  }
})
