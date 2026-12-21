// @vitest-environment jsdom
import './dom-setup'

import type { Setter } from '@cdlab996/lowcode-types'
import { fireEvent } from '@testing-library/react'
import * as React from 'react'
import { act } from 'react'
import type { Root } from 'react-dom/client'
import { createRoot } from 'react-dom/client'
import { afterEach, describe, expect, it, vi } from 'vitest'
import CustomIcon from '../src/components/custom-icon'
import BoolSetter from '../src/setter/bool-setter'
import ExpressionSetter from '../src/setter/expression-setter'
import { JsonEditor } from '../src/setter/json-setter'
import NumberSetter from '../src/setter/number-setter'
import RadioGroupSetter from '../src/setter/radiogroup-setter'
import SelectSetter from '../src/setter/select-setter'
import SlotSetter from '../src/setter/slot-setter'
import StringSetter from '../src/setter/string-setter'
import StyleSetter from '../src/setter/style-setter'
import TextAreaSetter from '../src/setter/textarea-setter'
import { fieldOf } from './engine-mock'

vi.mock('@cdlab996/lowcode-engine', async () => {
  const { engineMock } = await import('./engine-mock')
  return engineMock({
    project: {
      exportSchema: () => ({
        componentsTree: [
          { state: { count: 1 }, dataSource: { list: [{ id: 'users' }] } },
        ],
      }),
    },
  })
})

let container: HTMLDivElement | undefined

let root: Root | undefined

function render(
  type: React.ComponentType<any> | Setter,
  props: Record<string, unknown>,
) {
  container = document.createElement('div')
  document.body.appendChild(container)
  root = createRoot(container)
  act(() => {
    root!.render(
      'component' in type
        ? React.createElement(type.component, {
            field: fieldOf(props.value),
            ...type.defaultProps,
            ...props,
          })
        : React.createElement(type, props),
    )
  })
  return container
}

function unmount() {
  act(() => root?.unmount())
  root = undefined
}

afterEach(() => {
  unmount()
  document.body.innerHTML = ''
})

