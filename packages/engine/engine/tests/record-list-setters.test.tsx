/**
 * The list and object setters on the real engine: setting fields, props,
 * history, the settings pane and its popups.
 */
import type { Designer } from '@cdlab996/lowcode-designer'
import { globalLocale } from '@cdlab996/lowcode-engine-core'
import { designerSymbol, skeletonSymbol } from '@cdlab996/lowcode-shell'
import { cleanup, fireEvent, render } from '@testing-library/react'
import { act } from 'react'
import { SettingsPane } from '../../editor-skeleton/src/components/settings/settings-pane'
import { SkeletonContext } from '../../editor-skeleton/src/context'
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

const { default: ext } = await import('../../../plugins/setters/src/index')

const engine = createEngine({ container: document.createElement('div') })
const { config, material, setters, skeleton } = engine

const objectSetter = (items: object[], initialValue?: object) => ({
  componentName: 'ObjectSetter',
  initialValue,
  props: { config: { items } },
})
const text = (name: string, more?: object) => ({
  name,
  title: name.toUpperCase(),
  setter: 'StringSetter',
  ...more,
})

const recordItem = objectSetter([text('title', { isRequired: true })], {
  title: 'New',
  nested: { list: [1] },
})
const list = (props: object) => ({ componentName: 'ArraySetter', props })
const columnsSetValue = vi.fn()

const fields: Record<string, object> = {
  columns: {
    setter: [list({ itemSetter: recordItem }), { componentName: 'JsonSetter' }],
    supportVariable: true,
    extraProps: { setValue: columnsSetValue },
  },
  // ArraySetter alone
  options: {
    setter: list({ itemSetter: objectSetter([text('label')]) }),
    supportVariable: false,
  },
  tags: {
    setter: list({ itemSetter: 'StringSetter' }),
    supportVariable: false,
  },
  object: {
    setter: {
      ...objectSetter([text('a')]),
      props: { config: { items: [text('a')] }, mode: 'popup' },
    },
    supportVariable: false,
  },
  defaulted: {
    defaultValue: 'd',
    setter: { componentName: 'StringSetter', props: { placeholder: 'p' } },
    supportVariable: false,
  },
  mixed: {
    setter: {
      componentName: 'MixedSetter',
      props: { setters: ['StringSetter', 'NumberSetter', 'SlotSetter'] },
    },
    supportVariable: true,
  },
  menu: {
    setter: list({
      childrenKey: 'children',
      itemSetter: objectSetter([
        text('label'),
        {
          name: 'kind',
          title: 'KIND',
          setter: {
            componentName: 'SelectSetter',
            props: {
              options: [
                { title: 'One', value: 'one' },
                { title: 'Two', value: 'two' },
              ],
            },
          },
        },
        { name: 'data', title: 'DATA', setter: 'JsonSetter' },
      ]),
    }),
    supportVariable: false,
  },
}

// The first render loads antd's styles, slow on a busy machine
vi.setConfig({ testTimeout: 60_000 })

let designer: Designer
let node: any
let container: HTMLElement

const flush = () =>
  act(async () => void (await new Promise((r) => setTimeout(r, 30))))
const schema = () => node.document.export('save' as any)
const props = () => node.export('save' as any).props ?? {}
const prop = (name: string) => JSON.parse(JSON.stringify(props()[name] ?? null))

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
  setters.registerSetter(ext.setters as any)
  designer = (material as any)[designerSymbol]
})

afterEach(() => {
  cleanup()
  document.body.innerHTML = ''
  config.set('supportVariableGlobally', false)
  columnsSetValue.mockReset()
})

/** Shows the field `name` of a node holding `value`. */
async function open(name: string, value: unknown) {
  designer.createComponentMeta({
    componentName: 'Comp',
    configure: { props: [{ name, title: name, ...fields[name] }] },
  } as any)
  const doc = designer.project.createDocument({
    componentName: 'Page',
    id: 'page',
    props: {},
    children: [
      {
        componentName: 'Comp',
        props: value === undefined ? {} : { [name]: value },
      },
    ],
  } as any)
  doc.open()
  node = doc.root!.children!.get(0)
  await show()
}

