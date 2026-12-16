// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { message } from 'antd'
import { createElement } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createFakeMonaco } from '../../base-monaco-editor/tests/fake-monaco'

// The sources of the editor, with a fake Monaco
vi.mock(
  '@cdlab996/lowcode-plugin-base-monaco-editor',
  () => import('../../base-monaco-editor/src'),
)

const { setMonacoLoader } = await import('../../base-monaco-editor/src')
const { CodeEditorPane } = await import('../src/pane')
const { createFunctionRequests } = await import('../src/pane/requests')
const { createBlockMerge, createUnsavedCode } = await import('../src/pane/sync')

const saved = { js: 'code', css: '.saved {}' }

let fake: ReturnType<typeof createFakeMonaco>
let importSchema: (next: object) => void
let first: ReturnType<typeof createDocument>
let switchTo: (doc: ReturnType<typeof createDocument>) => void
let insertBlock: (doc: ReturnType<typeof createDocument>) => void
let requests: ReturnType<typeof createFunctionRequests>
let unsaved: ReturnType<typeof createUnsavedCode>

/** The text of a page: what a page without any starts with, if empty. */
const createDocument = (id: string, js?: string, css?: string) => {
  const listeners = new Set<() => void>()
  let root: any = { componentName: 'Page', id, css, meta: { originCode: js } }
  return {
    id,
    exportSchema: () => structuredClone(root),
    importSchema: (next: object) => {
      root = next
      for (const listener of [...listeners]) listener()
    },
    onImportSchema: (fn: () => void) => {
      listeners.add(fn)
      return () => listeners.delete(fn)
    },
    history: { onChangeCursor: () => () => {} },
    code: () => ({ js: root.meta.originCode, css: root.css }),
  }
}

let project: any

const openDocument = (doc: typeof first) => act(async () => switchTo(doc))

/** The open editors: of the code, of the css. */
const editors = () => fake.editors.filter((editor) => !editor.disposed)
const shown = () => {
  const find = (language: string) =>
    editors().find((editor) => editor.model?.language === language)
  return {
    js: find('typescript')?.getValue(),
    css: find('css')?.getValue(),
  }
}
const inPage = () => first.code()

const save = () => fireEvent.click(document.querySelector('button.ant-btn')!)

