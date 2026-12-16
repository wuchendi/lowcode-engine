/**
 * What every registered setter has to do, on the real engine: show the value
 * of its field, change it, clear it, and stand for several nodes.
 */
import type { Designer } from '@cdlab996/lowcode-designer'
import { globalLocale } from '@cdlab996/lowcode-engine-core'
import { designerSymbol } from '@cdlab996/lowcode-shell'
import { cleanup, fireEvent, render } from '@testing-library/react'
import { act } from 'react'
import { SettingsPane } from '../../workbench/src/components/settings/settings-pane'
import { createEngine, EngineContext } from '../src'

// Replaced by the engine's build
vi.hoisted(() => Object.assign(globalThis, { VERSION_PLACEHOLDER: 'test' }))

vi.mock(
  '../../../plugins/setters/node_modules/@cdlab996/lowcode-plugin-base-monaco-editor',
  () => ({
    default: (props: { value: string; onChange(value: string): void }) => (
      <textarea
        className="monaco"
        defaultValue={props.value}
        onChange={(e) => props.onChange(e.target.value)}
      />
    ),
  }),
)

const { SettersPlugin } = await import('../../../plugins/setters/src/index')

const engine = createEngine({
  container: document.createElement('div'),
  plugins: [SettersPlugin],
})

// The first render loads antd's styles, slow on a busy machine
vi.setConfig({ testTimeout: 60_000 })

let designer: Designer
let nodes: any[]
let container: HTMLElement

const wait = (ms = 30) =>
  act(async () => void (await new Promise((r) => setTimeout(r, ms))))
const $ = (selector: string) => {
  const element = document.querySelector<HTMLElement>(selector)
  if (!element) throw new Error(`no ${selector}`)
  return element
}
const input = (index = 0) =>
  container.querySelectorAll<HTMLInputElement>('input, textarea')[index]!
async function type(text: string, element: Element = input()) {
  fireEvent.change(element, { target: { value: text } })
  await wait()
}
async function click(element: Element) {
  fireEvent.mouseDown(element)
  fireEvent.mouseUp(element)
  fireEvent.click(element)
  await wait()
}
/** Types into a picker and confirms */
async function pick(...texts: string[]) {
  for (const [i, text] of texts.entries()) {
    await click(input(i))
    await type(text, input(i))
    fireEvent.keyDown(input(i), { key: 'Enter', code: 'Enter' })
    await wait()
  }
}
async function choose(title: string) {
  await click($('.lc-field .ant-select'))
  await click($(`.ant-select-item-option[title="${title}"]`))
}
/** Edits the value in the open dialog of a code editor */
async function editCode(text: string) {
  await type(text, $('textarea.monaco'))
  await click($('.ant-modal-footer .ant-btn-primary'))
}

const options = [
  { title: 'One', value: 'one' },
  { title: 'Two', value: 'two' },
]
const fn = (name: string) => ({
  type: 'JSFunction',
  value: `function(){ return this.${name}.apply(this,Array.prototype.slice.call(arguments).concat([])) }`,
})
const slot = (text: string) => ({
  type: 'JSSlot',
  value: [{ componentName: 'Text', props: { text } }],
})
const i18n = (key: string, text: string) => ({
  type: 'i18n',
  key,
  'zh-CN': text,
  'en-US': text,
})
/** Binds `name` in the dialog a setter asked for */
const bind = (name: string) => {
  const { onBind } = opened['eventBindDialog:open']!
  return act(async () => onBind(name))
}
const opened: Record<string, any> = {}

interface Case {
  props?: object
  value: unknown
  /** The value of a second node */
  other: unknown
  /** What the setter shows: inputs, then text */
  shows: string
  change?: () => Promise<unknown>
  changed?: unknown
  clear?: () => Promise<unknown>
  /** The prop after that, removed if not given */
  cleared?: unknown
  /** It reads the first node, not its own field */
  ofNode?: true
}

const picker = (
  values: [string, string, string],
  props: object = { format: 'YYYY-MM-DD' },
): Case => ({
  props,
  value: values[0],
  other: values[1],
  shows: values[0],
  change: () => pick(values[2]),
  changed: values[2],
  clear: () => click($('.ant-picker-clear')),
})

