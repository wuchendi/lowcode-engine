// @vitest-environment jsdom
import './dom-setup'

import * as React from 'react'
import { act } from 'react'
import type { Root } from 'react-dom/client'
import { createRoot } from 'react-dom/client'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'

/** The setters by name, shown by the fields below. */
const setters: Record<string, React.ComponentType<any>> = vi.hoisted(() => ({}))

vi.mock('@cdlab996/lowcode-engine', async () => {
  const React = await import('react')
  const { engineMock } = await import('./engine-mock')
  return {
    ...engineMock({
      config: { get: () => false },
      setters: { get() {} },
    }),
    PopupContext: React.createContext({
      create: () => ({ send() {}, show() {}, close() {} }),
    }),
    createSettingFieldView: (field: any) => {
      const { setter } = field.config
      const { componentName, props } =
        typeof setter === 'string' ? { componentName: setter } : setter
      return React.createElement(setters[componentName], {
        ...props,
        key: field.id,
        field,
        value: field.getValue(),
        compact: field.config.forceInline ? 'row' : undefined,
        onChange: field.setValue,
      })
    },
  }
})

// jsdom has no scrollIntoView (an added item scrolls into view)
Element.prototype.scrollIntoView ??= () => {}

const { default: ArraySetter } = await import('../src/setter/array-setter')
const { default: ObjectSetter } = await import('../src/setter/object-setter')

Object.assign(setters, {
  ArraySetter: ArraySetter.component,
  ObjectSetter: ObjectSetter.component,
  StringSetter: ({ value, onChange }: any) =>
    React.createElement('input', {
      ref: (input: any) => {
        if (input) input.edit = onChange
      },
      'data-value': value,
    }),
})

const itemSetter = {
  componentName: 'ObjectSetter',
  initialValue: { label: 'New', value: null },
  props: {
    config: {
      items: [{ name: 'label', isRequired: true, setter: 'StringSetter' }],
    },
  },
}

let store: any
let nextId: number
let root: Root
let container: HTMLElement
/** What the list hands on, by its `onChange` or to its field. */
const onChange = vi.fn()

/** A setting field of the plain data in `store`, which keeps nulls. */
function createField(config: any, parent?: any) {
  const field: any = {
    id: `field-${nextId++}`,
    name: config.name,
    title: config.name,
    config,
    extraProps: config.extraProps ?? {},
    get path() {
      return [...(parent?.path ?? []), field.name]
    },
    getValue: () => (parent ? parent.getValue()?.[field.name] : store),
    getDefaultValue: () => undefined,
    setValue(value: any) {
      if (!parent) {
        onChange(value)
        return
      }
      field.assign(value)
      field.extraProps.setValue?.(field, value)
      render()
    },
    /** Sets the value, with nobody told. */
    assign(value: any) {
      if (!parent) {
        store = value
        return
      }
      const owner = parent.getValue()
      const copy = Array.isArray(owner) ? [...owner] : { ...owner }
      copy[field.name] = value
      parent.assign(copy)
    },
    getPropValue: (name: string) => field.getValue()?.[name],
    setKey(key: any) {
      field.name = key
    },
    createField: (child: any) => createField(child, field),
    onEffect: () => () => {},
    remove() {},
    purge() {},
  }
  return field
}

let list: any

function render() {
  root.render(
    React.createElement(ArraySetter.component as any, {
      field: list,
      value: store,
      itemSetter,
      onChange: list.setValue,
    }),
  )
}

const records = () => [
  { label: 'a', value: null, nested: { x: null, list: [null, 1] } },
  { label: 'b', value: 2 },
  { label: null, value: null },
]

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  nextId = 0
  store = records()
  list = createField({ name: 'options' })
  onChange.mockReset()
  onChange.mockImplementation((value) => {
    store = value
    render()
  })
  container = document.body.appendChild(document.createElement('div'))
  root = createRoot(container)
  act(render)
})

afterEach(() => {
  act(() => root.unmount())
  container.remove()
  vi.unstubAllGlobals()
})

const inputs = () => [...container.querySelectorAll<any>('input')]
const labels = () => inputs().map((input) => input.dataset.value)
const click = (selector: string, index = 0) =>
  act(() => container.querySelectorAll<HTMLElement>(selector)[index].click())

/** The list handed on `value`, and shows it. */
function expectHandedOn(value: any[]) {
  expect(onChange).toHaveBeenLastCalledWith(value)
  expect(onChange.mock.lastCall![0]).toStrictEqual(value)
  expect(labels()).toEqual(value.map((item) => item.label ?? undefined))
}

it('keeps nulls as it shows the records', () => {
  expect(labels()).toEqual(['a', 'b', undefined])
  expect(onChange).not.toHaveBeenCalled()
})

it('keeps nulls as another key is edited', () => {
  const [a, b, c] = records()
  act(() => inputs()[0].edit('a1'))
  expectHandedOn([{ ...a, label: 'a1' }, b, c])
  act(() => inputs()[1].edit('b1'))
  expectHandedOn([{ ...a, label: 'a1' }, { ...b, label: 'b1' }, c])
})

it('keeps nulls as a record is added', () => {
  click('.lc-setter-list-add button')
  expectHandedOn([...records(), { label: 'New', value: null }])
})

it('keeps nulls as a record is removed', () => {
  const [a, , c] = records()
  click('.lc-listitem-action', 1)
  expectHandedOn([a, c])
})

it('keeps nulls as the records are sorted', () => {
  const [a, b, c] = records()
  // Dragged with no target, a row goes to the end
  act(() => {
    container
      .querySelector('.lc-sortable-card')!
      .dispatchEvent(new Event('dragstart', { bubbles: true }))
    document.dispatchEvent(new Event('dragend'))
  })
  expectHandedOn([b, c, a])
})
