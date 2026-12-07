// @vitest-environment jsdom
import './dom-setup'

import { fireEvent } from '@testing-library/react'
import * as React from 'react'
import { act } from 'react'
import type { Root } from 'react-dom/client'
import { createRoot } from 'react-dom/client'
import { afterEach, describe, expect, it, vi } from 'vitest'

/** The registered setters, as the engine hands them to MixedSetter. */
const registered = (name: string) =>
  (window.LowCodeEngineExt.setters as Record<string, any>)[name]

vi.mock('@cdlab996/lowcode-engine', async () => {
  const React = await import('react')
  const createIntl = (texts: Record<string, Record<string, string>>) => {
    const intl = (id: string) => texts['zh-CN']![id]
    return { intl, intlNode: intl, getLocale: () => 'zh-CN' }
  }
  return {
    common: {
      utils: {
        createIntl,
        getLocale: () => 'zh-CN',
        intl: (value: unknown) => value,
      },
    },
    commonUI: { Title: () => null, PopupContext: React.createContext(null) },
    setters: {
      getSetter: registered,
      getSettersMap: () =>
        new Map(Object.entries(window.LowCodeEngineExt.setters)),
      // SlotSetter needs an engine node: only its name is rendered
      createSetterContent: (name: string, props: object) =>
        name === 'CIconSetter'
          ? React.createElement(registered(name).component, props)
          : React.createElement(
              'span',
              { className: name },
              name === 'StringSetter' &&
                React.createElement(registered(name), props),
            ),
    },
  }
})

await import('../src/index')
const { default: LibraryIconSetter } = await import(
  '../src/setter/library-icon-setter'
)
const { antd3Icons } = await import(
  '../src/setter/library-icon-setter/antd3/icon'
)
const { elementPlusIcons } = await import(
  '../src/setter/library-icon-setter/element-plus/icon'
)
const { LIBRARIES } = await import(
  '../src/setter/library-icon-setter/libraries'
)
const { default: MixedSetter } = await import('../src/setter/mixed-setter')

const CUSTOM = '自定义内容'

let root: Root | undefined

function render(type: React.ComponentType<any>, props: object) {
  const container = document.createElement('div')
  document.body.appendChild(container)
  root = createRoot(container)
  act(() => root!.render(React.createElement(type, props)))
  return container
}

/** An icon setter, its handlers and what it shows. */
function setup(props: object) {
  const onChange = vi.fn()
  const container = render(LibraryIconSetter, { onChange, ...props })
  const input = container.querySelector<HTMLInputElement>(
    '.lc-icon-setter input',
  )!
  return {
    onChange,
    input,
    prefix: () => container.querySelector('.ant-input-prefix > *'),
    open: () => act(() => input.click()),
    clear: () =>
      act(() => {
        fireEvent.click(container.querySelector('.lc-icon-setter-clear')!)
      }),
  }
}

const items = () => [
  ...document.querySelectorAll<HTMLElement>('.lowcode-icon-list li'),
]
const titles = () => items().map((item) => item.title)
const pick = (name: string) =>
  act(() =>
    items()
      .find((item) => item.title === name)!
      .click(),
  )
const search = (value: string) =>
  act(() => {
    fireEvent.change(
      document.querySelector('.lowcode-icon-setter-popup input')!,
      { target: { value } },
    )
  })

const slot = (name: string, component = 'Icon', nameProp = 'type') => ({
  type: 'JSSlot',
  value: [{ componentName: component, props: { [nameProp]: name } }],
})

/** The icon setter of the Element Plus material. */
const elementPlus = {
  library: 'element-plus',
  component: 'ElSvgIcon',
  nameProp: 'name',
  wrapper: 'ElIcon',
}
const svgIcon = (name: unknown, props?: object) => ({
  componentName: 'ElSvgIcon',
  props: { ...props, name },
})
/** A slot holding `children` in an ElIcon. */
const wrapped = (children: unknown, node?: object) => ({
  type: 'JSSlot',
  value: [{ componentName: 'ElIcon', ...node, children }],
})

