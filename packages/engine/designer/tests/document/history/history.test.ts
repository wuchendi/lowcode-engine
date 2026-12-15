import '../../fixtures/window'
import { Editor, globalContext } from '@cdlab996/lowcode-engine-core'
import { nextTick } from '@cdlab996/lowcode-shared'
import { reactive } from '@vue/reactivity'
import { History } from '../../../src/document/history'

class Node {
  data: number
  children: Node[] = []

  constructor(data: number) {
    this.data = data
    return reactive(this) as Node
  }

  addNode(node: Node) {
    this.children.push(node)
  }

  toObject() {
    return {
      data: this.data,
      children: this.children.map((c) => c.toObject()),
    }
  }
}

let tree: Node = null
beforeEach(() => {
  // Sessions end on a timer
  vi.useFakeTimers()
  tree = new Node(1)
  tree.addNode(new Node(2))
})

afterEach(() => {
  vi.useRealTimers()
  tree = null
})

describe('History', () => {
  beforeAll(() => {
    const editor = new Editor()
    globalContext.register(editor, Editor)
    globalContext.register(editor, 'editor')
  })

  it('data function & records', async () => {
    const mockRedoFn = vi.fn()
    const mockDataFn = vi.fn()
    const history = new History<Node>(() => {
      const data = tree.toObject()
      mockDataFn(data)
      return data
    }, mockRedoFn)

    expect(mockDataFn).toHaveBeenCalledTimes(1)
    expect(mockDataFn).toHaveBeenCalledWith({
      data: 1,
      children: [{ data: 2, children: [] }],
    })
    // @ts-expect-error
    expect(history.session.data).toEqual({
      data: 1,
      children: [{ data: 2, children: [] }],
    })
    // @ts-expect-error
    expect(history.session.cursor).toBe(0)
    // @ts-expect-error
    expect(history.records).toHaveLength(1)

    tree.data = 3

    await nextTick()
    expect(mockDataFn).toHaveBeenCalledTimes(2)
    expect(mockDataFn).toHaveBeenCalledWith({
      data: 3,
      children: [{ data: 2, children: [] }],
    })
    // @ts-expect-error
    expect(history.session.data).toEqual({
      data: 3,
      children: [{ data: 2, children: [] }],
    })
    // @ts-expect-error
    expect(history.session.cursor).toBe(0)
    // @ts-expect-error
    expect(history.records).toHaveLength(1)

    // modify data after timeGap
    await vi.advanceTimersByTimeAsync(1200)
    tree.data = 5
    await nextTick()
    expect(mockDataFn).toHaveBeenCalledTimes(3)
    expect(mockDataFn).toHaveBeenCalledWith({
      data: 5,
      children: [{ data: 2, children: [] }],
    })
    // @ts-expect-error
    expect(history.session.data).toEqual({
      data: 5,
      children: [{ data: 2, children: [] }],
    })
    // @ts-expect-error
    expect(history.session.cursor).toBe(1)
    // @ts-expect-error
    expect(history.records).toHaveLength(2)

    // modify data after timeGap
    await vi.advanceTimersByTimeAsync(1200)
    tree.data = 7
    await nextTick()
    expect(mockDataFn).toHaveBeenCalledTimes(4)
    expect(mockDataFn).toHaveBeenCalledWith({
      data: 7,
      children: [{ data: 2, children: [] }],
    })
    // @ts-expect-error
    expect(history.session.data).toEqual({
      data: 7,
      children: [{ data: 2, children: [] }],
    })
  })

  it('isSavePoint & savePoint', async () => {
    const history = new History<Node>(
      () => {
        const data = tree.toObject()
        return data
      },
      () => {},
    )

    expect(history.isSavePoint()).toBeFalsy()

    await vi.advanceTimersByTimeAsync(1200)
    tree.data = 3
    await nextTick()
    expect(history.isSavePoint()).toBeTruthy()

    history.savePoint()
    expect(history.isSavePoint()).toBeFalsy()
  })

  it('go & forward & back & onCursor', async () => {
    const mockRedoFn = vi.fn()
    const mockCursorFn = vi.fn()
    const mockStateFn = vi.fn()
    const history = new History<Node>(
      () => {
        const data = tree.toObject()
        return data
      },
      (data) => {
        mockRedoFn(data)
      },
    )

    // undoable ❌ & redoable ❌ & modified ❌
    expect(history.getState()).toBe(0)

    await vi.advanceTimersByTimeAsync(1200)
    tree.data = 3
    await nextTick()

    await vi.advanceTimersByTimeAsync(1200)
    tree.data = 5
    await nextTick()

    await vi.advanceTimersByTimeAsync(1200)
    tree.data = 7
    await nextTick()

    const dataCursor0 = { data: 1, children: [{ data: 2, children: [] }] }
    const dataCursor1 = { data: 3, children: [{ data: 2, children: [] }] }
    const dataCursor2 = { data: 5, children: [{ data: 2, children: [] }] }
    const dataCursor3 = { data: 7, children: [{ data: 2, children: [] }] }

    // redoable ❌
    expect(history.getState()).toBe(7 - 2)

    const off1 = history.onCursor(mockCursorFn)
    const off2 = history.onStateChange(mockStateFn)

    // @ts-expect-error
    expect(history.records).toHaveLength(4)
    // @ts-expect-error
    expect(history.session.cursor).toBe(3)

    // step 1
    history.back()
    expect(mockCursorFn).toHaveBeenNthCalledWith(1, dataCursor2)
    expect(mockStateFn).toHaveBeenNthCalledWith(1, 7)
    expect(mockRedoFn).toHaveBeenNthCalledWith(1, dataCursor2)

    // step 2
    history.back()
    expect(mockCursorFn).toHaveBeenNthCalledWith(2, dataCursor1)
    expect(mockStateFn).toHaveBeenNthCalledWith(2, 7)
    expect(mockRedoFn).toHaveBeenNthCalledWith(2, dataCursor1)

    // step 3
    history.back()
    expect(mockCursorFn).toHaveBeenNthCalledWith(3, dataCursor0)
    expect(mockStateFn).toHaveBeenNthCalledWith(3, 7 - 4 - 1)
    expect(mockRedoFn).toHaveBeenNthCalledWith(3, dataCursor0)

    // step 4
    history.forward()
    expect(mockCursorFn).toHaveBeenNthCalledWith(4, dataCursor1)
    expect(mockStateFn).toHaveBeenNthCalledWith(4, 7)
    expect(mockRedoFn).toHaveBeenNthCalledWith(4, dataCursor1)

    // step 5
    history.forward()
    expect(mockCursorFn).toHaveBeenNthCalledWith(5, dataCursor2)
    expect(mockStateFn).toHaveBeenNthCalledWith(5, 7)
    expect(mockRedoFn).toHaveBeenNthCalledWith(5, dataCursor2)

    // step 6
    history.go(3)
    expect(mockCursorFn).toHaveBeenNthCalledWith(6, dataCursor3)
    expect(mockStateFn).toHaveBeenNthCalledWith(6, 7 - 2)
    expect(mockRedoFn).toHaveBeenNthCalledWith(6, dataCursor3)

    // step 7
    history.go(0)
    expect(mockCursorFn).toHaveBeenNthCalledWith(7, dataCursor0)
    expect(mockStateFn).toHaveBeenNthCalledWith(7, 7 - 4 - 1)
    expect(mockRedoFn).toHaveBeenNthCalledWith(7, dataCursor0)

    off1()
    off2()
    mockStateFn.mockClear()
    mockCursorFn.mockClear()
    history.go(1)
    expect(mockStateFn).not.toHaveBeenCalled()
    expect(mockCursorFn).not.toHaveBeenCalled()
  })

  it('go() - edge case of cursor', async () => {
    const mockRedoFn = vi.fn()
    const mockCursorFn = vi.fn()
    const mockStateFn = vi.fn()
    const history = new History<Node>(
      () => {
        const data = tree.toObject()
        return data
      },
      (data) => {
        mockRedoFn(data)
      },
    )

    await vi.advanceTimersByTimeAsync(1200)
    tree.data = 3
    await nextTick()

    await vi.advanceTimersByTimeAsync(1200)
    tree.data = 5
    await nextTick()

    history.go(-1)
    // @ts-expect-error
    expect(history.session.cursor).toBe(0)

    history.go(3)
    // @ts-expect-error
    expect(history.session.cursor).toBe(2)
  })

  it('destroy()', async () => {
    const history = new History<Node>(
      () => {
        const data = tree.toObject()
        return data
      },
      (data) => {
        mockRedoFn(data)
      },
    )

    history.destroy()
    // @ts-expect-error
    expect(history.records).toHaveLength(0)
  })

  it('destroy() disposes the data reaction', async () => {
    const mockDataFn = vi.fn()
    const history = new History<Node>(
      () => {
        const data = tree.toObject()
        mockDataFn(data)
        return data
      },
      () => {},
    )
    expect(mockDataFn).toHaveBeenCalledTimes(1)

    history.destroy()
    tree.data = 3
    await nextTick()

    expect(mockDataFn).toHaveBeenCalledTimes(1)
  })

  it('destroy() removes the statechange and cursor listeners', () => {
    const history = new History<Node>(
      () => tree.toObject(),
      () => {},
    )
    const onStateChange = vi.fn()
    const onChangeCursor = vi.fn()
    history.onStateChange(onStateChange)
    history.onChangeCursor(onChangeCursor)

    history.destroy()
    // @ts-expect-error
    history.emitter.emit('statechange')
    // @ts-expect-error
    history.emitter.emit('cursor')

    expect(onStateChange).not.toHaveBeenCalled()
    expect(onChangeCursor).not.toHaveBeenCalled()
  })

  it('records a pending change before going, and not the restored data', async () => {
    const history = new History<Node>(
      () => tree.toObject(),
      (data) => {
        tree.data = data.data
      },
    )

    await vi.advanceTimersByTimeAsync(1200)
    tree.data = 3
    // Not recorded yet: going back records it first
    history.back()
    // @ts-expect-error
    expect(history.records).toHaveLength(2)
    expect(tree.data).toBe(1)

    await nextTick()
    // @ts-expect-error
    expect(history.records).toHaveLength(2)
    // @ts-expect-error
    expect(history.session.cursor).toBe(0)
  })
})

describe('History - errors', () => {
  beforeAll(() => {
    globalContext.replace(Editor, null)
  })

  it('no editor', () => {
    const history = new History<Node>(
      () => {
        const data = tree.toObject()
        return data
      },
      (data) => {},
    )

    history.back()
    history.forward()
  })

  it('no session', () => {
    const history = new History<Node>(
      () => {
        const data = tree.toObject()
        return data
      },
      (data) => {},
    )

    // @ts-expect-error
    history.session = undefined
    history.back()
    history.forward()
    history.savePoint()
  })
})
