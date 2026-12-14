/**
 * Schemas every adapter renders alike. The stub components are written
 * once, as element trees, and each adapter builds them in its framework;
 * the HTML is compared after `normalize`, before and after each click.
 */
import type { RootSchema } from '../../src'

/** An element of a stub: a tag, attributes, handlers and content. */
export interface StubElement {
  tag: string
  attrs?: Record<string, unknown>
  on?: Record<string, () => void>
  children?: StubContent[]
}

/** The content of a slot, as rendered by the adapter. */
export interface SlotContent {
  slot: string
  args: unknown[]
}

export type StubContent = string | StubElement | SlotContent

export interface StubContext {
  props: Record<string, any>
  /** The content of a slot, called with slot arguments. */
  slot(name: string, ...args: unknown[]): SlotContent
  /** Calls the `on<Event>` handler prop. */
  emit(event: string, ...args: unknown[]): void
}

export interface Stub {
  props: string[]
  render(ctx: StubContext): StubElement
}

export const stubs: Record<string, Stub> = {
  XBox: {
    props: ['title'],
    render: ({ props, slot }) => ({
      tag: 'section',
      attrs: { class: 'x-box', 'data-title': props.title },
      children: [slot('header', { label: 'L' }), slot('default')],
    }),
  },
  XButton: {
    props: ['label'],
    render: ({ props, slot, emit }) => ({
      tag: 'button',
      attrs: { class: 'x-button' },
      on: { click: () => emit('press', 'p1') },
      children: [String(props.label ?? ''), slot('default')],
    }),
  },
  XList: {
    props: ['items'],
    render: ({ props, slot }) => ({
      tag: 'ul',
      children: (props.items ?? []).map((item: unknown, i: number) => ({
        tag: 'li',
        children: [slot('renderItem', item, i)],
      })),
    }),
  },
  /** Calls the `render` function of each column, a slot in a prop value. */
  XTable: {
    props: ['columns', 'rows'],
    render: ({ props }) => ({
      tag: 'table',
      children: (props.rows ?? []).map((row: unknown) => ({
        tag: 'tr',
        children: (props.columns ?? []).map(
          (column: { render?: (row: unknown) => unknown }) => ({
            tag: 'td',
            children: [column.render ? (column.render(row) as never) : ''],
          }),
        ),
      })),
    }),
  },
}

const expr = (value: string) => ({ type: 'JSExpression', value })
const fn = (value: string) => ({ type: 'JSFunction', value })

export interface Fixture {
  name: string
  /** The root schema: a `Page` with `children`. */
  schema: RootSchema & { componentName: string; children: unknown[] }
  /** Messages of the app; its locale is `zh-CN`. */
  messages?: Record<string, Record<string, string>>
  /** Selectors clicked in order; `html` has one entry more. */
  click?: string[]
  /** The normalized HTML of the page's content, first and after each click. */
  html: string[]
}

const page = (
  children: unknown[],
  root: Omit<RootSchema, 'componentName'> = {},
): Fixture['schema'] => ({ componentName: 'Page', ...root, children })