const textInput: Case = {
  value: 'a',
  other: 'b',
  shows: 'a',
  change: () => type('c'),
  changed: 'c',
  clear: () => type(''),
}

const cases: Record<string, Case> = {
  StringSetter: textInput,
  TextAreaSetter: textInput,
  NumberSetter: {
    value: 1,
    other: 2,
    shows: '1',
    change: () => type('3'),
    changed: 3,
    clear: () => type(''),
  },
  BoolSetter: {
    value: true,
    other: false,
    shows: 'on',
    change: () => click($('.lc-field .ant-switch')),
    changed: false,
  },
  SelectSetter: {
    props: { options, hasClear: true },
    value: 'one',
    other: 'two',
    shows: 'One',
    change: () => choose('Two'),
    changed: 'two',
    clear: () => click($('.ant-select-clear')),
  },
  RadioGroupSetter: {
    props: { options },
    value: 'one',
    other: 'two',
    shows: 'on',
    change: () => click(input(1)),
    changed: 'two',
  },
  VariableSetter: {
    value: { type: 'JSExpression', value: 'this.a' },
    other: { type: 'JSExpression', value: 'this.b' },
    shows: 'Binded: this.a',
    change: async () => {
      await click($('.lc-field a'))
      const { field } = opened['variableBindDialog:open']
      await act(async () =>
        field.setValue({ type: 'JSExpression', value: 'this.c' }),
      )
    },
    changed: { type: 'JSExpression', value: 'this.c' },
  },
  ExpressionSetter: {
    value: { type: 'JSExpression', value: 'this.a' },
    other: { type: 'JSExpression', value: 'this.b' },
    shows: 'this.a',
    change: async () => {
      await type('this.c')
      await wait(350)
    },
    changed: { type: 'JSExpression', value: 'this.c' },
    clear: async () => {
      await type('')
      await wait(350)
    },
    // Still bound, to nothing yet
    cleared: { type: 'JSExpression', value: '' },
  },
  DateSetter: picker(['2024-01-02', '2024-03-04', '2024-05-06']),
  DateYearSetter: picker(['2023', '2024', '2025'], { format: 'YYYY' }),
  DateMonthSetter: picker(['2024-01', '2024-03', '2024-05'], {
    format: 'YYYY-MM',
  }),
  TimePicker: picker(['10:00:00', '11:00:00', '12:00:00'], {}),
  DateRangeSetter: {
    props: { format: 'YYYY-MM-DD' },
    value: ['2024-01-02', '2024-01-04'],
    other: ['2024-03-02', '2024-03-04'],
    shows: '2024-01-02 2024-01-04',
    change: () => pick('2024-05-02', '2024-05-04'),
    changed: ['2024-05-02', '2024-05-04'],
    clear: () => click($('.ant-picker-clear')),
  },
  // It has the functions of all events, whatever its own field holds
  EventsSetter: {
    ofNode: true,
    props: {
      definition: [{ type: 'events', list: [{ name: 'prop' }] }],
    },
    value: fn('onA'),
    other: fn('onB'),
    shows: 'prop onA',
    change: async () => {
      await click($('.event-operate-icon'))
      await bind('onC')
    },
    changed: expect.objectContaining({
      value: expect.stringContaining('this.onC'),
    }),
    clear: () => click($('.event-operate-icon.anticon-delete')),
  },
  ColorSetter: {
    value: '#111111',
    other: '#222222',
    shows: '#111111',
    change: () => type('#333333'),
    changed: '#333333',
    clear: () => type(''),
  },
  JsonSetter: {
    value: { a: 1 },
    other: { a: 2 },
    shows: 'Edit Data',
    change: async () => {
      await click($('.lc-setter-json-edit'))
      await editCode('{"a":3}')
    },
    changed: { a: 3 },
    clear: async () => {
      await click($('.lc-setter-json-edit'))
      await editCode('')
    },
  },
  StyleSetter: {
    props: { showModuleList: ['font'] },
    value: { fontSize: '12px' },
    other: { fontSize: '14px' },
    shows: '12',
    change: () => type('16', container.querySelector('input')!),
    changed: { fontSize: '16px' },
  },
  CIconSetter: {
    value: 'el-icon-edit',
    other: 'el-icon-plus',
    shows: 'el-icon-edit',
    change: async () => {
      await click(input())
      await click($('.lowcode-icon-list li[title="el-icon-delete"]'))
    },
    changed: 'el-icon-delete',
    clear: () => click($('.lc-icon-setter-clear')),
  },
  ClassNameSetter: {
    value: 'a b',
    other: 'c',
    shows: 'a b',
    change: () => click($('.ant-select-selection-item-remove')),
    changed: 'b',
    clear: async () => {
      await click($('.ant-select-selection-item-remove'))
      await click($('.ant-select-selection-item-remove'))
    },
  },
  I18nSetter: {
    value: i18n('k1', 'Hello'),
    other: i18n('k2', 'Bye'),
    shows: 'Hello',
    change: async () => {
      await click($('.i18n-icon'))
      await type('Hi', $('.bind-item input'))
    },
    changed: expect.objectContaining({ key: 'k1', 'zh-CN': 'Hi' }),
    clear: async () => {
      await click($('.i18n-icon'))
      await click($('.clear-i18n'))
    },
  },
  FunctionSetter: {
    value: fn('onA'),
    other: fn('onB'),
    shows: 'onA',
    change: async () => {
      await click($('.lc-field .anticon-setting'))
      await bind('onC')
    },
    changed: expect.objectContaining({
      value: expect.stringContaining('this.onC'),
    }),
    clear: () => click($('.lc-field .anticon-delete')),
  },
  MixedSetter: {
    ...textInput,
    props: { setters: ['StringSetter', 'NumberSetter'] },
  },
  SlotSetter: {
    value: slot('a'),
    other: slot('b'),
    shows: 'on',
    clear: () => click($('.lc-field .ant-switch')),
  },
  ArraySetter: {
    props: { itemSetter: 'StringSetter' },
    value: ['a', 'b'],
    other: ['c'],
    shows: 'a b',
    change: () => type('x'),
    changed: ['x', 'b'],
  },
  ObjectSetter: {
    props: { config: { items: [{ name: 'a', setter: 'StringSetter' }] } },
    value: { a: 'x' },
    other: { a: 'y' },
    shows: 'x',
    change: () => type('z'),
    changed: { a: 'z' },
  },
  TitleSetter: {
    value: 'a',
    other: 'b',
    shows: 'on a',
    change: () => type('c'),
    changed: 'c',
    clear: () => click($('.lc-field .ant-switch')),
  },
}