async function show() {
  cleanup()
  container = render(
    <EngineContext.Provider value={engine}>
      <SkeletonContext.Provider value={(skeleton as any)[skeletonSymbol]}>
        <SettingsPane target={node.settingEntry} />
      </SkeletonContext.Provider>
    </EngineContext.Provider>,
  ).container.querySelector<HTMLElement>('.lc-field')!
  await flush()
}

const rows = (root: ParentNode = container) => [
  ...root.querySelectorAll<HTMLElement>('.lc-listitem'),
]
const inputs = (root: ParentNode = container) => [
  ...root.querySelectorAll<HTMLInputElement>(
    'input.ant-input, .ant-input-affix-wrapper input',
  ),
]
const values = (root?: ParentNode) => inputs(root).map((i) => i.value)
async function type(input: Element, value: string) {
  fireEvent.change(input, { target: { value } })
  await flush()
}
async function click(el: Element | null | undefined) {
  expect(el).toBeTruthy()
  fireEvent.pointerDown(el!)
  fireEvent.mouseDown(el!)
  fireEvent.mouseUp(el!)
  fireEvent.click(el!)
  await flush()
}
const addButton = (root: ParentNode = container) =>
  root.querySelector('.lc-setter-list-add button')
const removeButton = (row: Element) => row.querySelector('.lc-listitem-action')
const editButton = (row: Element) =>
  row.querySelector('.lc-setter-object-row-edit')
const jsonButton = (root: ParentNode = container) =>
  root.querySelector('.lc-setter-json-edit')

async function switchTo(title: string, root: ParentNode = container) {
  await click(root.querySelector('.lc-switch-trigger'))
  const items = [
    ...document.querySelectorAll(
      '.ant-dropdown:not(.ant-dropdown-hidden) .ant-dropdown-menu-item',
    ),
  ]
  await click(items.find((item) => item.textContent === title))
}

/** Edits the value in the JSON dialog. */
async function editJson(value: unknown, root?: ParentNode) {
  await click(jsonButton(root))
  const services = document.querySelector('textarea.monaco')!
  await type(services, JSON.stringify(value))
  const buttons = document.querySelectorAll('.ant-modal-footer button')
  await click(buttons[buttons.length - 1])
}

const expression = { type: 'JSExpression', value: 'this.rows' }
const fn = { type: 'JSFunction', value: 'function () {}' }
const slot = {
  type: 'JSSlot',
  params: ['row'],
  value: [{ componentName: 'Text', props: { t: 1 } }],
}
const popups = () => [
  ...document.querySelectorAll<HTMLElement>('.lc-ballon-popover'),
]

describe('mounting', () => {
  it.each([false, true])(
    'writes nothing (variables everywhere: %s)',
    async (globally) => {
      config.set('supportVariableGlobally', globally)
      await open('columns', [{ title: 'a', render: fn }, { title: 'b' }])
      const before = JSON.stringify(schema())
      const history = node.document.history
      const records = history.records.length
      const changed = vi.fn()
      node.onPropChange(changed)
      await show()
      expect(changed).not.toHaveBeenCalled()
      expect(JSON.stringify(schema())).toBe(before)
      expect(history.records.length).toBe(records)
      expect(values()).toEqual(['a', 'b'])
    },
  )
})

