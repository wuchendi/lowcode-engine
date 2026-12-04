import type { IPublicTypeRootSchema } from '@cdlab996/lowcode-types'
import { describe, expect, it, vi } from 'vitest'
import { mergePaneSchema, onDocumentReplaced } from '../src/pane/sync'

/** A document whose import and undo / redo listeners can be fired by hand. */
function fakeDocument() {
  type Listener = (...args: never[]) => void
  const imports = new Set<Listener>()
  const cursors = new Set<Listener>()
  const listen = (set: Set<Listener>) => (fn: Listener) => {
    set.add(fn)
    return () => {
      set.delete(fn)
    }
  }
  return {
    doc: {
      onImportSchema: listen(imports),
      history: { onChangeCursor: listen(cursors) },
    },
    importSchema: () => imports.forEach((fn) => fn()),
    undo: () => cursors.forEach((fn) => fn()),
  }
}

describe('source pane: document changes', () => {
  it('reports schema imports and undo / redo until disposed', () => {
    const { doc, importSchema, undo } = fakeDocument()
    const changed = vi.fn()
    const dispose = onDocumentReplaced(doc, changed)
    importSchema()
    undo()
    expect(changed).toHaveBeenCalledTimes(2)

    dispose()
    importSchema()
    undo()
    expect(changed).toHaveBeenCalledTimes(2)
  })
})

describe('source pane: save', () => {
  it('keeps the changes made outside the pane', () => {
    const latest: IPublicTypeRootSchema = {
      componentName: 'Page',
      fileName: 'page',
      id: 'page',
      props: {},
      state: { old: 1 },
      css: '.old {}',
      meta: { title: 'Changed outside' },
      children: [{ componentName: 'Button', id: 'added-outside', props: {} }],
    }
    const merged = mergePaneSchema(
      latest,
      ({ state: _state, ...rest }) => ({
        ...rest,
        state: { count: 0 },
        meta: { ...rest.meta, originCode: 'pane code' },
      }),
      '.pane {}',
    )
    expect(merged).toEqual({
      componentName: 'Page',
      fileName: 'page',
      id: 'page',
      props: {},
      state: { count: 0 },
      css: '.pane {}',
      meta: { title: 'Changed outside', originCode: 'pane code' },
      children: [{ componentName: 'Button', id: 'added-outside', props: {} }],
    })
  })

  it('keeps the latest schema when the editor is not ready', () => {
    const latest: IPublicTypeRootSchema = {
      componentName: 'Page',
      fileName: 'page',
      props: {},
      children: [{ componentName: 'Button', props: {} }],
    }
    expect(mergePaneSchema(latest, () => undefined, '.pane {}')).toEqual({
      ...latest,
      css: '.pane {}',
    })
  })
})
