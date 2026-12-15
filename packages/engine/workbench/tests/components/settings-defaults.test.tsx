/**
 * The settings pane shows default values without writing them: the fields, the
 * setters and the history of the real engine.
 */
import type { Designer } from '@cdlab996/lowcode-designer'
import { globalLocale } from '@cdlab996/lowcode-engine-core'
import { cleanup, fireEvent, render } from '@testing-library/react'
import { act } from 'react'
import { createEngine, EngineContext } from '../../../engine/src'
import { designerSymbol, skeletonSymbol } from '../../../shell/src/symbols'
import { SettingsPane } from '../../src/components/settings/settings-pane'
import { SkeletonContext } from '../../src/context'

// Replaced by the engine's build
vi.hoisted(() => Object.assign(globalThis, { VERSION_PLACEHOLDER: 'test' }))

/** The mounted code editors, by value: what their `editorDidMount` listens to. */
const editors = vi.hoisted(() => [] as { blur(): void }[])

vi.mock(
  '../../../../plugins/setters/node_modules/@cdlab996/lowcode-plugin-base-monaco-editor',
  async () => {
    const { useEffect } = await import('react')
    return {
      default: (props: any) => {
        useEffect(() => {
          const listeners: (() => void)[] = []
          editors.push({ blur: () => listeners.forEach((blur) => blur()) })
          props.editorDidMount?.(
            { editor: { EditorOption: {} } },
            {
              onDidBlurEditorWidget: (listener: () => void) =>
                listeners.push(listener),
              onDidChangeModelDecorations() {},
              getOption: () => 20,
              getModel: () => null,
              layout() {},
            },
          )
        }, [])
        return (
          <textarea
            className="monaco"
            value={props.value}
            onChange={(e) => props.onChange(e.target.value)}
          />
        )
      },
    }
  },
)

const { default: ext } = await import('../../../../plugins/setters/src/index')

const engine = createEngine({ container: document.createElement('div') })
const { config, material, setters, skeleton } = engine

const slot = { type: 'JSSlot', value: [{ componentName: 'Text', props: {} }] }
const fn = { type: 'JSFunction', value: 'function () {}' }
const options = [
  { label: 'One', value: 'one' },
  { label: 'Two', value: 'two' },
]
const recordFields = [
  { name: 'a', title: 'A', isRequired: true, setter: 'StringSetter' },
  {
    name: 'b',
    title: 'B',
    isRequired: true,
    setter: 'StringSetter',
    defaultValue: 'own',
  },
]
const objectSetter = {
  componentName: 'ObjectSetter',
  props: { config: { items: recordFields } },
}
const arraySetter = {
  componentName: 'ArraySetter',
  initialValue: [],
  props: { itemSetter: { ...objectSetter, initialValue: { a: 'new' } } },
}

const fields: Record<string, any> = {
  string: { defaultValue: 'text', setter: 'StringSetter' },
  textarea: { defaultValue: 'text', setter: 'TextAreaSetter' },
  number: { defaultValue: 7, setter: 'NumberSetter' },
  bool: { defaultValue: true, setter: 'BoolSetter' },
  off: { defaultValue: false, setter: 'BoolSetter' },
  select: {
    defaultValue: 'two',
    setter: { componentName: 'SelectSetter', props: { options } },
  },
  radio: {
    defaultValue: 'two',
    setter: { componentName: 'RadioGroupSetter', props: { options } },
  },
  images: {
    defaultValue: 'two',
    setter: {
      componentName: 'RadioGroupSetter',
      props: { options: options.map((item) => ({ ...item, img: 'x.png' })) },
    },
  },
  color: { defaultValue: '#1989fa', setter: 'ColorSetter' },
  date: {
    defaultValue: '2026-01-02',
    setter: { componentName: 'DateSetter', props: { format: 'YYYY-MM-DD' } },
  },
  year: {
    defaultValue: '2026',
    setter: { componentName: 'DateYearSetter', props: { format: 'YYYY' } },
  },
  month: {
    defaultValue: '2026-02',
    setter: { componentName: 'DateMonthSetter', props: { format: 'YYYY-MM' } },
  },
  range: {
    defaultValue: ['2026-01-02', '2026-01-03'],
    setter: {
      componentName: 'DateRangeSetter',
      props: { format: 'YYYY-MM-DD' },
    },
  },
  time: { defaultValue: '10:20:30', setter: 'TimePicker' },
  icon: {
    defaultValue: 'cross',
    setter: { componentName: 'CIconSetter', props: { library: 'vant' } },
  },
  className: { defaultValue: 'one two', setter: 'ClassNameSetter' },
  title: { defaultValue: 'Title', setter: 'TitleSetter' },
  json: { defaultValue: { x: 1 }, setter: 'JsonSetter' },
  function: { defaultValue: fn, setter: 'FunctionSetter' },
  expression: {
    defaultValue: { type: 'JSExpression', value: 'this.a' },
    setter: 'ExpressionSetter',
  },
  i18n: {
    defaultValue: { type: 'i18n', key: 'i18n-x', 'zh-CN': 'X' },
    setter: 'I18nSetter',
  },
  css: { defaultValue: { zIndex: 5 }, setter: 'StyleSetter' },
  slot: { defaultValue: slot, setter: 'SlotSetter' },
  object: { defaultValue: { a: 'x', b: 'y', c: 'z' }, setter: objectSetter },
  array: {
    defaultValue: [{ a: 'x', c: 1 }, { a: 'y' }],
    setter: arraySetter,
  },
  // A setter's initial value is what switching it on writes, not a default
  initial: {
    setter: { componentName: 'StringSetter', initialValue: 'initial' },
  },
  initialFunction: {
    setter: { componentName: 'StringSetter', initialValue: () => 'initial' },
  },
  // Makes up a value, as the id of a node: nothing it has before
  generated: { defaultValue: () => 'generated', setter: 'StringSetter' },
  initialSlot: { setter: { componentName: 'SlotSetter', initialValue: slot } },
  mixedText: {
    defaultValue: 'text',
    setter: [arraySetter, objectSetter, 'NumberSetter', 'StringSetter'],
  },
  mixedBool: { defaultValue: true, setter: ['NumberSetter', 'BoolSetter'] },
  mixedSwitch: { defaultValue: true, setter: ['StringSetter', 'BoolSetter'] },
  mixedList: {
    defaultValue: [{ a: 'x' }],
    setter: ['StringSetter', arraySetter],
  },
  mixedSlot: { defaultValue: slot, setter: ['StringSetter', 'SlotSetter'] },
}

