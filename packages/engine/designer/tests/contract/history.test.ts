import type { Designer } from '../../src/designer/designer'
import type { DocumentModel } from '../../src/document/document-model'
import type { Project } from '../../src/project/project'
import {
  createDesigner,
  createPageSchema,
  decodeState,
  settleHistory,
} from './fixtures/setup'

describe('contract: undo / redo', () => {
  let designer: Designer
  let project: Project
  let doc: DocumentModel

  beforeEach(() => {
    vi.useFakeTimers()
    ;({ designer, project } = createDesigner())
    doc = project.open(createPageSchema())!
    settleHistory()
  })

  afterEach(() => {
    project.unload()
    designer.purge()
    vi.useRealTimers()
  })

  /** Applies a change as its own history record and returns the schema after it. */
  function record(change: () => void) {
    change()
    settleHistory()
    return doc.export()
  }

  function expectUndoRedo(change: () => void) {
    const before = doc.export()
    const after = record(change)
    expect(after).not.toEqual(before)

    doc.history.back()
    expect(doc.export()).toEqual(before)

    doc.history.forward()
    expect(doc.export()).toEqual(after)
  }

  it('starts with nothing to undo or redo and unmodified', () => {
    expect(decodeState(doc.history.getState())).toEqual({
      canUndo: false,
      canRedo: false,
      modified: false,
    })
    expect(doc.history.isSavePoint()).toBe(false)
    expect(doc.isModified()).toBe(false)
  })

  it('undoes and redoes an insertion', () => {
    expectUndoRedo(() => {
      doc.insertNode(doc.getNode('right')!, {
        componentName: 'Text',
        id: 'added',
        props: { content: 'new' },
      })
    })
    expect(doc.getNode('added')?.parent?.id).toBe('right')

    doc.history.back()
    expect(doc.getNode('added')).toBeNull()
  })

  it('undoes and redoes a removal', () => {
    expectUndoRedo(() => doc.removeNode('left'))
    expect(doc.getNode('left')).toBeNull()
    expect(doc.getNode('text')).toBeNull()

    doc.history.back()
    expect(doc.getNode('text')?.parent?.id).toBe('left')
  })

  it('undoes and redoes a move', () => {
    expectUndoRedo(() => {
      doc.insertNode(doc.getNode('right')!, doc.getNode('text')!)
    })
    expect(doc.getNode('text')?.parent?.id).toBe('right')
    expect(doc.getNode('left')?.children?.size).toBe(0)

    doc.history.back()
    expect(doc.getNode('text')?.parent?.id).toBe('left')
    expect(doc.getNode('right')?.children?.size).toBe(0)
  })

  it('undoes and redoes a prop change', () => {
    expectUndoRedo(() => doc.getNode('text')!.setPropValue('content', 'bye'))
    expect(doc.getNode('text')?.getPropValue('content')).toBe('bye')

    doc.history.back()
    expect(doc.getNode('text')?.getPropValue('content')).toBe('hello')
  })

  it('walks back and forth over several records', () => {
    const initial = doc.export()
    const afterProp = record(() =>
      doc.getNode('text')!.setPropValue('content', 'bye'),
    )
    const afterRemove = record(() => doc.removeNode('right'))

    doc.history.back()
    expect(doc.export()).toEqual(afterProp)
    doc.history.back()
    expect(doc.export()).toEqual(initial)
    // nothing left to undo
    doc.history.back()
    expect(doc.export()).toEqual(initial)

    doc.history.forward()
    doc.history.forward()
    expect(doc.export()).toEqual(afterRemove)
    // nothing left to redo
    doc.history.forward()
    expect(doc.export()).toEqual(afterRemove)
  })

  it('records a batch of changes inside one session as a single step', () => {
    const initial = doc.export()

    const after = record(() => {
      doc.insertNode(doc.getNode('right')!, {
        componentName: 'Text',
        id: 'added',
      })
      doc.getNode('text')!.setPropValue('content', 'bye')
      doc.insertNode(doc.getNode('right')!, doc.getNode('text')!)
      doc.removeNode('dialog')
    })

    doc.history.back()
    expect(doc.export()).toEqual(initial)
    expect(decodeState(doc.history.getState()).canUndo).toBe(false)

    doc.history.forward()
    expect(doc.export()).toEqual(after)
    expect(decodeState(doc.history.getState()).canRedo).toBe(false)
  })

  it('tracks the save point', () => {
    record(() => doc.getNode('text')!.setPropValue('content', 'bye'))
    expect(doc.history.isSavePoint()).toBe(true)
    expect(doc.isModified()).toBe(true)

    doc.history.savePoint()
    expect(doc.history.isSavePoint()).toBe(false)
    expect(doc.isModified()).toBe(false)

    doc.history.back()
    expect(doc.history.isSavePoint()).toBe(true)

    doc.history.forward()
    expect(doc.history.isSavePoint()).toBe(false)

    record(() => doc.removeNode('right'))
    expect(doc.history.isSavePoint()).toBe(true)
  })

  it('emits the state with the right can-undo / can-redo flags', () => {
    const states: ReturnType<typeof decodeState>[] = []
    doc.history.onChangeState((state: number) =>
      states.push(decodeState(state)),
    )

    record(() => doc.getNode('text')!.setPropValue('content', 'bye'))
    expect(states.at(-1)).toEqual({
      canUndo: true,
      canRedo: false,
      modified: true,
    })

    doc.history.back()
    expect(states.at(-1)).toEqual({
      canUndo: false,
      canRedo: true,
      modified: false,
    })

    doc.history.forward()
    expect(states.at(-1)).toEqual({
      canUndo: true,
      canRedo: false,
      modified: true,
    })

    doc.history.savePoint()
    expect(states.at(-1)).toEqual({
      canUndo: true,
      canRedo: false,
      modified: false,
    })
    expect(states).toHaveLength(4)
  })

  it('emits the cursor with the restored schema', () => {
    const onCursor = vi.fn()
    doc.history.onChangeCursor(onCursor)
    const initial = doc.export()
    record(() => doc.removeNode('right'))

    doc.history.back()

    expect(onCursor).toHaveBeenCalledTimes(1)
    expect(JSON.parse(onCursor.mock.calls[0][0])).toEqual(initial)
  })

  it('drops the redo stack when a new change follows an undo', () => {
    const initial = doc.export()
    record(() => doc.getNode('text')!.setPropValue('content', 'bye'))
    doc.history.back()
    expect(decodeState(doc.history.getState()).canRedo).toBe(true)

    const states: ReturnType<typeof decodeState>[] = []
    doc.history.onChangeState((state: number) =>
      states.push(decodeState(state)),
    )
    const afterRemove = record(() => doc.removeNode('right'))

    expect(states.at(-1)).toEqual({
      canUndo: true,
      canRedo: false,
      modified: true,
    })
    doc.history.forward()
    expect(doc.export()).toEqual(afterRemove)
    expect(doc.getNode('text')?.getPropValue('content')).toBe('hello')

    doc.history.back()
    expect(doc.export()).toEqual(initial)
  })

  it('notifies the designer when the current history changes state', () => {
    const onHistoryChange = vi.fn()
    designer.editor.eventBus.on('designer.history.change', onHistoryChange)

    record(() => doc.getNode('text')!.setPropValue('content', 'bye'))

    expect(onHistoryChange).toHaveBeenCalledWith(doc.history)
  })
})