describe('editing records', () => {
  const rich = () => [
    { title: 'a', render: fn, data: { x: [1, { y: 2 }] } },
    { title: 'b', cell: slot },
    { title: 'c', n: 0, flag: false },
  ]
  const expectRich = (list: any[]) => {
    for (const item of list) {
      if (item.title?.startsWith('a')) {
        expect(item).toMatchObject({ render: fn, data: { x: [1, { y: 2 }] } })
      }
      if (item.title?.startsWith('b')) {
        expect(item.cell).toMatchObject({ type: 'JSSlot', params: ['row'] })
        expect(item.cell.value[0]).toMatchObject({ componentName: 'Text' })
      }
      if (item.title?.startsWith('c')) {
        expect(item).toMatchObject({ n: 0, flag: false })
      }
    }
  }
  const titles = () => prop('columns').map((c: any) => c?.title)

  it.each([false, true])(
    'keeps the keys the config does not list (variables everywhere: %s)',
    async (globally) => {
      config.set('supportVariableGlobally', globally)
      await open('columns', rich())
      await type(inputs()[0], 'a1')
      await type(inputs()[1], 'b1')
      expect(titles()).toEqual(['a1', 'b1', 'c'])
      expectRich(prop('columns'))

      // drag the first row to the end
      const cards = container.querySelectorAll('.lc-sortable-card')
      fireEvent.dragStart(cards[0])
      fireEvent.dragEnd(document)
      await flush()
      expect(titles()).toEqual(['b1', 'c', 'a1'])
      expect(values()).toEqual(['b1', 'c', 'a1'])
      expectRich(prop('columns'))

      await type(inputs()[2], 'a2')
      expect(titles()).toEqual(['b1', 'c', 'a2'])

      await click(removeButton(rows()[1]))
      expect(titles()).toEqual(['b1', 'a2'])
      expect(values()).toEqual(['b1', 'a2'])
      expectRich(prop('columns'))

      await click(addButton())
      expect(titles()).toEqual(['b1', 'a2', 'New'])
      await type(inputs()[1], 'a3')
      expect(titles()).toEqual(['b1', 'a3', 'New'])
      expectRich(prop('columns'))
      expect(JSON.stringify(schema())).not.toContain('_unsafe_')
    },
  )

  it('gives every added item its own copy of the initial value', async () => {
    await open('columns', [])
    await click(addButton())
    await click(addButton())
    expect(prop('columns')).toEqual([
      { title: 'New', nested: { list: [1] } },
      { title: 'New', nested: { list: [1] } },
    ])
    await type(inputs()[0], 'x')
    node.setPropValue('columns.0.nested.list', [2])
    expect(prop('columns')).toEqual([
      { title: 'x', nested: { list: [2] } },
      { title: 'New', nested: { list: [1] } },
    ])
    expect(recordItem.initialValue).toEqual({
      title: 'New',
      nested: { list: [1] },
    })
  })

  it('reports an edit once, however often the row rendered', async () => {
    await open('columns', [{ title: 'a' }])
    for (const value of ['b', 'c', 'd', 'e']) await type(inputs()[0], value)
    columnsSetValue.mockClear()
    await type(inputs()[0], 'f')
    expect(columnsSetValue).toHaveBeenCalledTimes(1)
    expect(prop('columns')).toEqual([{ title: 'f' }])
  })

  it('drops the slot nodes of a removed record', async () => {
    await open('columns', rich())
    await type(inputs()[1], 'b1')
    await type(inputs()[1], 'b2')
    expect(node.slots.length).toBe(1)
    await click(removeButton(rows()[1]))
    expect(node.slots.length).toBe(0)
  })

  it('does not touch null or array items on removal', async () => {
    await open('options', [{ label: 'a' }, null, ['x']])
    await click(removeButton(rows()[0]))
    expect(prop('options')).toEqual([null, ['x']])
  })
})

