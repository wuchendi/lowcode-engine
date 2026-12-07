// @vitest-environment jsdom
import './dom-setup'

import { fireEvent } from '@testing-library/react'
import dayjs from 'dayjs'
import * as React from 'react'
import { act } from 'react'
import type { Root } from 'react-dom/client'
import { createRoot } from 'react-dom/client'
import { afterEach, describe, expect, it, vi } from 'vitest'

const registry = vi.hoisted(() => ({ setters: {} as Record<string, any> }))

vi.mock('@cdlab996/lowcode-engine', async () => {
  const React = await import('react')
  const getSetter = (name: string) => registry.setters[name]
  return {
    common: {
      utils: {
        intl: (value: unknown) => value,
        getLocale: () => 'en-US',
        createIntl: () => ({
          intl: (key: string) => key,
          intlNode: (key: string) => key,
          getLocale: () => 'en-US',
        }),
      },
    },
    commonUI: {
      // The engine's Title, as far as the switch menu needs it
      Title: ({ title }: any) =>
        React.createElement(
          'span',
          null,
          typeof title === 'string' ? title : (title['en-US'] ?? title.icon),
        ),
      PopupContext: React.createContext(null),
      Tip: () => null,
    },
    setters: {
      getSetter,
      getSettersMap: () => new Map(Object.entries(registry.setters)),
      createSetterContent: (name: string, props: object) => {
        const setter = getSetter(name)
        return React.createElement(setter.component ?? setter, props)
      },
    },
    event: { on() {}, off() {} },
    project: {},
    skeleton: {},
    material: {},
    config: { get() {} },
  }
})
vi.mock('@cdlab996/lowcode-plugin-base-monaco-editor', () => ({
  default: () => null,
}))

const { default: engineExt } = await import('../src')
const { default: ColorInput } = await import(
  '../src/setter/style-setter/components/color-input'
)
const setters = engineExt.setters as Record<string, any>
registry.setters = setters

const expression = { type: 'JSExpression', value: 'this.state.a' }
const DATE_SETTERS = [
  'DateSetter',
  'DateYearSetter',
  'DateMonthSetter',
  'TimePicker',
]

let root: Root | undefined

function mount(type: React.ComponentType<any>, props: object) {
  const container = document.createElement('div')
  document.body.appendChild(container)
  root = createRoot(container)
  act(() => root!.render(React.createElement(type, props)))
  return container
}

function unmount() {
  act(() => root?.unmount())
  root = undefined
  document.body.innerHTML = ''
}

function render(name: string, props: object = {}) {
  const onChange = vi.fn()
  const type = setters[name].component ?? setters[name]
  const container = mount(type, { onChange, ...props })
  const inputs = [...container.querySelectorAll('input')]
  return {
    container,
    inputs,
    input: inputs[0]!,
    onChange,
    update: (next: object) =>
      act(() => root!.render(React.createElement(type, { onChange, ...next }))),
  }
}

/** Types a text into a picker and confirms it. */
function type(input: HTMLInputElement, text: string) {
  act(() => {
    fireEvent.mouseDown(input)
    fireEvent.click(input)
    fireEvent.focus(input)
  })
  act(() => {
    fireEvent.change(input, { target: { value: text } })
  })
  act(() => {
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' })
  })
}

function clear(container: HTMLElement) {
  const button = container.querySelector(
    '.ant-picker-clear, .ant-input-clear-icon',
  )!
  act(() => {
    fireEvent.mouseDown(button)
    fireEvent.mouseUp(button)
    fireEvent.click(button)
  })
}

afterEach(unmount)