/** `slot` as reading the prop of a node returns it. */
const exportedSlot = (name: string) => ({
  type: 'JSSlot',
  params: undefined,
  title: undefined,
  name: undefined,
  id: 'node_slot',
  value: [
    {
      componentName: 'Icon',
      id: 'node_icon',
      props: { type: name },
      hidden: false,
      title: '',
      isLocked: false,
      condition: true,
      conditionGroup: '',
    },
  ],
})

afterEach(() => {
  act(() => root?.unmount())
  root = undefined
  document.body.innerHTML = ''
})

describe('icon libraries', () => {
  it('element: class names, the default', () => {
    const { open, onChange } = setup({ value: '' })
    open()
    expect(items().length).toBeGreaterThan(100)
    expect(items()[0]!.querySelector('i')!.className).toMatch(/^el-icon-/)
    pick('el-icon-delete')
    expect(onChange.mock.calls).toEqual([['el-icon-delete']])
  })

  it('vant: names drawn with the van-icon classes', () => {
    const { open, onChange } = setup({ value: '', library: 'vant' })
    open()
    expect(items()[0]!.querySelector('i')!.className).toBe(
      'van-icon van-icon-success',
    )
    pick('success')
    expect(onChange.mock.calls).toEqual([['success']])
  })

  it('antd: the icon exports of @ant-design/icons', () => {
    const { open, onChange } = setup({ value: '', library: 'antd' })
    open()
    expect(titles().length).toBeGreaterThan(700)
    expect(titles()).toEqual(
      expect.arrayContaining(['SearchOutlined', 'HomeFilled', 'HomeTwoTone']),
    )
    expect(
      titles().filter((name) => !/(Outlined|Filled|TwoTone)$/.test(name)),
    ).toEqual([])
    expect(items().every((item) => item.querySelector('svg'))).toBe(true)
    pick('SearchOutlined')
    expect(onChange.mock.calls).toEqual([['SearchOutlined']])
  })

  it('antd3: Ant Design 3 type names', () => {
    const { open, onChange, prefix } = setup({
      value: 'home',
      library: 'antd3',
    })
    expect(prefix()!.classList.contains('anticon-home')).toBe(true)
    open()
    expect(titles()).toEqual(antd3Icons)
    pick('search')
    expect(onChange.mock.calls).toEqual([['search']])
  })

  it('antd3: every name has a glyph', () => {
    expect(antd3Icons.length).toBeGreaterThan(300)
    expect(new Set(antd3Icons).size).toBe(antd3Icons.length)
    const missing = antd3Icons.filter((name) => !LIBRARIES.antd3.draw(name))
    expect(missing).toEqual([])
  })

  it('element-plus: the exports of @element-plus/icons-vue, every path', () => {
    const { open, onChange, prefix } = setup({
      value: 'AddLocation',
      library: 'element-plus',
    })
    const svg = prefix()!
    expect(svg.getAttribute('viewBox')).toBe('0 0 1024 1024')
    expect(svg.getAttribute('fill')).toBe('currentColor')
    expect(svg.getAttribute('width')).toBe('1em')
    expect(
      [...svg.querySelectorAll('path')].map((path) => path.getAttribute('d')),
    ).toEqual(elementPlusIcons.AddLocation)
    expect(elementPlusIcons.AddLocation).toHaveLength(3)
    open()
    expect(titles()).toHaveLength(293)
    expect(titles()).toEqual(expect.arrayContaining(['Search', 'ArrowDown']))
    expect(items().every((item) => item.querySelector('svg path'))).toBe(true)
    pick('Search')
    expect(onChange.mock.calls).toEqual([['Search']])
  })

  it.each(['NoSuchIcon', 'constructor'])(
    'element-plus: draws no icon for %s',
    (value) => {
      const { input, prefix } = setup({ value, library: 'element-plus' })
      expect(input.value).toBe(value)
      expect(prefix()).toBeNull()
    },
  )

  it('draws no icon for an unknown name, and shows the name', () => {
    const { input, prefix } = setup({ value: 'NoSuchIcon', library: 'antd' })
    expect(input.value).toBe('NoSuchIcon')
    expect(prefix()).toBeNull()
  })

  it('renders the list when the popover opens', () => {
    const { open } = setup({ value: '', library: 'antd' })
    expect(items()).toEqual([])
    open()
    expect(items().length).toBeGreaterThan(0)
  })

  it.each([
    ['element', 'EDIT', 'el-icon-edit', /edit/],
    ['vant', 'Cart', 'cart-o', /cart/],
    ['antd', 'search', 'FileSearchOutlined', /search/i],
    ['antd3', 'SEARCH', 'file-search', /search/],
    ['element-plus', 'arrow', 'DArrowLeft', /arrow/i],
  ])('searches %s by name', (library, text, name, pattern) => {
    const { open } = setup({ value: '', library })
    open()
    const count = items().length
    search(text)
    expect(titles()).toContain(name)
    expect(titles().every((title) => pattern.test(title))).toBe(true)
    search('no such icon')
    expect(titles()).toEqual([])
    search('')
    expect(items().length).toBe(count)
  })
})

