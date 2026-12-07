// @vitest-environment jsdom
import './dom-setup'

import * as React from 'react'
import { act } from 'react'
import type { Root } from 'react-dom/client'
import { createRoot } from 'react-dom/client'
import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('@cdlab996/lowcode-engine', async () => {
  const React = await import('react')
  return {
    common: {},
    commonUI: {
      Title: () => null,
      PopupContext: React.createContext(null),
      createSettingFieldView: (field: { id: string }) =>
        React.createElement('span', { className: 'item', 'data-id': field.id }),
    },
  }
})

// jsdom has no scrollIntoView (an added item scrolls into view)
Element.prototype.scrollIntoView ??= () => {}

const { ListSetter } = await import('../src/setter/array-setter')

/**
 * A minimal stand-in for the engine's setting fields: an item reads and
 * writes the parent value at its key and reports changes through
 * `extraProps.setValue`, like `SettingPropEntry` does.
 */
interface FakeItem {
  id: string
  name: string | number
  getValue(): any
  setValue(value: any): void
  setKey(key: string | number): void
  remove(): void
  purge(): void
}

function createParent(initial: any[]) {
  let nextId = 0
  const items: FakeItem[] = []
  const parent = {
    id: 'list',
    path: ['list'],
    value: initial,
    getValue: () => parent.value,
    setValue: (value: any[]) => {
      parent.value = value
    },
    createField(config: any) {
      let own: any
      const item: FakeItem = {
        id: `item-${nextId++}`,
        name: config.name,
        getValue: () => own,
        setValue(value) {
          own = value
          config.extraProps.setValue({ path: ['list', item.name] })
        },
        setKey(key) {
          item.name = key
        },
        remove() {},
        purge() {},
      }
      items.push(item)
      return item
    },
  }
  return { parent, items }
}

let root: Root | undefined

function renderList(initial: any[]) {
  const { parent, items } = createParent(initial)
  const container = document.createElement('div')
  document.body.appendChild(container)
  root = createRoot(container)
  const ref = React.createRef<InstanceType<typeof ListSetter>>()
  const onChange = vi.fn()
  const render = (value: any[]) => {
    root!.render(
      React.createElement(ListSetter, {
        ref,
        value,
        field: parent as any,
        onChange,
      }),
    )
  }
  // A controlled setter: the new value comes back as props
  onChange.mockImplementation((value: any[]) => {
    parent.value = value
    render(value)
  })
  act(() => render(initial))
  const shown = () =>
    [...container.querySelectorAll('.item')].map((node) =>
      items.find((item) => item.id === node.getAttribute('data-id')),
    ) as FakeItem[]
  return { parent, ref, onChange, shown }
}

afterEach(() => {
  act(() => root?.unmount())
  root = undefined
  document.body.innerHTML = ''
})

describe('ArraySetter', () => {
  it('edits the item at its current position after a removal', () => {
    const { parent, ref, shown } = renderList(['a', 'b', 'c'])
    act(() => ref.current!.onRemove(shown()[0] as any))
    expect(parent.value).toEqual(['b', 'c'])

    act(() => shown()[0]!.setValue("b'"))
    expect(parent.value).toEqual(["b'", 'c'])
  })

  it('reorders the items and the emitted value on sort', () => {
    const { parent, ref, onChange, shown } = renderList(['a', 'b', 'c'])
    const [a, b, c] = shown()
    act(() => ref.current!.onSort([c!.id, a!.id, b!.id]))
    expect(onChange).toHaveBeenLastCalledWith(['c', 'a', 'b'])
    expect(shown()).toEqual([c, a, b])

    act(() => c!.setValue("c'"))
    expect(parent.value).toEqual(["c'", 'a', 'b'])
  })

  it('does not mutate props.value on remove or add', () => {
    const value = ['a', 'b', 'c']
    const { parent, ref, shown } = renderList(value)
    act(() => ref.current!.onRemove(shown()[1] as any))
    expect(value).toEqual(['a', 'b', 'c'])

    const afterRemove = parent.value
    act(() => ref.current!.onAdd('d' as any))
    expect(afterRemove).toEqual(['a', 'c'])
    expect(parent.value).toEqual(['a', 'c', 'd'])
  })

  it('removes and purges the removed item field', () => {
    const { ref, shown } = renderList(['a', 'b'])
    const [a, b] = shown()
    const calls: string[] = []
    b!.remove = () => calls.push('remove')
    b!.purge = () => calls.push('purge')
    a!.purge = vi.fn()
    act(() => ref.current!.onRemove(b as any))
    expect(calls).toEqual(['remove', 'purge'])
    expect(a!.purge).not.toHaveBeenCalled()
  })
})