describe('external changes', () => {
  it('follows a list that shrinks, grows or is replaced', async () => {
    await open('columns', [{ title: 'a' }, { title: 'b' }, { title: 'c' }])
    const set = async (value: unknown) => {
      await act(async () => node.setPropValue('columns', value))
      await flush()
      expect(prop('columns')).toEqual(value)
    }
    await set([{ title: 'z' }])
    expect(values()).toEqual(['z'])
    await set([{ title: '1' }, { title: '2' }])
    expect(values()).toEqual(['1', '2'])
    await set([])
    expect(rows()).toHaveLength(0)
    await set([{ title: 'q' }])
    await type(inputs()[0], 'r')
    expect(prop('columns')).toEqual([{ title: 'r' }])
    await set(expression)
    await set([{ title: 's' }, { title: 't' }])
    expect(values()).toEqual(['s', 't'])
  })

  it('follows undo', async () => {
    await open('columns', [{ title: 'a' }, { title: 'b' }])
    const { history } = node.document
    history.savePoint()
    await click(removeButton(rows()[0]))
    expect(prop('columns')).toEqual([{ title: 'b' }])
    history.session.end()
    await act(async () => history.back())
    // Undo rebuilds the nodes and clears the selection
    node = node.document.root.children.get(0)
    await show()
    expect(prop('columns')).toEqual([{ title: 'a' }, { title: 'b' }])
    expect(values()).toEqual(['a', 'b'])
    await type(inputs()[0], 'x')
    expect(prop('columns')).toEqual([{ title: 'x' }, { title: 'b' }])
  })
})

describe('switching the setter', () => {
  const value = [{ title: 'a', render: fn, deep: [{ x: 1 }] }, { title: 'b' }]

  it('list to JSON and back is lossless', async () => {
    await open('columns', value)
    await switchTo('JSON')
    expect(prop('columns')).toEqual(value)
    expect(jsonButton()).toBeTruthy()
    await switchTo('List')
    expect(prop('columns')).toEqual(value)
    expect(values()).toEqual(['a', 'b'])
    expect(JSON.stringify(schema())).not.toContain('_unsafe_')
  })

  it('picking the current setter again changes nothing', async () => {
    await open('columns', value)
    const changed = vi.fn()
    node.onPropChange(changed)
    await switchTo('List')
    expect(changed).not.toHaveBeenCalled()
    expect(prop('columns')).toEqual(value)
  })

  it('list to variable keeps the literal, and back restores it', async () => {
    await open('columns', value)
    await switchTo('Variable')
    expect(prop('columns')).toEqual({
      type: 'JSExpression',
      value: '',
      mock: value,
    })
    await type(container.querySelector('input')!, 'this.x')
    await act(async () => void (await new Promise((r) => setTimeout(r, 350))))
    expect(prop('columns')).toEqual({
      type: 'JSExpression',
      value: 'this.x',
      mock: value,
    })
    await switchTo('List')
    expect(prop('columns')).toEqual(value)
    await switchTo('Variable')
    await switchTo('JSON')
    expect(prop('columns')).toEqual(value)
  })

  it('a pending expression does not overwrite the restored list', async () => {
    await open('columns', value)
    await switchTo('Variable')
    const input = container.querySelector('input')!
    await type(input, 'this.x')
    await switchTo('List')
    await act(async () => void (await new Promise((r) => setTimeout(r, 350))))
    expect(prop('columns')).toEqual(value)
  })

  it('an expression without a literal survives every switch', async () => {
    await open('columns', expression)
    await switchTo('List')
    expect(prop('columns')).toEqual(expression)
    expect(jsonButton()).toBeTruthy()
    await switchTo('JSON')
    expect(prop('columns')).toEqual(expression)
    await switchTo('Variable')
    expect(prop('columns')).toEqual(expression)
    expect(container.querySelector('input')!.value).toBe('this.rows')
  })

  it('a remembered list setter does not hide an expression', async () => {
    await open('columns', value)
    await switchTo('JSON')
    await switchTo('List')
    await act(async () => node.setPropValue('columns', expression))
    await show()
    expect(prop('columns')).toEqual(expression)
    expect(container.querySelector('input')!.value).toBe('this.rows')
  })

  it('an object goes to JSON and stays', async () => {
    await open('columns', { a: 1 })
    expect(jsonButton()).toBeTruthy()
    await switchTo('List')
    expect(prop('columns')).toEqual({ a: 1 })
    expect(jsonButton()).toBeTruthy()
    await editJson([{ title: 'n' }])
    expect(prop('columns')).toEqual([{ title: 'n' }])
    expect(values()).toEqual(['n'])
  })
})

