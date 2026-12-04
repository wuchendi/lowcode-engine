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
import LibraryIconSetter from '../src/setter/library-icon-setter'
import NumberSetter from '../src/setter/number-setter'
import RadioGroupSetter from '../src/setter/radiogroup-setter'
import StringSetter from '../src/setter/string-setter'

vi.mock('@cdlab996/lowcode-engine', () => ({ common: {} }))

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
  it('LibraryIconSetter lists the icons of the given library', () => {
    const open = (props: object) => {
      // (typed getDerivedStateFromProps: not a ComponentType<any>)
      const root = render(LibraryIconSetter as never, props)
      act(() => {
        ;(root.querySelector('.lc-icon-setter input') as HTMLElement).click()
      })
      return [...document.body.querySelectorAll('.lowcode-icon-list li i')]
    }
    // Element UI class names by default
    const element = open({ value: '', onChange: vi.fn() })
    expect(element.length).toBeGreaterThan(100)
    expect(element[0]!.className).toMatch(/^el-icon-/)
    unmount()
    document.body.innerHTML = ''

    // Vant: the value is the icon name, shown with the van-icon classes
    const onChange = vi.fn()
    const vant = open({ value: '', library: 'vant', onChange })
    expect(vant[0]!.className).toBe('van-icon van-icon-success')
    act(() => {
      ;(vant[0]!.parentElement as HTMLElement).click()
    })
    expect(onChange).toHaveBeenCalledWith('success')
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

  it('NumberSetter gives numbers, 0 for an empty input', () => {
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
    expect(onChange.mock.calls).toEqual([[5], [0]])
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