export const fixtures: Fixture[] = [
  {
    name: 'native elements, text and expressions',
    schema: page(
      [
        {
          componentName: 'a',
          props: { href: expr('this.state.url'), className: 'link' },
          children: ['Hello ', expr('this.state.name'), '!'],
        },
        { componentName: 'p', props: { children: 'from the prop' } },
        {
          componentName: 'img',
          props: { src: '/i.png', style: { width: '10px' } },
        },
      ],
      { state: { url: '/u', name: 'Ada' } },
    ),
    html: [
      '<a class="link" href="/u">Hello Ada!</a><p>from the prop</p><img src="/i.png" style="width: 10px;"></img>',
    ],
  },
  {
    name: 'loop and condition, with loop arguments',
    schema: page(
      [
        {
          componentName: 'span',
          loop: expr('this.state.list'),
          loopArgs: ['row', 'i'],
          condition: expr("row !== 'b'"),
          children: [expr('this.row'), expr('i')],
        },
        {
          componentName: 'i',
          condition: expr('this.state.on'),
          children: 'on',
        },
        {
          componentName: 'i',
          loop: expr('this.state.none'),
          children: 'never',
        },
      ],
      { state: { list: ['a', 'b', 'c'], on: false, none: null } },
    ),
    html: ['<span>a0</span><span>c2</span>'],
  },
  {
    name: 'events change the state',
    schema: page(
      [
        {
          componentName: 'XButton',
          props: {
            label: expr('this.state.count'),
            onPress: fn('function (v) { this.add(v) }'),
          },
        },
        {
          componentName: 'button',
          props: {
            className: 'reset',
            onClick: fn('function () { this.state.count = 0 }'),
          },
          children: 'reset',
        },
      ],
      {
        state: { count: 1, last: '' },
        methods: {
          add: fn(
            'function (v) { this.setState({ count: this.state.count + 1, last: v }) }',
          ),
        },
      },
    ),
    click: ['.x-button', '.x-button', '.reset'],
    html: [
      '<button class="x-button">1</button><button class="reset">reset</button>',
      '<button class="x-button">2</button><button class="reset">reset</button>',
      '<button class="x-button">3</button><button class="reset">reset</button>',
      '<button class="x-button">0</button><button class="reset">reset</button>',
    ],
  },
  {
    name: 'computed values and watchers',
    schema: page(
      [
        {
          componentName: 'button',
          props: {
            className: 'more',
            onClick: fn('function () { this.state.n++ }'),
          },
          children: [expr('this.double'), ' ', expr('this.state.seen')],
        },
      ],
      {
        state: { n: 1, seen: '' },
        computed: { double: fn('function () { return this.state.n * 2 }') },
        watch: [
          {
            source: fn('function () { return this.double }'),
            handler: fn(
              'function (value, old) { this.state.seen = old + ">" + value }',
            ),
          },
        ],
      },
    ),
    click: ['.more', '.more'],
    html: [
      '<button class="more">2 </button>',
      '<button class="more">4 2&gt;4</button>',
      '<button class="more">6 4&gt;6</button>',
    ],
  },
  {
    name: 'loop items bind their handlers',
    schema: page(
      [
        {
          componentName: 'button',
          loop: expr('this.state.list'),
          props: {
            className: expr("'pick-' + this.item"),
            onClick: fn('function () { this.setState({ picked: this.item }) }'),
          },
          children: expr('this.item'),
        },
        { componentName: 'b', children: expr('this.state.picked') },
      ],
      { state: { list: ['a', 'b'], picked: '' } },
    ),
    click: ['.pick-b'],
    html: [
      '<button class="pick-a">a</button><button class="pick-b">b</button><b></b>',
      '<button class="pick-a">a</button><button class="pick-b">b</button><b>b</b>',
    ],
  },
  {
    name: 'named, default and scoped slots',
    schema: page([
      {
        componentName: 'XBox',
        props: {
          title: 'T',
          header: {
            type: 'JSSlot',
            params: ['scope'],
            value: [{ componentName: 'i', children: expr('this.scope.label') }],
          },
        },
        children: [{ componentName: 'p', children: 'body' }],
      },
      {
        componentName: 'XBox',
        props: {
          children: { type: 'JSSlot', value: ['from the slot'] },
          header: { type: 'JSSlot', value: null },
        },
      },
    ]),
    html: [
      '<section class="x-box" data-title="T"><i>L</i><p>body</p></section><section class="x-box">from the slot</section>',
    ],
  },
  {
    name: 'a scoped slot called per item',
    schema: page(
      [
        {
          componentName: 'XList',
          props: {
            items: expr('this.state.items'),
            renderItem: {
              type: 'JSSlot',
              params: ['item', 'index'],
              value: [
                {
                  componentName: 'b',
                  children: [expr('this.index'), ':', expr('this.item')],
                },
              ],
            },
          },
        },
      ],
      { state: { items: ['x', 'y'] } },
    ),
    html: ['<ul><li><b>0:x</b></li><li><b>1:y</b></li></ul>'],
  },
  {
    name: 'a slot nested in a prop value',
    schema: page(
      [
        {
          componentName: 'XTable',
          props: {
            rows: expr('this.state.rows'),
            columns: [
              {
                render: {
                  type: 'JSSlot',
                  params: ['row'],
                  value: [{ componentName: 'i', children: expr('this.row') }],
                },
              },
            ],
          },
        },
      ],
      { state: { rows: ['r1', 'r2'] } },
    ),
    html: [
      '<table><tr><td><i>r1</i></td></tr><tr><td><i>r2</i></td></tr></table>',
    ],
  },
  {
    name: 'Fragment children inline',
    schema: page([
      { componentName: 'span', children: 'before' },
      {
        componentName: 'Fragment',
        loop: [1, 2],
        children: [{ componentName: 'i', children: expr('this.item') }],
      },
    ]),
    html: ['<span>before</span><i>1</i><i>2</i>'],
  },
  {
    name: 'i18n texts and props',
    schema: page(
      [
        {
          componentName: 'p',
          props: { title: { type: 'i18n', key: 'hi', params: { name: 'B' } } },
          children: [
            {
              type: 'i18n',
              key: 'hi',
              params: { name: expr('this.state.name') },
            },
            ' ',
            expr("this.i18n('hi', { name: this.currentLocale })"),
          ],
        },
      ],
      { state: { name: 'A' } },
    ),
    messages: { 'zh-CN': { hi: '你好 {name}' } },
    html: ['<p title="你好 B">你好 A 你好 zh-CN</p>'],
  },
  {
    name: 'an unknown component',
    schema: page([
      { componentName: 'Missing' },
      {
        componentName: 'Missing',
        children: [{ componentName: 'p', children: 'kept' }],
      },
    ]),
    html: [
      '<div>component not found: Missing</div>' +
        '<div>component not found: Missing<p>kept</p></div>',
    ],
  },
]