describe('icon values', () => {
  it('follows the value', () => {
    const { input } = setup({ value: 'el-icon-edit' })
    expect(input.value).toBe('el-icon-edit')
    act(() =>
      root!.render(React.createElement(LibraryIconSetter, { value: '' })),
    )
    expect(input.value).toBe('')
  })

  it('element form: writes a slot holding the component', () => {
    const { open, onChange } = setup({ library: 'antd', component: 'Icon' })
    open()
    pick('SearchOutlined')
    expect(onChange.mock.calls).toEqual([[slot('SearchOutlined')]])
  })

  it('element form: writes the given name prop', () => {
    const { open, onChange } = setup({
      library: 'vant',
      component: 'VanIcon',
      nameProp: 'name',
      value: slot('plus', 'VanIcon', 'name'),
    })
    open()
    pick('success')
    expect(onChange.mock.calls).toEqual([[slot('success', 'VanIcon', 'name')]])
  })

  it.each([
    ['written', slot('HomeOutlined')],
    ['exported', exportedSlot('HomeOutlined')],
    ['one node', { type: 'JSSlot', value: slot('HomeOutlined').value[0] }],
  ])('element form: reads a slot (%s)', (_, value) => {
    const { input, prefix, onChange } = setup({
      library: 'antd',
      component: 'Icon',
      value,
    })
    expect(input.value).toBe('HomeOutlined')
    expect(prefix()!.classList.contains('anticon-home')).toBe(true)
    expect(onChange).not.toHaveBeenCalled()
  })

  const icon = { library: 'antd', component: 'Icon' }
  const node = slot('HomeOutlined').value[0]!
  it.each<[string, object]>([
    ['another component', { ...icon, value: slot('HomeOutlined', 'Button') }],
    [
      'several nodes',
      { ...icon, value: { type: 'JSSlot', value: [node, node] } },
    ],
    ['an empty slot', { ...icon, value: { type: 'JSSlot', value: [] } }],
    ['a text slot', { ...icon, value: { type: 'JSSlot', value: 'text' } }],
    [
      'an icon with children',
      {
        ...icon,
        value: { type: 'JSSlot', value: [{ ...node, children: ['x'] }] },
      },
    ],
    [
      'a bound name',
      {
        ...icon,
        value: slot({ type: 'JSExpression', value: 'a' } as never),
      },
    ],
    ['a string', { ...icon, value: 'HomeOutlined' }],
    ['an expression', { ...icon, value: { type: 'JSExpression', value: 'a' } }],
    ['a slot in string form', { value: slot('el-icon-edit') }],
    [
      'an expression in string form',
      { value: { type: 'JSExpression', value: 'a' } },
    ],
  ])('keeps custom content: %s', (_, props) => {
    const { input, prefix, open, onChange } = setup(props)
    expect(input.value).toBe(CUSTOM)
    expect(prefix()).toBeNull()
    open()
    expect(onChange).not.toHaveBeenCalled()
    pick(titles()[0]!)
    expect(onChange).toHaveBeenCalledTimes(1)
  })

  it('clears the string form to an empty string', () => {
    const removeProp = vi.fn()
    const { clear, onChange } = setup({ value: 'el-icon-edit', removeProp })
    clear()
    expect(onChange.mock.calls).toEqual([['']])
    expect(removeProp).not.toHaveBeenCalled()
  })

  it.each([
    ['an icon', slot('HomeOutlined')],
    ['custom content', { type: 'JSSlot', value: [] }],
  ])('clears the element form by removing the prop: %s', (_, value) => {
    const removeProp = vi.fn()
    const { clear, onChange } = setup({ ...icon, value, removeProp })
    clear()
    expect(removeProp).toHaveBeenCalledTimes(1)
    expect(onChange).not.toHaveBeenCalled()
  })

  it('clears the element form without removeProp', () => {
    const { clear, onChange } = setup({ ...icon, value: slot('HomeOutlined') })
    clear()
    expect(onChange.mock.calls).toEqual([[undefined]])
  })

  it('has nothing to clear without a value', () => {
    setup(icon)
    expect(document.querySelector('.lc-icon-setter-clear')).toBeNull()
  })
})

