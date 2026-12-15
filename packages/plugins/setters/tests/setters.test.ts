// @vitest-environment jsdom
import './dom-setup'

import { fireEvent } from '@testing-library/react'
import * as React from 'react'
import { act } from 'react'
import type { Root } from 'react-dom/client'
import { createRoot } from 'react-dom/client'
import { afterEach, describe, expect, it, vi } from 'vitest'
import CustomIcon from '../src/components/custom-icon'
import BoolSetter from '../src/setter/bool-setter'
import JsonSetter from '../src/setter/json-setter'
import NumberSetter from '../src/setter/number-setter'
import RadioGroupSetter from '../src/setter/radiogroup-setter'
import SelectSetter from '../src/setter/select-setter'
import SlotSetter from '../src/setter/slot-setter'
import StringSetter from '../src/setter/string-setter'
import StyleSetter from '../src/setter/style-setter'
import TextAreaSetter from '../src/setter/textarea-setter'

vi.mock('@cdlab996/lowcode-engine', async () => {
  const { engineMock } = await import('./engine-mock')
  return engineMock()
})

let container: HTMLDivElement | undefined

let root: Root | undefined

function render(type: React.ComponentType<any>, props: object) {
  container = document.createElement('div')
  document.body.appendChild(container)
  root = createRoot(container)
  act(() => {
    root!.render(React.createElement(type, props))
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
      const clear = (field: object, shown: unknown = value) => {
        const onChange = vi.fn()
        const input = render(type, {
          value: shown,
          field: { ...field, getValue: () => shown },
          onChange,
        }).querySelector('input, textarea')!
        // A text input has no change event without one
        fireEvent.change(input, { target: { value: next } })
        fireEvent.change(input, { target: { value: '' } })
        unmount()
        return onChange.mock.lastCall
      }
      expect(clear({ name: 'title' })).toEqual([undefined])
      expect(clear({ name: 'size1' })).toEqual([undefined])
      expect(clear({ name: '0' })).toEqual([empty])
      expect(clear({ name: 1 })).toEqual([empty])
      expect(clear({ name: '___loopArgs___.0' })).toEqual([empty])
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

  it('JsonSetter keeps a null, and removes the value without text', () => {
    const onChange = vi.fn()
    const removeProp = vi.fn()
    const setter = new JsonSetter({ value: { a: null }, onChange, removeProp })
    setter.setState = () => {}
    for (const code of ['null', '{ "a": null, "b": 1 }', '']) {
      setter.updateCode(code)
      setter.onDialogOk()
    }
    expect(onChange.mock.calls).toEqual([[null], [{ a: null, b: 1 }]])
    expect(removeProp).toHaveBeenCalledOnce()
  })

  it('StyleSetter removes a cleared key and keeps the nulls of the page', () => {
    const onChange = vi.fn()
    const setter = new StyleSetter({
      value: { color: null, width: '1px', opacity: 0 },
      onChange,
    } as never)
    setter.state = { styleData: setter.props.value! }
    setter.setState = () => {}
    setter.onStyleChange([
      { styleKey: 'width', value: null },
      { styleKey: 'opacity', value: undefined },
    ])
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

  it('CustomIcon draws a bundled symbol without loading a script', () => {
    const root = render(CustomIcon, { type: 'icon-yinying' })
    expect(document.querySelector('script')).toBeNull()
    const use = root.querySelector('svg use')!
    expect(use.getAttribute('xlink:href') ?? use.getAttribute('href')).toBe(
      '#icon-yinying',
    )
    expect(document.getElementById('icon-yinying')?.tagName).toBe('symbol')
  })
})