let designer: Designer
let node: any
let container: HTMLElement

const flush = () =>
  act(async () => void (await new Promise((r) => setTimeout(r, 30))))
const schema = () => JSON.stringify(node.document.export('save'))
const props = () => JSON.parse(JSON.stringify(node.export('save').props ?? {}))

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
  editors.length = 0
  config.set('supportVariableGlobally', false)
})

/** Shows fields of a node holding `values`. */
async function open(names: string[], values: object = {}) {
  designer.createComponentMeta({
    componentName: 'Comp',
    configure: {
      props: names.map((name) => ({ name, title: name, ...fields[name] })),
    },
  } as any)
  const doc = designer.project.createDocument({
    componentName: 'Page',
    id: 'page',
    props: {},
    children: [{ componentName: 'Comp', props: values }],
  } as any)
  doc.open()
  node = doc.root!.children!.get(0)
  const before = schema()
  const { history } = node.document
  const { length } = history.records
  const changed = vi.fn()
  node.onPropChange(changed)
  const view = render(
    <EngineContext.Provider value={engine}>
      <SkeletonContext.Provider value={(skeleton as any)[skeletonSymbol]}>
        <SettingsPane target={node.settingEntry} />
      </SkeletonContext.Provider>
    </EngineContext.Provider>,
  )
  container = view.container
  await flush()
  return () => {
    expect(changed).not.toHaveBeenCalled()
    expect(schema()).toBe(before)
    expect(history.records.length).toBe(length)
  }
}

const query = <T extends Element = HTMLElement>(selector: string) =>
  container.querySelector<T>(selector)
const queryAll = (selector: string, root: ParentNode = container) => [
  ...root.querySelectorAll<HTMLInputElement>(selector),
]
const values = (selector = 'input') => queryAll(selector).map((i) => i.value)
async function click(el: Element | null | undefined) {
  expect(el).toBeTruthy()
  fireEvent.pointerDown(el!)
  fireEvent.mouseDown(el!)
  fireEvent.mouseUp(el!)
  fireEvent.click(el!)
  await flush()
}
async function type(el: Element | null | undefined, value: string) {
  expect(el).toBeTruthy()
  fireEvent.change(el!, { target: { value } })
  await flush()
}
function visit(el: HTMLElement) {
  act(() => el.focus())
  act(() => el.blur())
}

