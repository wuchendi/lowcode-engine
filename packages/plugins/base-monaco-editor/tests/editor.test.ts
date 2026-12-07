// @vitest-environment jsdom
import { act, cleanup, render } from '@testing-library/react'
import { createElement, useState } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import MonacoEditor, { setMonacoLoader } from '../src'
import type { ISingleMonacoEditorProps } from '../src/helper'
import { createFakeMonaco } from './fake-monaco'

type Fake = ReturnType<typeof createFakeMonaco>

const { MonacoDiffEditor } = MonacoEditor

let fake: Fake
let resolveMonaco: () => void

const editor = (props: ISingleMonacoEditorProps) =>
  createElement(MonacoEditor, props)

/** Lets Monaco load and the editors appear. */
const load = () => act(async () => resolveMonaco())

const type = (text: string, index = 0) =>
  act(() => fake.editors[index].model?.edit(text))

const undo = () => act(() => fake.editors[0].model?.undo())

const redo = () => act(() => fake.editors[0].model?.redo())

const texts = () => fake.models.map((model) => model.text)

beforeEach(() => {
  fake = createFakeMonaco()
  Reflect.deleteProperty(window, '__lowcodeMonacoLoading')
  const loading = new Promise<void>((resolve) => {
    resolveMonaco = resolve
  })
  setMonacoLoader(() => loading.then(() => fake.monaco as never))
})

afterEach(cleanup)

describe('value', () => {
  for (const readOnly of [true, false]) {
    it(`shows a changed value (readOnly: ${readOnly})`, async () => {
      const options = { readOnly }
      const { rerender } = render(editor({ value: 'a', options }))
      await load()
      expect(fake.editors[0].getValue()).toBe('a')
      rerender(editor({ value: 'b', options }))
      expect(fake.editors[0].getValue()).toBe('b')
      rerender(editor({ value: '', options }))
      expect(fake.editors[0].getValue()).toBe('')
    })
  }

  // The files of a project: one editor, its text and language change
  it('shows the current text of each file, also after a second opening', async () => {
    const file = (value: string, language: string) =>
      editor({ value, language, options: { readOnly: true } })
    const { rerender } = render(file('a1', 'css'))
    await load()
    rerender(file('b1', 'json'))
    expect(fake.editors[0].model).toMatchObject({
      text: 'b1',
      language: 'json',
    })
    rerender(file('a1', 'css'))
    rerender(file('a2', 'css'))
    expect(fake.editors[0].model).toMatchObject({ text: 'a2', language: 'css' })
    rerender(file('b2', 'json'))
    expect(fake.editors[0].model).toMatchObject({
      text: 'b2',
      language: 'json',
    })
    // Nothing of the texts shown before is left
    expect(texts()).toEqual(['b2'])
  })

  it('shows the value of after the load when it changes while Monaco loads', async () => {
    const { rerender } = render(editor({ value: 'a', language: 'json' }))
    rerender(editor({ value: 'b', language: 'css' }))
    await load()
    expect(fake.editors[0].model).toMatchObject({ text: 'b', language: 'css' })
  })

  it('shows the default value without a value', async () => {
    render(editor({ defaultValue: 'default' }))
    await load()
    expect(fake.editors[0].getValue()).toBe('default')
    expect(fake.editors[0].model?.undoStack).toEqual([])
  })

  it('reports a typed text, not a changed value', async () => {
    const onChange = vi.fn()
    const { rerender } = render(editor({ value: 'a', onChange }))
    await load()
    rerender(editor({ value: 'b', onChange }))
    expect(onChange).not.toHaveBeenCalled()
    type('bc')
    expect(onChange.mock.calls.map(([text]) => text)).toEqual(['bc'])
  })
})