beforeAll(async () => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as any
  window.matchMedia ??= (() => ({
    matches: false,
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
  })) as any
  Element.prototype.scrollIntoView ??= () => {}
  globalLocale.setLocale('en-US')
  await act(() => engine.start())
  designer = (engine.material as any)[designerSymbol]
  for (const name of ['eventBindDialog:open', 'variableBindDialog:open']) {
    engine.events.on(name as never, (data: unknown) => {
      opened[name] = data
    })
  }
})

afterEach(() => {
  cleanup()
  document.body.innerHTML = ''
})

/** Shows the setter for nodes of these values; `undefined` is none. */
async function open(
  name: string,
  values: unknown[],
  config: object = {},
  defaultValue?: unknown,
) {
  cleanup()
  designer.createComponentMeta({
    componentName: 'Comp',
    configure: {
      props: [
        {
          name: 'prop',
          title: 'prop',
          setter: { componentName: name, props: cases[name]!.props, ...config },
          defaultValue,
          supportVariable: false,
        },
      ],
    },
  } as any)
  designer.project.i18n = {
    'zh-CN': { k1: 'Hello', k2: 'Bye' },
    'en-US': { k1: 'Hello', k2: 'Bye' },
  }
  const doc = designer.project.createDocument({
    componentName: 'Page',
    props: {},
    children: values.map((value) => ({
      componentName: 'Comp',
      props: value === undefined ? {} : { prop: value },
    })),
  } as any)
  doc.open()
  nodes = [...doc.root!.children!.children]
  const target =
    nodes.length > 1
      ? designer.createSettingEntry(nodes)
      : nodes[0].settingEntry
  container = render(
    <EngineContext.Provider value={engine}>
      <SettingsPane target={target} />
    </EngineContext.Provider>,
  ).container.querySelector<HTMLElement>('.lc-field')!
  await wait()
}

