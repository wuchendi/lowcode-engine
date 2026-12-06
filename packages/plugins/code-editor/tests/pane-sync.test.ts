import type { IPublicTypeRootSchema } from '@cdlab996/lowcode-types'
import { describe, expect, it, vi } from 'vitest'
import {
  createBlockMerge,
  mergePaneSchema,
  onDocumentReplaced,
} from '../src/pane/sync'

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

describe('source pane: blocks inserted while it has unsaved edits', () => {
  const block = { state: '{}', functions: [] }
  const insert = (code: string, name: string) => {
    if (code.includes('broken')) throw new Error('cannot be extended')
    return `${code}+${name}`
  }
  const setup = () => {
    const merge = createBlockMerge(insert)
    merge.add('doc', 'search', block)
    return merge
  }

  it('puts the block into the edited code, once', () => {
    const merge = setup()
    const edited = merge.merge('doc', 'page+search', 'page edited')
    expect(edited).toBe('page edited+search')
    expect(merge.merge('doc', 'page+search', edited)).toBe(edited)
    // Taking it out again is an edit like any other
    expect(merge.merge('doc', 'page+search', 'page edited')).toBe('page edited')
  })

  it('leaves the other pages alone', () => {
    expect(setup().merge('other', 'page+search', 'edited')).toBe('edited')
  })

  it('waits for code that can be extended, at the latest on save', () => {
    const merge = setup()
    expect(merge.merge('doc', 'page+search', 'broken')).toBe('broken')
    expect(() => merge.merge('doc', 'page+search', 'broken', true)).toThrow(
      'cannot be extended',
    )
    expect(merge.merge('doc', 'page+search', 'fixed', true)).toBe(
      'fixed+search',
    )
  })

  it('follows undo and redo', () => {
    const merge = setup()
    merge.add('doc', 'table', block)
    const edited = merge.merge('doc', 'page+search+table', 'edited')
    expect(edited).toBe('edited+search+table')
    expect(merge.merge('doc', 'page+search', edited)).toBe('edited+search')
    expect(merge.merge('doc', 'page', 'edited+search')).toBe('edited')
    expect(merge.merge('doc', 'page+search', 'edited')).toBe('edited+search')
  })

  it('brings back a block redone after edits', () => {
    const merge = setup()
    merge.shown('doc', 'page+search')
    merge.shown('doc', 'page')
    expect(merge.merge('doc', 'page+search', 'edited')).toBe('edited+search')
  })

  it('keeps the code out of a block the user deleted from shown code', () => {
    const merge = setup()
    merge.shown('doc', 'page+search')
    expect(merge.merge('doc', 'page+search', 'page', true)).toBe('page')
  })

  it('drops a waiting block that was undone', () => {
    const merge = setup()
    merge.merge('doc', 'page+search', 'broken')
    expect(merge.merge('doc', 'page', 'fixed', true)).toBe('fixed')
  })
})
