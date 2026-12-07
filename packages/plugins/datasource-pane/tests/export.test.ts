// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { createElement } from 'react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { createFakeMonaco } from '../../base-monaco-editor/tests/fake-monaco'

vi.mock('@cdlab996/lowcode-engine', () => import('./engine-mock'))
// The sources of the editor, with a fake Monaco
vi.mock(
  '@cdlab996/lowcode-plugin-base-monaco-editor',
  () => import('../../base-monaco-editor/src'),
)
vi.mock('react-copy-to-clipboard', () => ({
  CopyToClipboard: ({ text }: { text: string }) =>
    createElement('output', null, text),
}))

const { setMonacoLoader } = await import('../../base-monaco-editor/src')
const { DataSourceExport } = await import('../src/components/DataSourceExport')

let fake: ReturnType<typeof createFakeMonaco>
let markers: { owner: string }[]

beforeEach(() => {
  fake = createFakeMonaco()
  markers = []
  Object.assign(fake.monaco.editor, {
    getModels: () => fake.models,
    getModelMarkers: () => markers,
  })
  Reflect.deleteProperty(window, '__lowcodeMonacoLoading')
  setMonacoLoader(async () => fake.monaco as never)
})

afterEach(cleanup)

it('resets the export editor and no other', async () => {
  const other = fake.monaco.editor.createModel('other', 'typescript')
  render(
    createElement(DataSourceExport, {
      dataSourceTypes: [{ type: 'fetch' }] as never,
      dataSourceList: [{ id: 'users', type: 'fetch' }] as never,
    }),
  )
  await act(async () => {})
  const { model } = fake.editors[0]
  const text = model!.getValue()
  const copied = () => document.querySelector('output')?.textContent
  const reset = () => fireEvent.click(screen.getByText(/重\s*置/))
  expect(text).toContain('users')

  act(() => model!.edit('[]'))
  expect(copied()).toBe('[]')
  reset()
  expect(other.getValue()).toBe('other')
  expect(model!.getValue()).toBe(text)
  expect(copied()).toBe(text)

  // Also from an invalid text
  act(() => model!.edit('[]'))
  markers = [{ owner: 'json' }]
  act(() => model!.edit('['))
  reset()
  expect(model!.getValue()).toBe(text)
  expect(copied()).toBe(text)
})