beforeEach(async () => {
  fake = createFakeMonaco()
  Reflect.deleteProperty(window, '__lowcodeMonacoLoading')
  setMonacoLoader(async () => fake.monaco as never)
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  )

  first = createDocument('doc', saved.js, saved.css)
  importSchema = first.importSchema
  project = {
    currentDocument: first,
    onChangeDocument: (fn: (doc: typeof first) => void) => {
      onChangeDocument = fn
      fn(project.currentDocument)
      return () => {}
    },
  }
  let onChangeDocument: (doc: typeof first) => void
  const on: Record<string, (data?: unknown) => void> = {}
  switchTo = (doc) => {
    project.currentDocument = doc
    onChangeDocument(doc)
  }
  const framework = {
    globals: {},
    initialCode: () => 'initial',
    transform: () => ({ state: {}, methods: {}, lifeCycles: {}, meta: {} }),
    insertFunction: (
      code: string,
      { functionName }: { functionName: string },
    ) => {
      if (code === 'unreadable') throw new Error(code)
      return `${code}\n${functionName}() {}`
    },
    insertBlock: (code: string, name: string) => `${code} ${name}`,
    loadTypes: async () => [],
  }
  const blocks = createBlockMerge(framework.insertBlock)
  insertBlock = (doc) => {
    const root = doc.exportSchema()
    root.meta.originCode = `${root.meta.originCode} block`
    doc.importSchema(root)
    blocks.add(doc.id, 'block', { state: '', functions: [] })
    on['codeEditor:insertBlock']()
  }
  requests = createFunctionRequests()
  unsaved = createUnsavedCode()
  render(
    createElement(CodeEditorPane, {
      project,
      canvas: { rerender() {} },
      material: { getAssets: () => ({ packages: [] }) },
      events: {
        on: (name: string, fn: () => void) => {
          on[name] = fn
          return () => {}
        },
      },
      framework,
      blocks,
      requests,
      unsaved,
    } as never),
  )
  await act(async () => {})
  // The editor of a tab appears with it
  await act(async () => fireEvent.click(screen.getByText('index.css')))
  expect(shown()).toEqual(saved)
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

for (const [index, tab] of (['js', 'css'] as const).entries()) {
  describe(`source pane: saving ${tab}`, () => {
    const change = (fn: (model: any) => void) =>
      act(() => fn(fake.editors[index].model))
    const type = (text: string) => change((model) => model.edit(text))

    it('saves the text as it was after typing and deleting', () => {
      type(`${saved[tab]} `)
      type(saved[tab])
      save()
      expect(inPage()).toEqual(saved)
    })

    it('saves what undo and redo lead to', () => {
      type('typed')
      change((model) => model.undo())
      save()
      expect(inPage()).toEqual(saved)
      change((model) => model.redo())
      save()
      expect(inPage()).toEqual({ ...saved, [tab]: 'typed' })
    })

    it('saves the text typed before and after another save', () => {
      type('first')
      save()
      type('second')
      type('first')
      save()
      expect(inPage()).toEqual({ ...saved, [tab]: 'first' })
    })

    it('follows the page again after typing and deleting', () => {
      type('typed')
      type(saved[tab])
      const outside = { js: 'outside', css: '.outside {}' }
      act(() =>
        importSchema({
          ...first.exportSchema(),
          css: outside.css,
          meta: { originCode: outside.js },
        }),
      )
      expect(shown()).toEqual(outside)
      save()
      expect(inPage()).toEqual(outside)
      // To the text before, and to the one from outside again
      change((model) => model.undo())
      change((model) => model.redo())
      save()
      expect(inPage()).toEqual(shown())
      expect(inPage()).toEqual(outside)
    })

    it('keeps and saves the edit when the page changes meanwhile', () => {
      type('typed')
      act(() =>
        importSchema({
          ...first.exportSchema(),
          css: '.o {}',
          meta: { originCode: 'o' },
        }),
      )
      expect(shown()).toEqual({ ...saved, [tab]: 'typed' })
      save()
      expect(inPage()).toEqual(shown())
    })
  })
}

describe('source pane: the pages of a project', () => {
  const typeInto = (language: string, text: string) =>
    act(() =>
      editors()
        .find((editor) => editor.model?.language === language)!
        .model!.edit(text),
    )
  const languages = { js: 'typescript', css: 'css' }

  for (const tab of ['js', 'css'] as const) {
    const type = (text: string) => typeInto(languages[tab], text)

    it(`shows and saves the ${tab} of another page with the same text`, async () => {
      const second = createDocument('second', saved.js, saved.css)
      type('typed')
      await openDocument(second)
      expect(shown()).toEqual(saved)
      save()
      expect(second.code()).toEqual(saved)
      expect(inPage()).toEqual(saved)
    })

    it(`keeps the ${tab} of two new pages apart`, async () => {
      const pages = [createDocument('a'), createDocument('b')]
      const start = { js: 'initial', css: '' }
      await openDocument(pages[0])
      type('typed')
      await openDocument(pages[1])
      expect(shown()).toEqual(start)
      save()
      expect(pages[1].code()).toEqual(start)
      await openDocument(pages[0])
      save()
      expect(pages[0].code()).toEqual({ ...start, [tab]: 'typed' })
    })

    it(`shows the unsaved ${tab} again, each page its own`, async () => {
      const second = createDocument('second', saved.js, saved.css)
      type('typed first')
      await openDocument(second)
      type('typed second')
      await openDocument(first)
      expect(shown()).toEqual({ ...saved, [tab]: 'typed first' })
      expect(inPage()).toEqual(saved)
      await openDocument(second)
      expect(shown()).toEqual({ ...saved, [tab]: 'typed second' })
      save()
      expect(second.code()).toEqual(shown())
      expect(inPage()).toEqual(saved)
      await openDocument(first)
      save()
      expect(inPage()).toEqual({ ...saved, [tab]: 'typed first' })
    })

    it(`keeps the unsaved ${tab} of a page opened again while shown`, async () => {
      type('typed')
      await openDocument(first)
      expect(shown()).toEqual({ ...saved, [tab]: 'typed' })
      save()
      expect(inPage()).toEqual(shown())
    })

    it(`keeps the unsaved ${tab} when its page changed meanwhile`, async () => {
      const second = createDocument('second', saved.js, saved.css)
      type('typed')
      await openDocument(second)
      importSchema({
        ...first.exportSchema(),
        css: '.o {}',
        meta: { originCode: 'o' },
      })
      expect(shown()).toEqual(saved)
      await openDocument(first)
      expect(shown()).toEqual({ ...saved, [tab]: 'typed' })
    })

    it(`follows the page to the ${tab} it had when opened again`, async () => {
      const second = createDocument('second', saved.js, saved.css)
      type('typed')
      await openDocument(second)
      await openDocument(first)
      type(saved[tab])
      await act(async () =>
        importSchema({
          ...first.exportSchema(),
          ...(tab === 'css'
            ? { css: 'typed' }
            : { meta: { originCode: 'typed' } }),
        }),
      )
      expect(shown()).toEqual({ ...saved, [tab]: 'typed' })
    })

    it(`does not undo the ${tab} into that of another page`, async () => {
      const second = createDocument('second', 'other', '.other {}')
      type('typed')
      await openDocument(second)
      act(() => {
        for (const editor of editors()) editor.model?.undo()
      })
      expect(shown()).toEqual({ js: 'other', css: '.other {}' })
    })
  }

  it('shows the changed code of a page without unsaved text', async () => {
    const second = createDocument('second', saved.js, saved.css)
    await openDocument(second)
    importSchema({
      ...first.exportSchema(),
      css: '.o {}',
      meta: { originCode: 'o' },
    })
    await openDocument(first)
    expect(shown()).toEqual({ js: 'o', css: '.o {}' })
  })

  it('brings a block inserted meanwhile into the unsaved code', async () => {
    const second = createDocument('second', saved.js, saved.css)
    typeInto('typescript', 'typed')
    await openDocument(second)
    typeInto('typescript', 'other')
    await act(async () => insertBlock(first))
    expect(shown().js).toBe('other')
    await openDocument(first)
    expect(shown().js).toBe('typed block')
    await openDocument(second)
    expect(shown().js).toBe('other')
    await openDocument(first)
    expect(shown().js).toBe('typed block')
    // Out again
    await act(async () =>
      importSchema({ ...first.exportSchema(), meta: { originCode: 'code' } }),
    )
    expect(shown().js).toBe('typed')
  })

  it('tells the unsaved code of the page shown', async () => {
    const second = createDocument('second', saved.js, saved.css)
    expect(unsaved.read()).toBeUndefined()
    typeInto('typescript', 'typed')
    expect(unsaved.read()).toBe('typed')
    // At once, before the editors are there
    await act(async () => {
      switchTo(second)
      expect(unsaved.read()).toBeUndefined()
    })
    expect(unsaved.read()).toBeUndefined()
    await openDocument(first)
    expect(unsaved.read()).toBe('typed')
  })

  it('merges into the page just opened, not into the one before', async () => {
    const second = createDocument('second', saved.js, saved.css)
    typeInto('typescript', 'typed')
    await openDocument(second)
    typeInto('typescript', 'other')
    await act(async () => {
      switchTo(first)
      insertBlock(first)
    })
    expect(shown().js).toBe('typed block')
    await openDocument(second)
    expect(shown().js).toBe('other')
  })

  it('adds a function to the code and goes to it', async () => {
    vi.useFakeTimers()
    try {
      typeInto('typescript', 'typed')
      act(() =>
        requests.send({
          doc: project.currentDocument,
          add: true,
          functionName: 'load',
        }),
      )
      expect(shown()).toEqual({ ...saved, js: 'typed\nload() {}' })
      expect(unsaved.read()).toBe('typed\nload() {}')
      // Only to show: the code stays
      act(() =>
        requests.send({
          doc: project.currentDocument,
          add: false,
          functionName: 'load',
        }),
      )
      expect(unsaved.read()).toBe('typed\nload() {}')
    } finally {
      vi.useRealTimers()
    }
  })

  it('keeps code that takes no function', async () => {
    // Its own root would still render after the test
    const error = vi.spyOn(message, 'error').mockReturnValue(null as never)
    typeInto('typescript', 'unreadable')
    await act(async () =>
      requests.send({
        doc: project.currentDocument,
        add: true,
        functionName: 'load',
      }),
    )
    expect(shown().js).toBe('unreadable')
    expect(error).toHaveBeenCalledExactlyOnceWith('unreadable')
    error.mockRestore()
  })

  it('leaves a page alone that a function was not added to', async () => {
    const doc = project.currentDocument
    await openDocument(createDocument('second', saved.js, saved.css))
    act(() => requests.send({ doc, add: true, functionName: 'load' }))
    expect(shown()).toEqual(saved)
  })

  it('forgets the text of a removed page', async () => {
    typeInto('typescript', 'typed')
    // The same id again, like a project imported anew
    await openDocument(createDocument('doc', saved.js, saved.css))
    expect(shown()).toEqual(saved)
    expect(unsaved.read()).toBeUndefined()
  })
})