describe('icons in a wrapper', () => {
  it('writes the icon in the wrapper', () => {
    const { open, onChange } = setup(elementPlus)
    open()
    pick('Search')
    expect(onChange.mock.calls).toEqual([[wrapped([svgIcon('Search')])]])
  })

  it.each([
    ['children in a list', wrapped([svgIcon('Edit')])],
    ['one child', wrapped(svgIcon('Edit'))],
    [
      'one node',
      { type: 'JSSlot', value: wrapped([svgIcon('Edit')]).value[0] },
    ],
    ['a bare icon', slot('Edit', 'ElSvgIcon', 'name')],
    [
      'exported',
      wrapped([{ ...svgIcon('Edit'), id: 'node_2', condition: true }], {
        id: 'node_1',
        props: {},
        hidden: false,
      }),
    ],
  ])('reads %s, and replaces it', (_, value) => {
    const { input, prefix, open, onChange } = setup({ ...elementPlus, value })
    expect(input.value).toBe('Edit')
    expect(prefix()!.tagName).toBe('svg')
    expect(onChange).not.toHaveBeenCalled()
    open()
    pick('Search')
    expect(onChange.mock.calls).toEqual([[wrapped([svgIcon('Search')])]])
  })

  it('keeps the props of the wrapper and of the icon', () => {
    const { open, onChange } = setup({
      ...elementPlus,
      value: wrapped([svgIcon('Edit', { class: 'a' })], {
        props: { size: 20, color: 'red' },
      }),
    })
    open()
    pick('Search')
    expect(onChange.mock.calls).toEqual([
      [
        wrapped([svgIcon('Search', { class: 'a' })], {
          props: { size: 20, color: 'red' },
        }),
      ],
    ])
  })

  it.each<[string, unknown]>([
    ['a string', 'Edit'],
    ['a text in the wrapper', wrapped('Edit')],
    ['an empty wrapper', wrapped([])],
    ['two icons in the wrapper', wrapped([svgIcon('Edit'), svgIcon('Plus')])],
    ['another component in the wrapper', wrapped(slot('Edit').value)],
    [
      'an icon in another component',
      wrapped([svgIcon('Edit')], { componentName: 'ElButton' }),
    ],
    ['a wrapper in a wrapper', wrapped(wrapped([svgIcon('Edit')]).value)],
    [
      'a wrapper and a text',
      { type: 'JSSlot', value: [...wrapped([svgIcon('Edit')]).value, 'x'] },
    ],
    ['an icon with content', wrapped([{ ...svgIcon('Edit'), children: 'x' }])],
    ['a bound name', wrapped([svgIcon({ type: 'JSExpression', value: 'a' })])],
  ])('keeps custom content: %s', (_, value) => {
    const { input, prefix, open, onChange } = setup({ ...elementPlus, value })
    expect(input.value).toBe(CUSTOM)
    expect(prefix()).toBeNull()
    open()
    expect(onChange).not.toHaveBeenCalled()
    pick('Search')
    expect(onChange.mock.calls).toEqual([[wrapped([svgIcon('Search')])]])
  })

  it('clears by removing the prop', () => {
    const removeProp = vi.fn()
    const value = wrapped([svgIcon('Edit')])
    const { clear, onChange } = setup({ ...elementPlus, value, removeProp })
    clear()
    expect(removeProp).toHaveBeenCalledTimes(1)
    expect(onChange).not.toHaveBeenCalled()
  })
})