describe('looking at the settings', () => {
  it.each(
    Object.keys(fields).flatMap((name) => [
      [name, false],
      [name, true],
    ]),
  )('writes nothing: %s (variables everywhere: %s)', async (name, globally) => {
    config.set('supportVariableGlobally', globally)
    const expectUnchanged = await open([name as string])
    expectUnchanged()
  })

  it('opens and closes what a setter opens', async () => {
    const expectUnchanged = await open(['array', 'object', 'json', 'color'])
    for (const button of queryAll(
      '.lc-setter-object-row-edit, .lc-setter-json-edit',
    )) {
      await click(button)
    }
    const cancel = document.querySelector('.ant-modal-footer button')
    await click(cancel)
    await click(document.body)
    expectUnchanged()
  })

  it('confirms a JSON dialog without an edit', async () => {
    const expectUnchanged = await open(['json'])
    await click(query('.lc-setter-json-edit'))
    expect(
      JSON.parse(document.querySelector<any>('textarea.monaco').value),
    ).toEqual({ x: 1 })
    await click(document.querySelector('.ant-modal-footer .ant-btn-primary'))
    expectUnchanged()
  })

  it('leaves the CSS editor of the styles', async () => {
    const expectUnchanged = await open(['css'])
    act(() => editors.forEach((editor) => editor.blur()))
    await flush()
    expectUnchanged()
  })

  it('leaves the number inputs', async () => {
    const expectUnchanged = await open(['number', 'css'], {
      number: 0.5,
      css: {
        boxShadow: '1px 1px 0px 0px #000',
        opacity: 0.555,
        fontSize: '1.5em',
      },
    })
    const inputs = queryAll('.ant-input-number input')
    expect(inputs.length).toBeGreaterThan(5)
    inputs.forEach(visit)
    await flush()
    expectUnchanged()
  })
})

describe.each([false, true])(
  'defaults (variables everywhere: %s)',
  (globally) => {
    beforeEach(() => config.set('supportVariableGlobally', globally))

    it.each([
      ['string', () => values('input')[0], 'text'],
      ['textarea', () => query<any>('textarea').value, 'text'],
      ['number', () => values('input')[0], '7'],
      ['bool', () => query('[role=switch]')!.ariaChecked, 'true'],
      ['off', () => query('[role=switch]')!.ariaChecked, 'false'],
      ['select', () => query('.ant-select')!.textContent, 'Two'],
      ['radio', () => values('input:checked')[0], 'two'],
      [
        'images',
        () =>
          queryAll('.setter-choose-option').map((el) =>
            el.classList.contains('setter-choose-checked'),
          ),
        [false, true],
      ],
      ['color', () => query<any>('input').placeholder, '#1989fa'],
      ['date', () => values('input')[0], '2026-01-02'],
      ['year', () => values('input')[0], '2026'],
      ['month', () => values('input')[0], '2026-02'],
      ['range', () => values('input').slice(0, 2), fields.range.defaultValue],
      ['time', () => values('input')[0], '10:20:30'],
      ['icon', () => values('input')[0], 'cross'],
      ['className', () => query('.ant-select')!.textContent, 'onetwo'],
      ['title', () => values('input')[0], 'Title'],
      ['json', () => !!query('.lc-setter-json-edit.ant-btn-primary'), true],
      ['i18n', () => !!query('.i18n-icon-selected'), true],
      ['slot', () => query('[role=switch]')!.ariaChecked, 'true'],
      ['object', () => values('.lc-setter-object input'), ['x', 'y']],
      ['array', () => values('.lc-listitem input'), ['x', 'own', 'y', 'own']],
      ['mixedText', () => values('.lc-setter-mixed input')[0], 'text'],
      ['mixedBool', () => query('[role=switch]')?.ariaChecked, 'true'],
      ['mixedList', () => values('.lc-listitem input'), ['x', 'own']],
      ['mixedSlot', () => query('[role=switch]')?.ariaChecked, 'true'],
      // nothing a component would show
      ['initial', () => values('input')[0], ''],
      ['initialFunction', () => values('input')[0], ''],
      ['generated', () => values('input')[0], ''],
      // the engine evaluates the functions of a meta
      [
        'function',
        () => query('.lc-function-setter')!.textContent,
        'Bind function',
      ],
      ['initialSlot', () => query('[role=switch]')!.ariaChecked, 'false'],
    ] as [string, () => unknown, unknown][])(
      'shows %s',
      async (name, shown, expected) => {
        await open([name])
        expect(shown()).toEqual(expected)
      },
    )

    it('gives way to a value, also to an empty one', async () => {
      await open(['string', 'number', 'bool'], {
        string: '',
        number: 0,
        bool: false,
      })
      expect(values('input').slice(0, 2)).toEqual(['', '0'])
      expect(query('[role=switch]')!.ariaChecked).toBe('false')
    })

    it('writes the edited prop only', async () => {
      await open(['string', 'number', 'bool', 'select', 'array'])
      await type(query('input'), 'edited')
      expect(props()).toEqual({ string: 'edited' })
    })

    it('switches off what is on by default', async () => {
      await open(['bool', 'string'])
      await click(query('[role=switch]'))
      expect(props()).toEqual({ bool: false })
      expect(query('[role=switch]')!.ariaChecked).toBe('false')
      await click(query('[role=switch]'))
      expect(props()).toEqual({ bool: true })
    })

    it('writes the initial value of a setter switched on', async () => {
      await open(['initialSlot'])
      await click(query('[role=switch]'))
      expect(props().initialSlot).toMatchObject({ type: 'JSSlot' })
    })

    it('keeps the rest of an object as a key is edited', async () => {
      await open(['object'])
      await type(queryAll('.lc-setter-object input')[0], 'x1')
      expect(props()).toEqual({ object: { a: 'x1', b: 'y', c: 'z' } })
      expect(values('.lc-setter-object input')).toEqual(['x1', 'y'])
    })

    it('keeps the rows of a list as one is edited', async () => {
      await open(['array'])
      await type(queryAll('.lc-listitem input')[0], 'x1')
      expect(props()).toEqual({ array: [{ a: 'x1', c: 1 }, { a: 'y' }] })
      expect(values('.lc-listitem input')).toEqual(['x1', 'own', 'y', 'own'])
    })

    it('keeps the rows of a list as one is added, removed or moved', async () => {
      await open(['array'])
      await click(query('.lc-setter-list-add button'))
      const added = [{ a: 'x', c: 1 }, { a: 'y' }, { a: 'new' }]
      expect(props()).toEqual({ array: added })

      await open(['array'])
      await click(query('.lc-listitem-action'))
      expect(props()).toEqual({ array: [{ a: 'y' }] })
      expect(values('.lc-listitem input')).toEqual(['y', 'own'])

      await open(['array'])
      fireEvent.dragStart(query('.lc-sortable-card')!)
      fireEvent.dragEnd(document)
      await flush()
      expect(props()).toEqual({ array: [{ a: 'y' }, { a: 'x', c: 1 }] })
      expect(values('.lc-listitem input')).toEqual(['y', 'own', 'x', 'own'])

      // the meta's own
      expect(fields.array.defaultValue).toEqual([{ a: 'x', c: 1 }, { a: 'y' }])
    })
  },
)