describe('registrations', () => {
  it.each([...DATE_SETTERS, 'DateRangeSetter', 'ColorSetter'])(
    '%s has a localized title and a value type',
    (name) => {
      const setter = setters[name]
      expect(setter.title).toEqual({
        type: 'i18n',
        'zh-CN': expect.any(String),
        'en-US': expect.any(String),
      })
      expect(setter.valueType).toEqual([
        name === 'DateRangeSetter' ? 'array' : 'string',
      ])
      expect(setter.recommend).toBeUndefined()
    },
  )

  const mixed = (list: unknown[], value: unknown) => {
    const onChange = vi.fn()
    const field = {
      path: ['a'],
      getValue: () => value,
      getDefaultValue: () => undefined,
      getMockOrValue: () => value,
      isUseVariable: () => value === expression,
      setValue: vi.fn(),
      node: { getPropValue: () => undefined, setPropValue: vi.fn() },
    }
    const container = mount(setters.MixedSetter, {
      field,
      setters: list,
      value,
      onChange,
    })
    return { container, field, onChange }
  }

  it.each([
    ['ColorSetter', 'ColorSetter', '#ff0000', '#ff0000', 'Color'],
    [
      'DateSetter',
      { componentName: 'DateSetter', props: { showTime: true } },
      '2026-12-06T10:20:30',
      '2026-12-06 10:20:30',
      'Date',
    ],
  ])('%s works in a setter list', (_, config, value, shown, title) => {
    const { container, onChange, field } = mixed(
      [config, 'StringSetter', 'JsonSetter', 'VariableSetter'],
      value,
    )
    expect(container.querySelector('input')!.value).toBe(shown)
    act(() => {
      fireEvent.click(
        container.querySelector('.lc-setter-actions .ant-dropdown-trigger')!,
      )
    })
    const item = document.querySelector('.ant-dropdown-menu-item')!
    expect(item.textContent).toBe(title)
    expect(onChange).not.toHaveBeenCalled()
    expect(field.setValue).not.toHaveBeenCalled()
  })

  it.each(['ColorSetter', 'DateSetter'])(
    '%s leaves a bound variable alone in a setter list',
    (name) => {
      const { container, onChange, field } = mixed(
        [name, 'StringSetter', 'VariableSetter'],
        expression,
      )
      expect(container.querySelector('.ant-picker, .ant-color-picker')).toBe(
        null,
      )
      expect(onChange).not.toHaveBeenCalled()
      expect(field.setValue).not.toHaveBeenCalled()
    },
  )
})

describe('ColorSetter', () => {
  it('shows and changes a color', () => {
    const { input, onChange } = render('ColorSetter', { value: '#ff0000' })
    expect(input.value).toBe('#ff0000')
    act(() => {
      fireEvent.change(input, { target: { value: 'red' } })
    })
    expect(onChange.mock.calls).toEqual([['red']])
  })

  it.each([
    [expression, ''],
    [{ a: 1 }, ''],
    [['#fff'], ''],
    [null, ''],
    ['not a color', 'not a color'],
    ['var(--primary)', 'var(--primary)'],
  ])('shows %j as %j without writing', (value, shown) => {
    const { input, onChange } = render('ColorSetter', { value })
    expect(input.value).toBe(shown)
    act(() => {
      fireEvent.focus(input)
      fireEvent.blur(input)
    })
    expect(onChange).not.toHaveBeenCalled()
  })

  it('removes the value when cleared', () => {
    const { container, input, onChange } = render('ColorSetter', {
      value: '#ff0000',
    })
    clear(container)
    act(() => {
      fireEvent.change(input, { target: { value: '' } })
    })
    expect(onChange.mock.calls).toEqual([[undefined], [undefined]])
  })

  it('shows the default value and the placeholder as hints only', () => {
    const { input, update, onChange } = render('ColorSetter', {
      defaultValue: '#00ff00',
    })
    expect(input.value).toBe('')
    expect(input.placeholder).toBe('#00ff00')
    update({ defaultValue: '#0000ff' })
    expect(input.placeholder).toBe('#0000ff')
    update({ defaultValue: '#0000ff', placeholder: 'Pick' })
    expect(input.placeholder).toBe('Pick')
    update({ defaultValue: expression })
    expect(input.placeholder).toBe('')
    update({ value: 'red' })
    expect(input.value).toBe('red')
    update({})
    expect(input.value).toBe('')
    expect(onChange).not.toHaveBeenCalled()
  })

  it('keeps the colors of the style setter: cleared, the key leaves', () => {
    const onStyleChange = vi.fn()
    const container = mount(ColorInput, {
      styleKey: 'color',
      styleData: { color: 'red' },
      onStyleChange,
    })
    expect(container.querySelector('input')!.value).toBe('red')
    clear(container)
    act(() => {
      fireEvent.change(container.querySelector('input')!, {
        target: { value: 'blue' },
      })
    })
    expect(onStyleChange.mock.calls).toEqual([
      [[{ styleKey: 'color', value: null }]],
      [[{ styleKey: 'color', value: 'blue' }]],
    ])
  })
})