describe('CIconSetter next to SlotSetter', () => {
  const antd: object = { library: 'antd', component: 'Icon', nameProp: 'type' }

  function choose(value: unknown, props = antd) {
    const field = {
      getValue: () => value,
      getDefaultValue: () => undefined,
      setValue: vi.fn(),
      path: ['icon'],
      node: { getPropValue: () => undefined, setPropValue: vi.fn() },
      isUseVariable: () => false,
    }
    const onChange = vi.fn()
    const before = JSON.stringify(value)
    const container = render(MixedSetter, {
      field,
      value,
      onChange,
      setters: [
        { componentName: 'CIconSetter', props },
        { componentName: 'SlotSetter' },
      ],
    })
    expect(field.setValue).not.toHaveBeenCalled()
    expect(onChange).not.toHaveBeenCalled()
    expect(JSON.stringify(value)).toBe(before)
    if (container.querySelector('.SlotSetter')) return 'SlotSetter'
    return container.querySelector('.lc-icon-setter') && 'CIconSetter'
  }

  it.each([
    ['no value', undefined],
    ['null', null],
    ['a string', 'x'],
    ['an icon slot', slot('SearchOutlined')],
    ['an exported icon slot', exportedSlot('SearchOutlined')],
    ['an Ant Design 3 icon slot', slot('search', 'AIcon')],
  ])('%s selects CIconSetter', (_, value) => {
    expect(choose(value)).toBe('CIconSetter')
  })

  it.each([
    ['an empty slot', { type: 'JSSlot', value: [] }],
    ['a text slot', { type: 'JSSlot', value: 'SearchOutlined' }],
    ['another component', slot('Title', 'Text')],
    [
      'two icons',
      {
        type: 'JSSlot',
        value: [...slot('SearchOutlined').value, ...slot('HomeOutlined').value],
      },
    ],
    [
      // `link` is also an icon name
      'a button with a text',
      {
        type: 'JSSlot',
        value: [
          { componentName: 'Button', props: { type: 'link', children: 'x' } },
        ],
      },
    ],
  ])('%s selects SlotSetter', (_, value) => {
    expect(choose(value)).toBe('SlotSetter')
  })

  it.each([
    ['an icon', wrapped([svgIcon('Search')])],
    ['one child', wrapped(svgIcon('Search'))],
    ['a bare icon', slot('Search', 'ElSvgIcon', 'name')],
    ['no value', undefined],
  ])('wrapper: %s selects CIconSetter', (_, value) => {
    expect(choose(value, elementPlus)).toBe('CIconSetter')
  })

  it.each([
    ['a text', wrapped('Search')],
    ['two icons', wrapped([svgIcon('Search'), svgIcon('Edit')])],
    [
      'an icon in a button',
      wrapped([svgIcon('Search')], { componentName: 'ElButton' }),
    ],
    // `Search` is also an icon name
    ['an input', slot('Search', 'ElInput', 'placeholder')],
  ])('wrapper: %s selects SlotSetter', (_, value) => {
    expect(choose(value, elementPlus)).toBe('SlotSetter')
  })

  it('wrapper: without a StringSetter, a string shows as custom content', () => {
    expect(choose('Search', elementPlus)).toBe('CIconSetter')
    const input = document.querySelector<HTMLInputElement>(
      '.lc-icon-setter input',
    )!
    expect(input.value).toBe(CUSTOM)
  })

  it.each([
    ['an input', slot('Search', 'Input', 'placeholder')],
    [
      'an icon in a button',
      wrapped(slot('SearchOutlined').value, { componentName: 'Button' }),
    ],
    ['an Element Plus icon', wrapped([svgIcon('Search')])],
  ])('other libraries: %s selects SlotSetter', (_, value) => {
    expect(choose(value)).toBe('SlotSetter')
  })

  it('does not match an expression', () => {
    const value = { type: 'JSExpression', value: 'this.state.icon' }
    const { condition, valueType, title } = registered('CIconSetter')
    expect(condition({ getValue: () => value })).toBe(false)
    expect(valueType).toEqual(['string', 'JSSlot'])
    expect(title).toMatchObject({ type: 'i18n' })
  })
})