describe.each([false, true])(
  'emptying (variables everywhere: %s)',
  (globally) => {
    beforeEach(() => config.set('supportVariableGlobally', globally))

    it.each([
      ['string', 'input', 'text', 'new'],
      ['textarea', 'textarea', 'text', 'new'],
      ['number', 'input', '7', 5],
      ['mixedText', '.lc-setter-mixed input', 'text', 'new'],
    ])('retypes %s', async (name, selector, shown, value) => {
      await open([name])
      const input = () => query<any>(selector)
      expect(input().value).toBe(shown)
      await type(input(), '')
      expect(input().value).toBe('')
      expect(input().placeholder).toBe(shown)
      expect(props()).toEqual({})
      await type(input(), String(value))
      expect(props()).toEqual({ [name]: value })
      await type(input(), '')
      expect(input().value).toBe('')
      expect(props()).toEqual({})
      await type(input(), String(value))
      expect(props()).toEqual({ [name]: value })
    })

    it('keeps the input of a list of setters, whatever the default', async () => {
      await open(['mixedSwitch'], { mixedSwitch: 'a' })
      await type(query('input'), '')
      expect(props()).toEqual({})
      expect(values('input')[0]).toBe('')
      await type(query('input'), 'b')
      expect(props()).toEqual({ mixedSwitch: 'b' })
    })

    it('keeps a slot off that is on by default', async () => {
      await open(['slot'])
      await click(query('[role=switch]'))
      expect(query('[role=switch]')!.ariaChecked).toBe('false')
      expect(props()).toEqual({ slot: null })
      await open(['slot'], props())
      expect(query('[role=switch]')!.ariaChecked).toBe('false')
      await click(query('[role=switch]'))
      expect(props().slot).toMatchObject({ type: 'JSSlot' })
    })

    it('removes a slot without a default that is switched off', async () => {
      await open(['initialSlot'], { initialSlot: slot })
      await click(query('[role=switch]'))
      expect(props()).toEqual({})
    })
  },
)

it.each([null, 'text', 0, { type: 'JSExpression', value: 'this.a' }])(
  'reads a prop of %j without changing it',
  async (value) => {
    const expectUnchanged = await open([], { a: value })
    const prop = node.getProp('a.b.c')
    expect(prop.getValue()).toBeUndefined()
    expectUnchanged()
    prop.setValue(1)
    expect(props()).toEqual({ a: { b: { c: 1 } } })
    node.setPropValue('a.d', 2)
    expect(props()).toEqual({ a: { b: { c: 1 }, d: 2 } })
  },
)

it('does not take the default as the value of a switched setter', async () => {
  const expectUnchanged = await open(['mixedList'])
  await click(query('.lc-switch-trigger'))
  const items = [...document.querySelectorAll('.ant-dropdown-menu-item')]
  await click(items.find((item) => item.textContent === 'StringSetter'))
  expectUnchanged()
})