const props = () =>
  nodes.map((node) =>
    JSON.parse(JSON.stringify(node.export('save').props ?? {})),
  )

/** What the setter shows: what is in its inputs and on, then its text */
function shown() {
  const body = container.querySelector('.lc-field-body')!
  const inputs = [
    ...body.querySelectorAll<HTMLInputElement>('input, textarea, button'),
  ].map((el) =>
    el.type === 'radio'
      ? el.checked && 'on'
      : el.getAttribute('role') === 'switch'
        ? el.ariaChecked === 'true' && 'on'
        : el.value,
  )
  const texts: string[] = []
  const walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) texts.push(walker.currentNode.textContent!.trim())
  return [...inputs, ...texts].filter(Boolean).join(' ')
}

it('has a case for every setter', () => {
  expect(Object.keys(cases).sort()).toEqual(
    engine.setters
      .getAll()
      .map(({ name }) => name)
      .sort(),
  )
})

describe.each(Object.entries(cases))('%s', (name, setter) => {
  it('shows a value and writes nothing by itself', async () => {
    await open(name, [setter.value])
    const before = props()
    expect(shown()).toContain(setter.shows)
    expect(props()).toEqual(before)
  })

  if (setter.change) {
    it('changes it', async () => {
      await open(name, [setter.value])
      await setter.change!()
      expect(props()).toEqual([{ prop: setter.changed }])
    })
  }

  if (setter.clear) {
    it('clears it', async () => {
      await open(name, [setter.value])
      await setter.clear!()
      expect(props()).toEqual([
        'cleared' in setter ? { prop: setter.cleared } : {},
      ])
    })
  }

  if (!setter.ofNode) {
    it('shows neither value of two nodes, and writes nothing', async () => {
      await open(name, [setter.value, setter.other])
      const before = props()
      expect(shown()).not.toContain(setter.shows)
      expect(props()).toEqual(before)
    })
  }

  it('shows the value two nodes share', async () => {
    await open(name, [setter.value, setter.value])
    // The nodes in two slots are never the same
    if (name !== 'SlotSetter') expect(shown()).toContain(setter.shows)
  })
})

describe('several nodes with different values', () => {
  it('get the value that is entered', async () => {
    await open('StringSetter', ['a', 'b', undefined])
    expect(input().placeholder).toBe('Multiple Value')
    await type('c')
    expect(props()).toEqual([{ prop: 'c' }, { prop: 'c' }, { prop: 'c' }])
  })

  it('keep the styles that are not changed', async () => {
    await open('StyleSetter', [
      { fontSize: '12px', color: 'red' },
      { fontSize: '14px' },
    ])
    await cases.StyleSetter.change!()
    expect(props()).toEqual([
      { prop: { fontSize: '16px', color: 'red' } },
      { prop: { fontSize: '16px' } },
    ])
  })
})

it('SlotSetter starts with the initial value, or an empty slot', async () => {
  const toggle = () => click($('.lc-field .ant-switch'))
  await open('SlotSetter', [undefined])
  await toggle()
  expect(props()).toMatchObject([{ prop: { type: 'JSSlot' } }])

  const initialValue = slot('new')
  await open('SlotSetter', [undefined], { initialValue })
  await toggle()
  expect(props()).toMatchObject([
    { prop: { type: 'JSSlot', value: [{ componentName: 'Text' }] } },
  ])
  expect(initialValue).toEqual(slot('new'))
})

it('a default does not come back for what was cleared on purpose', async () => {
  await open('CIconSetter', ['el-icon-edit'], {}, 'el-icon-plus')
  await cases.CIconSetter.clear!()
  expect(props()).toEqual([{ prop: '' }])
})

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean
}