describe.each<[string, object[]]>([
  ['SlotSetter', [{ componentName: 'SlotSetter' }]],
  [
    'SlotSetter with a condition',
    [
      {
        componentName: 'SlotSetter',
        condition: (field: any) => field.getValue()?.type === 'JSSlot',
      },
    ],
  ],
])('CIconSetter with a wrapper, %s and StringSetter', (_, slotSetter) => {
  describe.each([
    ['', []],
    [', bindable', [{ componentName: 'VariableSetter' }]],
  ])('in a list%s', (_, variable) => {
    /** The setter of a new node with `initial`, following its value. */
    function edit(initial: unknown) {
      let value = initial
      const onChange = vi.fn((next: unknown) => {
        value = next
        act(() => root!.render(React.createElement(MixedSetter, props())))
      })
      const field: any = {
        getValue: () => value,
        getDefaultValue: () => undefined,
        setValue: vi.fn(),
        path: ['icon'],
        node: {},
        isUseVariable: () => false,
      }
      const setters = [
        { componentName: 'CIconSetter', props: elementPlus },
        ...slotSetter,
        { componentName: 'StringSetter' },
        ...variable,
      ]
      const props = (): any => ({ field, value, onChange, setters })
      const container = render(MixedSetter, props())
      return {
        onChange,
        field,
        current: () =>
          ['lc-icon-setter', 'SlotSetter', 'StringSetter'].filter((name) =>
            container.querySelector(`.${name}`),
          ),
        input: () => container.querySelector('input')!,
        remount() {
          act(() => root!.unmount())
          root = createRoot(container)
          act(() => root!.render(React.createElement(MixedSetter, props())))
        },
        switchTo(name: string) {
          act(() => {
            fireEvent.click(container.querySelector('.ant-dropdown-trigger')!)
          })
          act(() => {
            fireEvent.click(
              document.querySelector(`[data-menu-id$="-${name}"]`)!,
            )
          })
        },
      }
    }

    it.each<[string, unknown, string]>([
      ['a string', 'Search', 'StringSetter'],
      ['no value', undefined, 'lc-icon-setter'],
      ['null', null, 'lc-icon-setter'],
      ['an empty string', '', 'lc-icon-setter'],
      ['a wrapped icon', wrapped([svgIcon('Search')]), 'lc-icon-setter'],
      ['other content', wrapped('Search'), 'SlotSetter'],
      ['an empty slot', { type: 'JSSlot', value: [] }, 'SlotSetter'],
    ])('opens %s', (_, value, expected) => {
      const { current, remount, onChange, field } = edit(value)
      expect(current()).toEqual([expected])
      remount()
      expect(current()).toEqual([expected])
      expect(onChange).not.toHaveBeenCalled()
      expect(field.setValue).not.toHaveBeenCalled()
    })

    it('edits a string as text', () => {
      const { current, input, onChange } = edit('Search')
      expect(input().value).toBe('Search')
      act(() => {
        fireEvent.change(input(), { target: { value: 'Edit' } })
      })
      expect(onChange.mock.calls).toEqual([['Edit']])
      expect(current()).toEqual(['StringSetter'])
      expect(input().value).toBe('Edit')
    })

    it('replaces a string by an icon', () => {
      const { current, input, onChange, field, switchTo } = edit('Search')
      switchTo('CIconSetter')
      expect(current()).toEqual(['lc-icon-setter'])
      expect(input().value).toBe(CUSTOM)
      expect(onChange).not.toHaveBeenCalled()
      expect(field.setValue).not.toHaveBeenCalled()
      act(() => input().click())
      pick('Edit')
      expect(onChange.mock.calls).toEqual([[wrapped([svgIcon('Edit')])]])
      expect(current()).toEqual(['lc-icon-setter'])
      expect(input().value).toBe('Edit')
    })
  })
})

describe('MixedSetter without a list', () => {
  it.each([
    ['no value', undefined, 'ArraySetter'],
    ['a string', 'x', 'StringSetter'],
    ['an icon slot', slot('SearchOutlined'), 'SlotSetter'],
  ])('%s selects no icon setter', (_, value, expected) => {
    const field = {
      getValue: () => value,
      getDefaultValue: () => undefined,
      path: ['any'],
      isUseVariable: () => false,
    }
    const container = render(MixedSetter, { field, value })
    expect(container.querySelector('.lc-icon-setter')).toBeNull()
    expect(container.querySelector(`.${expected}`)).not.toBeNull()
  })
})
