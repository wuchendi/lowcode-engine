// @vitest-environment jsdom
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react'
import { createElement } from 'react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { createFakeMonaco } from '../../base-monaco-editor/tests/fake-monaco'

const project = vi.hoisted(() => ({ files: {} as Record<string, string> }))

// The sources of the editor, with a fake Monaco
vi.mock(
  '@cdlab996/lowcode-plugin-base-monaco-editor',
  () => import('../../base-monaco-editor/src'),
)
vi.mock('@cdlab996/lowcode-code-generator', () => ({
  materialPackages: async () => ({}),
  generateProject: async () => ({ files: { ...project.files }, warnings: [] }),
}))

const { setMonacoLoader } = await import('../../base-monaco-editor/src')
const { GeneratorButton } = await import('../src/generator-dialog')

const PAGE = 'src/pages/index.jsx'

let fake: ReturnType<typeof createFakeMonaco>
let resolveMonaco: () => void

const shown = () => {
  const open = fake.editors.filter((editor) => !editor.disposed)
  expect(open).toHaveLength(1)
  return open[0].getValue()
}

const fileNames = () =>
  [...document.querySelectorAll('.lowcode-code-generator-files li')].map(
    (item) => item.textContent,
  )

const click = (selector: string) => {
  const element = document.querySelector(selector)
  if (!element) throw new Error(`No ${selector}`)
  fireEvent.click(element)
}

/** Generates `files`, the project of the current page. */
async function open(files: Record<string, string>) {
  project.files = files
  click('#designer button')
  await waitFor(() => expect(fileNames()).toEqual(Object.keys(files).sort()))
}

const close = () => click('.ant-modal-close')

const select = (path: string) => fireEvent.click(screen.getByText(path))

beforeEach(() => {
  fake = createFakeMonaco()
  Reflect.deleteProperty(window, '__lowcodeMonacoLoading')
  const loading = new Promise<void>((resolve) => {
    resolveMonaco = resolve
  })
  setMonacoLoader(() => loading.then(() => fake.monaco as never))
  const ctx = {
    material: { getAssets: () => ({ packages: [] }) },
    project: { exportSchema: () => ({}) },
  }
  render(
    createElement(
      'div',
      { id: 'designer' },
      createElement(GeneratorButton, {
        ctx: ctx as never,
        framework: { framework: 'react' },
        name: 'app',
        intl: ((key: string) => key) as never,
      }),
    ),
  )
})

afterEach(cleanup)

it('shows the current page when it is opened again', async () => {
  resolveMonaco()
  await open({ [PAGE]: 'page 1', 'a.css': 'a 1', 'old.css': 'old' })
  await waitFor(() => expect(shown()).toBe('page 1'))

  // The page was the file shown
  close()
  await open({ [PAGE]: 'page 2', 'a.css': 'a 2' })
  await waitFor(() => expect(shown()).toBe('page 2'))

  // Another file was
  select('a.css')
  expect(shown()).toBe('a 2')
  close()
  await open({ [PAGE]: 'page 3', 'a.css': 'a 3' })
  await waitFor(() => expect(shown()).toBe('page 3'))
  select('a.css')
  expect(shown()).toBe('a 3')
  select(PAGE)
  expect(shown()).toBe('page 3')
  // Nothing of the generations before is left
  expect(fake.models.map((model) => model.text)).toEqual(['page 3'])
})

it('shows the current page after a close while Monaco loads', async () => {
  await open({ [PAGE]: 'page 1' })
  close()
  await act(async () => resolveMonaco())
  await open({ [PAGE]: 'page 2' })
  await waitFor(() => expect(shown()).toBe('page 2'))
})