// A parent that keeps the text to itself and passes the value it started with
describe('changes of the text under the same value', () => {
  const setup = async (value = 'a') => {
    const reported: string[] = []
    const props = { onChange: (text: string) => reported.push(text) }
    const { rerender } = render(editor({ value, ...props }))
    await load()
    return {
      reported,
      setValue: (next: string) => rerender(editor({ value: next, ...props })),
    }
  }

  it('reports nothing on opening', async () => {
    const { reported, setValue } = await setup()
    setValue('a')
    expect(reported).toEqual([])
  })

  it('reports a typed text that is deleted again', async () => {
    const { reported } = await setup()
    type('ab')
    type('a')
    expect(reported).toEqual(['ab', 'a'])
  })

  it('reports undo to the value, and redo', async () => {
    const { reported } = await setup()
    type('ab')
    undo()
    redo()
    expect(reported).toEqual(['ab', 'a', 'ab'])
  })

  it('reports undo of a value set after typing, and redo to it', async () => {
    const { reported, setValue } = await setup()
    type('ab')
    setValue('b')
    expect(fake.editors[0].getValue()).toBe('b')
    expect(reported).toEqual(['ab'])
    undo()
    undo()
    redo()
    redo()
    expect(reported).toEqual(['ab', 'ab', 'a', 'ab', 'b'])
  })

  it('reports a text set on the model by the parent', async () => {
    const { reported } = await setup()
    type('ab')
    act(() => fake.editors[0].model?.setValue('a'))
    expect(reported).toEqual(['ab', 'a'])
  })

  it('does not report a value whose line ends the model changes', async () => {
    const { reported, setValue } = await setup()
    setValue('b\r\nc')
    expect(fake.editors[0].getValue()).toBe('b\nc')
    expect(reported).toEqual([])
  })

  it('does not report back to a parent that rewrites the text', async () => {
    const reported: string[] = []
    const Trimming = () => {
      const [value, setValue] = useState('a')
      return editor({
        value,
        onChange: (text) => {
          reported.push(text)
          setValue(text.trim())
        },
      })
    }
    render(createElement(Trimming))
    await load()
    type('b ')
    expect(fake.editors[0].getValue()).toBe('b')
    expect(reported).toEqual(['b '])
  })
})

describe('unsaved text', () => {
  it('survives a render with the same value', async () => {
    const { rerender } = render(editor({ value: 'a' }))
    await load()
    const model = fake.editors[0].model
    type('typed')
    rerender(editor({ value: 'a', language: 'json', height: 300 }))
    expect(fake.editors[0].model).toBe(model)
    expect(fake.editors[0].getValue()).toBe('typed')
  })

  it('keeps the model and the undo stack when the typed text comes back as the value', async () => {
    const Controlled = () => {
      const [value, setValue] = useState('a')
      return editor({ value, onChange: setValue })
    }
    render(createElement(Controlled))
    await load()
    const model = fake.editors[0].model
    type('ab')
    type('abc')
    expect(fake.editors[0].model).toBe(model)
    expect(model?.undoStack).toEqual(['a', 'ab'])
  })

  it('can be undone to after another value replaced it', async () => {
    const { rerender } = render(editor({ value: 'a' }))
    await load()
    type('typed')
    rerender(editor({ value: 'b' }))
    expect(fake.editors[0].getValue()).toBe('b')
    expect(fake.editors[0].model?.undoStack).toEqual(['a', 'typed'])
  })
})

describe('models', () => {
  it('disposes every model of an editor, and only those', async () => {
    const pair = (first: boolean, value: string) =>
      createElement(
        'div',
        null,
        first &&
          createElement(MonacoEditor, {
            key: 1,
            value,
            options: { readOnly: true },
          }),
        createElement(MonacoEditor, { key: 2, value: 'other' }),
      )
    const { rerender, unmount } = render(pair(true, 'a'))
    await load()
    rerender(pair(true, 'b'))
    rerender(pair(true, 'c'))
    expect(texts().sort()).toEqual(['c', 'other'])
    rerender(pair(false, 'c'))
    expect(fake.editors.map((item) => item.disposed)).toEqual([true, false])
    expect(texts()).toEqual(['other'])
    expect(fake.editors[1].getValue()).toBe('other')
    unmount()
    expect(texts()).toEqual([])
  })

  it('disposes both models of a diff editor', async () => {
    const { unmount } = render(
      createElement(MonacoDiffEditor, { original: 'a', value: 'b' }),
    )
    await load()
    expect(texts()).toEqual(['a', 'b'])
    unmount()
    expect(texts()).toEqual([])
  })

  it('creates nothing when unmounted while Monaco loads', async () => {
    const { unmount } = render(editor({ value: 'a' }))
    unmount()
    await load()
    expect(fake.editors).toEqual([])
    expect(texts()).toEqual([])
  })
})