describe('a mix of plain setters', () => {
  it('keeps a value the other setter cannot show until it is edited', async () => {
    await open('mixed', 'text')
    await switchTo('NumberSetter')
    expect(prop('mixed')).toBe('text')
    const input = container.querySelector<HTMLInputElement>('input')!
    expect(input.value).toBe('')
    await type(input, '5')
    expect(prop('mixed')).toBe(5)
  })

  it('turns a text into a slot holding it', async () => {
    await open('mixed', 'text')
    await switchTo('Slot Setter')
    expect(prop('mixed')).toMatchObject({ type: 'JSSlot' })
    expect(JSON.stringify(prop('mixed'))).toContain('text')
  })

  it('opening the variable dialog changes nothing', async () => {
    await open('mixed', 'text')
    await switchTo('Variable')
    expect(prop('mixed')).toBe('text')
    expect(container.querySelector('input')!.value).toBe('text')
  })
})

describe('the meta', () => {
  it.each(Object.keys(fields))(
    'of %s is not changed by the pane',
    async (name) => {
      const snapshot = () => JSON.stringify(fields[name])
      const before = snapshot()
      await open(name, undefined)
      await show()
      expect(snapshot()).toBe(before)
    },
  )
})

describe('what the setters cannot represent', () => {
  it.each([
    ['a string', 'text'],
    ['an object', { a: 1 }],
    ['an expression', expression],
    ['a function', fn],
  ])('%s instead of a list is edited as JSON', async (_, value) => {
    await open('options', value)
    expect(prop('options')).toEqual(value)
    expect(jsonButton()).toBeTruthy()
    expect(addButton()).toBeNull()
    await editJson([{ label: 'x' }])
    expect(prop('options')).toEqual([{ label: 'x' }])
    expect(rows()).toHaveLength(1)
  })

  it('a slot instead of a list stays a slot', async () => {
    await open('options', slot)
    expect(prop('options')).toMatchObject({ type: 'JSSlot', params: ['row'] })
    expect(jsonButton()).toBeTruthy()
  })

  it('items that are not records are edited as JSON, one by one', async () => {
    const items = ['a', { label: 'b' }, expression, fn, 3, [1]]
    await open('options', items)
    expect(prop('options')).toEqual(items)
    expect(rows().map((row) => !!jsonButton(row))).toEqual([
      true,
      false,
      true,
      true,
      true,
      true,
    ])
    await editJson({ label: 'A' }, rows()[0])
    expect(prop('options')).toEqual([{ label: 'A' }, ...items.slice(1)])
    expect(jsonButton(rows()[0])).toBeNull()
    await click(removeButton(rows()[1]))
    expect(prop('options')).toEqual([{ label: 'A' }, ...items.slice(2)])
    await editJson({ label: 'E' }, rows()[1])
    expect(prop('options')[1]).toEqual({ label: 'E' })
  })

  it('primitive lists edit strings and keep other items', async () => {
    await open('tags', ['a', expression, { x: 1 }])
    expect(values()).toEqual(['a'])
    expect(rows().map((row) => !!jsonButton(row))).toEqual([false, true, true])
    await type(inputs()[0], 'b')
    expect(prop('tags')).toEqual(['b', expression, { x: 1 }])
    await editJson('c', rows()[2])
    expect(prop('tags')).toEqual(['b', expression, 'c'])
  })

  it('an object setter keeps a list and an expression', async () => {
    await open('object', [1, 2])
    expect(prop('object')).toEqual([1, 2])
    expect(jsonButton()).toBeTruthy()
    await act(async () => node.setPropValue('object', expression))
    await flush()
    expect(prop('object')).toEqual(expression)
    expect(jsonButton()).toBeTruthy()
  })

  it('opening and cancelling the JSON dialog writes nothing', async () => {
    await open('options', ['a'])
    const changed = vi.fn()
    node.onPropChange(changed)
    await click(jsonButton())
    await click(document.querySelector('.ant-modal-footer button'))
    expect(changed).not.toHaveBeenCalled()
  })

  it('invalid JSON writes nothing and keeps the dialog', async () => {
    await open('options', 'x')
    await click(jsonButton())
    await type(document.querySelector('textarea.monaco')!, '{')
    const buttons = document.querySelectorAll('.ant-modal-footer button')
    await click(buttons[buttons.length - 1])
    expect(prop('options')).toBe('x')
    expect(document.querySelector('.ant-modal .ant-alert-error')).toBeTruthy()
  })
})