describe('date setters', () => {
  it.each(
    [...DATE_SETTERS, 'DateRangeSetter'].flatMap((name) =>
      [
        expression,
        { a: 1 },
        ['x'],
        [expression, null],
        'not a date',
        '',
        null,
        true,
      ].map((value) => [name, value] as const),
    ),
  )('%s shows %j as empty without writing', (name, value) => {
    const { inputs, onChange } = render(name, { value })
    for (const input of inputs) {
      expect(input.value).toBe('')
      act(() => {
        fireEvent.focus(input)
        fireEvent.blur(input)
      })
    }
    expect(onChange).not.toHaveBeenCalled()
  })

  it('DateRangeSetter shows the good end of a range with a bad one', () => {
    const { inputs, onChange } = render('DateRangeSetter', {
      value: ['2026-12-06', 'bad'],
    })
    expect(inputs.map((input) => input.value)).toEqual(['2026-12-06', ''])
    expect(onChange).not.toHaveBeenCalled()
  })

  it.each([
    ['DateSetter', '2026-12-06'],
    ['DateYearSetter', '2026'],
    ['DateMonthSetter', '2026-12'],
    ['TimePicker', '10:20:30'],
    ['DateRangeSetter', ['2026-12-06', '2026-12-07']],
  ])('%s removes the value when cleared', (name, value) => {
    const { container, update, inputs, onChange } = render(name, { value })
    expect(inputs.map((input) => input.value)).toEqual([value].flat())
    clear(container)
    expect(onChange.mock.calls).toEqual([[undefined]])
    update({})
    expect(inputs.map((input) => input.value)).toEqual(inputs.map(() => ''))
  })

  it.each([
    ['DateSetter', '2026-12-08', dayjs('2026-12-08').format()],
    ['DateYearSetter', '2027', dayjs('2027-01-01').format()],
    ['DateMonthSetter', '2027-03', dayjs('2027-03-01').format()],
    ['TimePicker', '11:22:33', '11:22:33'],
  ])('%s stores %s as %s by default', (name, text, stored) => {
    const { input, onChange } = render(name)
    type(input, text)
    expect(onChange.mock.calls).toEqual([[stored]])
  })

  it.each([
    ['DateSetter', { format: 'DD/MM/YYYY' }, '06/12/2026', '08/12/2026'],
    [
      'DateSetter',
      { format: 'YYYY-MM-DD HH:mm', showTime: true },
      '2026-12-06 10:20',
      '2026-12-08 11:22',
    ],
    ['DateYearSetter', { format: 'YYYY' }, '2026', '2027'],
    ['DateMonthSetter', { format: 'MM/YYYY' }, '12/2026', '03/2027'],
    ['TimePicker', { format: 'HH:mm' }, '10:20', '11:22'],
  ])('%s reads and stores the format of %j', (name, props, value, next) => {
    const { input, onChange } = render(name, { ...props, value })
    expect(input.value).toBe(value)
    type(input, next)
    expect(onChange.mock.calls).toEqual([[next]])
  })

  it('DateRangeSetter reads and stores its format', () => {
    const { inputs, onChange } = render('DateRangeSetter', {
      format: 'DD/MM/YYYY',
      value: ['06/12/2026', '07/12/2026'],
    })
    expect(inputs.map((input) => input.value)).toEqual([
      '06/12/2026',
      '07/12/2026',
    ])
    type(inputs[0]!, '05/12/2026')
    type(inputs[1]!, '08/12/2026')
    expect(onChange).toHaveBeenLastCalledWith(['05/12/2026', '08/12/2026'])
  })

  it('shows a value of another format as empty, not as another date', () => {
    const { input } = render('DateSetter', {
      format: 'DD/MM/YYYY',
      value: '2026-12-06',
    })
    expect(input.value).toBe('')
  })

  it('reads a format with a time zone offset', () => {
    const format = 'YYYY-MM-DDTHH:mm:ssZ'
    const value = '2026-12-06T10:20:30+05:30'
    const { input } = render('DateSetter', { format, value })
    expect(input.value).toBe(dayjs(value).format(format))
  })

  it.each([...DATE_SETTERS, 'DateRangeSetter'])(
    '%s takes placeholder and disabled, and fills the pane',
    (name) => {
      const { container, inputs } = render(name, {
        placeholder: 'When',
        disabled: true,
      })
      for (const input of inputs) {
        expect(input.placeholder).toBe('When')
        expect(input.disabled).toBe(true)
      }
      const picker = container.querySelector<HTMLElement>('.ant-picker')!
      expect(picker.style.width).toBe('100%')
    },
  )

  it('DateRangeSetter takes a placeholder per end and showTime', () => {
    const { inputs } = render('DateRangeSetter', {
      placeholder: ['From', 'To'],
      showTime: true,
      value: ['2026-12-06T10:20:30', undefined],
    })
    expect(inputs.map((input) => input.placeholder)).toEqual(['From', 'To'])
    expect(inputs[0]!.value).toBe('2026-12-06 10:20:30')
  })
})