describe('setters', () => {
  // First: the symbols are added once, and go with the body of a test
  it('CustomIcon draws a bundled symbol without loading a script', () => {
    const root = render(CustomIcon, { type: 'icon-yinying' })
    expect(document.querySelector('script')).toBeNull()
    const use = root.querySelector('svg use')!
    expect(use.getAttribute('xlink:href') ?? use.getAttribute('href')).toBe(
      '#icon-yinying',
    )
    expect(document.getElementById('icon-yinying')?.tagName).toBe('symbol')
  })

  it('StringSetter shows and changes the value', () => {
    const onChange = vi.fn()
    const input = render(StringSetter, { value: 'a', onChange }).querySelector(
      'input',
    )!
    expect(input.value).toBe('a')
    act(() => {
      fireEvent.change(input, { target: { value: 'ab' } })
    })
    expect(onChange).toHaveBeenCalledWith('ab')
  })

  it('BoolSetter toggles the value', () => {
    const onChange = vi.fn()
    const root = render(BoolSetter, { value: false, onChange })
    act(() => {
      ;(root.querySelector('.ant-switch') as HTMLElement).click()
    })
    expect(onChange).toHaveBeenCalledWith(true)
  })

  it('NumberSetter gives numbers, none for an empty input', () => {
    const onChange = vi.fn()
    const input = render(NumberSetter, { value: 1, onChange }).querySelector(
      'input',
    )!
    expect(input.value).toBe('1')
    act(() => {
      fireEvent.change(input, { target: { value: '5' } })
    })
    act(() => {
      fireEvent.change(input, { target: { value: '' } })
    })
    act(() => {
      fireEvent.change(input, { target: { value: '0' } })
    })
    expect(onChange.mock.calls).toEqual([[5], [undefined], [0]])
  })

  it.each([
    ['StringSetter', StringSetter, 'a', 'b', ''],
    ['TextAreaSetter', TextAreaSetter, 'a', 'b', ''],
    ['NumberSetter', NumberSetter, 1, '2', 0],
  ] as const)(
    '%s removes the value when cleared, not from a list',
    (_, type, value, next, empty) => {
      const clear = (name: string | number, shown: unknown = value) => {
        const onChange = vi.fn()
        const input = render(type, {
          value: shown,
          field: fieldOf(shown, name),
          onChange,
        }).querySelector('input, textarea')!
        // A text input has no change event without one
        fireEvent.change(input, { target: { value: next } })
        fireEvent.change(input, { target: { value: '' } })
        unmount()
        return onChange.mock.lastCall
      }
      expect(clear('title')).toEqual([undefined])
      expect(clear('size1')).toEqual([undefined])
      expect(clear('0')).toEqual([empty])
      expect(clear(1)).toEqual([empty])
      expect(clear('___loopArgs___.0')).toEqual([empty])
      // A null of the page shows as no value
      const input = render(type, { value: null, onChange() {} }).querySelector(
        'input, textarea',
      ) as HTMLInputElement
      expect(input.value).toBe('')
    },
  )

  it('SlotSetter removes the value when turned off', () => {
    const onChange = vi.fn()
    const value = { type: 'JSSlot', value: [{ componentName: 'div' }] }
    const root = render(SlotSetter, { value, onChange })
    act(() => {
      ;(root.querySelector('.ant-switch') as HTMLElement).click()
    })
    expect(onChange.mock.calls).toEqual([[undefined]])
  })

  it('SelectSetter removes the value when cleared', () => {
    const onChange = vi.fn()
    const root = render(SelectSetter, {
      value: 'a',
      options: [{ title: 'A', value: 'a' }],
      hasClear: true,
      onChange,
    })
    const clear = root.querySelector('.ant-select-clear')!
    fireEvent.mouseDown(clear)
    fireEvent.click(clear)
    expect(onChange.mock.lastCall![0]).toBeUndefined()
  })

  it('SelectSetter lists the options of a group', () => {
    const onChange = vi.fn()
    const root = render(SelectSetter, {
      options: [
        {
          title: 'Edit',
          children: [
            { title: 'Copy', value: 'copy' },
            { title: 'Paste', value: 'paste' },
          ],
        },
      ],
      onChange,
    })
    fireEvent.mouseDown(root.querySelector('input')!)
    expect(document.querySelector('.ant-select-item-group')?.textContent).toBe(
      'Edit',
    )
    const options = [
      ...document.querySelectorAll('.ant-select-item-option-content'),
    ]
    expect(options.map((item) => item.textContent)).toEqual(['Copy', 'Paste'])
    fireEvent.click(options[1])
    expect(onChange).toHaveBeenCalledWith('paste')
  })

  it('ExpressionSetter completes the state and the data sources', () => {
    const root = render(ExpressionSetter, { onChange() {} })
    const input = root.querySelector('input')!
    fireEvent.mouseDown(input)
    fireEvent.mouseUp(input)
    const items = document.querySelectorAll('.code-input-value')
    expect([...items].map((item) => item.textContent)).toEqual([
      'this.state.count',
      'this.state.users',
    ])
  })

  it('JsonSetter keeps a null, and removes the value without text', () => {
    const onChange = vi.fn()
    const setter = new JsonEditor({
      value: { a: null },
      onChange,
      field: fieldOf() as never,
    })
    setter.setState = () => {}
    for (const code of ['null', '{ "a": null, "b": 1 }', '']) {
      setter.updateCode(code)
      setter.onDialogOk()
    }
    expect(onChange.mock.calls).toEqual([
      [null],
      [{ a: null, b: 1 }],
      [undefined],
    ])
  })

  it('StyleSetter removes a cleared key and keeps the nulls of the page', () => {
    const onChange = vi.fn()
    const root = render(StyleSetter, {
      value: { color: null, fontSize: '1px' },
      onChange,
      showModuleList: ['font'],
      isShowCssCode: false,
    })
    fireEvent.change(root.querySelector('input')!, { target: { value: '' } })
    expect(onChange.mock.lastCall![0]).toStrictEqual({ color: null })
  })

  it('RadioGroupSetter selects an option', () => {
    const onChange = vi.fn()
    const root = render(RadioGroupSetter, {
      value: 'small',
      options: [
        { title: 'Small', value: 'small' },
        { title: 'Large', value: 'large' },
      ],
      onChange,
    })
    const large = [...root.querySelectorAll('label')].find((item) =>
      item.textContent?.includes('Large'),
    ) as HTMLElement
    act(() => {
      ;(large.querySelector('input') ?? large).click()
    })
    expect(onChange).toHaveBeenCalledWith('large')
  })
})