describe('record rows', () => {
  it('shows what identifies the record', async () => {
    await open('options', [
      { title: 'T', key: 'k' },
      { label: { type: 'i18n', 'en-US': 'Hello', 'zh-CN': '你好' } },
      { name: 'n' },
      { key: 7 },
      { other: 1 },
    ])
    expect(
      rows().map(
        (row) => row.querySelector('.lc-setter-object-row-body')!.textContent,
      ),
    ).toEqual(['T', 'Hello', 'n', '7', 'Item 5'])
    await act(async () => node.setPropValue('options.4.label', 'now'))
    await flush()
    expect(rows()[4].textContent).toContain('now')
  })
})

describe('nested records', () => {
  const tree = [
    {
      label: 'l1',
      children: [
        {
          label: 'l2',
          children: [{ label: 'l3', children: [{ label: 'l4' }] }],
        },
      ],
    },
  ]
  /** Opens the first record of each level; gives the innermost popup. */
  async function descend(levels: number) {
    let root: ParentNode = container
    for (let i = 0; i < levels; i++) {
      await click(editButton(rows(root)[0]))
      expect(popups()).toHaveLength(i + 1)
      root = popups().find((p) => !p.querySelector('.lc-ballon-popover'))!
    }
    return root as HTMLElement
  }

  it('edits children four levels deep', async () => {
    await open('menu', tree)
    const form = await descend(4)
    expect(values(form)[0]).toBe('l4')
    await type(inputs(form)[0], 'L4')
    expect(popups()).toHaveLength(4)
    const deep = (v: any) => v[0].children[0].children[0].children
    expect(deep(prop('menu'))).toEqual([{ label: 'L4' }])
    expect(prop('menu')[0].label).toBe('l1')

    await click(addButton(form))
    expect(deep(prop('menu'))[0].children).toHaveLength(1)
    expect(popups()).toHaveLength(4)
  })

  it('does not write children that are not edited', async () => {
    await open('menu', [{ label: 'a' }])
    await descend(1)
    expect(prop('menu')).toEqual([{ label: 'a' }])
  })

  it('keeps children that are not a list', async () => {
    await open('menu', [{ label: 'a', children: expression }])
    await descend(1)
    expect(prop('menu')).toEqual([{ label: 'a', children: expression }])
  })

  it('stays open for dropdowns and dialogs of its fields', async () => {
    await open('menu', tree)
    const form = await descend(2)
    await click(form.querySelector('.ant-select-selector, .ant-select'))
    const option = [
      ...document.querySelectorAll('.ant-select-item-option'),
    ].find((item) => item.textContent === 'Two')
    await click(option)
    expect(prop('menu')[0].children[0].kind).toBe('two')
    expect(popups()).toHaveLength(2)

    await click(jsonButton(form))
    await click(document.querySelector('textarea.monaco'))
    expect(popups()).toHaveLength(2)
  })

  it('closes by an outside click and does not reopen by itself', async () => {
    await open('menu', tree)
    await descend(1)
    // The popup ignores clicks right after it rendered
    await flush()
    await click(document.body)
    expect(popups()).toHaveLength(0)
    await act(async () => node.setPropValue('menu.0.label', 'changed'))
    await flush()
    expect(popups()).toHaveLength(0)
  })

  it('closes when its record is gone', async () => {
    await open('menu', [{ label: 'a' }, { label: 'b' }])
    await click(editButton(rows()[1]))
    expect(popups()).toHaveLength(1)
    await act(async () => node.setPropValue('menu', [{ label: 'a' }]))
    await flush()
    expect(popups()).toHaveLength(0)
    expect(prop('menu')).toEqual([{ label: 'a' }])
  })
})

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean
}
