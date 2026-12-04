import '../fixtures/window'
import { Editor, globalContext } from '@cdlab996/lowcode-editor-core'
import { IPublicEnumDragObjectType } from '@cdlab996/lowcode-types'
import { fireEvent } from '@testing-library/react'
import { shellModelFactory } from '../../../engine/src/modules/shell-model-factory'
import { Designer } from '../../src/designer/designer'
import {
  Dragon,
  isInvalidPoint,
  isLocateEvent,
  isSameAs,
  isShaken,
  setShaken,
} from '../../src/designer/dragon'
import type { DocumentModel } from '../../src/document/document-model'
import type { Project } from '../../src/project/project'
import formSchema from '../fixtures/schema/form'

describe('Dragon', () => {
  let editor: Editor
  let designer: Designer
  let project: Project
  let doc: DocumentModel
  let dragon: Dragon

  beforeAll(() => {
    editor = new Editor()
    !globalContext.has(Editor) && globalContext.register(editor, Editor)
  })

  beforeEach(() => {
    designer = new Designer({ editor, shellModelFactory })
    project = designer.project
    doc = project.createDocument(formSchema)
    dragon = new Dragon(designer)
  })

  afterEach(() => {
    project.unload()
    project.mountSimulator(undefined)
    designer.purge()
    designer = null
    project = null
    dragon = null
  })

  it('drag NodeData with the drag API', () => {
    const dragStartMockFn = vi.fn()
    const dragMockFn = vi.fn()
    const dragEndMockFn = vi.fn()

    const offDragStart = dragon.onDragstart(dragStartMockFn)
    const offDrag = dragon.onDrag(dragMockFn)
    const offDragEnd = dragon.onDragend(dragEndMockFn)

    dragon.boost(
      {
        type: IPublicEnumDragObjectType.NodeData,
        data: [{ componentName: 'Button' }],
      },
      new MouseEvent('dragstart', { clientX: 100, clientY: 100 }),
    )

    // a drag API boost starts dragging at once, without a shake
    expect(dragStartMockFn).toHaveBeenCalledTimes(1)
    expect(dragon.dragging).toBeTruthy()

    fireEvent(
      document,
      new MouseEvent('dragover', { clientX: 108, clientY: 108 }),
    )
    fireEvent(
      document,
      new MouseEvent('dragover', { clientX: 110, clientY: 110 }),
    )
    expect(dragMockFn).toHaveBeenCalledTimes(2)

    fireEvent(
      document,
      new MouseEvent('dragend', { clientX: 118, clientY: 118 }),
    )
    expect(dragEndMockFn).toHaveBeenCalledTimes(1)
    expect(dragEndMockFn.mock.calls[0][0].dragObject.data).toEqual([
      { componentName: 'Button' },
    ])
    expect(dragon.dragging).toBeFalsy()

    // the listeners are gone after the drag ends
    fireEvent(
      document,
      new MouseEvent('dragover', { clientX: 120, clientY: 120 }),
    )
    expect(dragMockFn).toHaveBeenCalledTimes(2)

    offDragStart()
    offDrag()
    offDragEnd()
  })

  it('drag Node with the drag API', () => {
    const dragStartMockFn = vi.fn()
    const dragMockFn = vi.fn()
    const dragEndMockFn = vi.fn()

    const offDragStart = dragon.onDragstart(dragStartMockFn)
    const offDrag = dragon.onDrag(dragMockFn)
    const offDragEnd = dragon.onDragend(dragEndMockFn)

    const node = doc.getNode('node_k1ow3cbn')
    dragon.boost(
      {
        type: IPublicEnumDragObjectType.Node,
        nodes: [node],
      },
      new MouseEvent('dragstart', { clientX: 100, clientY: 100 }),
    )

    expect(dragStartMockFn).toHaveBeenCalledTimes(1)

    fireEvent(
      document,
      new MouseEvent('dragover', { clientX: 108, clientY: 108 }),
    )
    expect(dragMockFn).toHaveBeenCalledTimes(1)
    expect(dragMockFn.mock.calls[0][0].dragObject.nodes).toEqual([node])

    fireEvent(
      document,
      new MouseEvent('dragend', { clientX: 118, clientY: 118 }),
    )
    expect(dragEndMockFn).toHaveBeenCalledTimes(1)
    expect(dragEndMockFn.mock.calls[0][0].copy).toBe(false)
    expect(dragon.designer.dropLocation).toBeUndefined()

    offDragStart()
    offDrag()
    offDragEnd()
  })

  it('mouse NodeData', () => {
    const dragStartMockFn = vi.fn()
    const dragMockFn = vi.fn()
    const dragEndMockFn = vi.fn()

    const offDragStart = dragon.onDragstart(dragStartMockFn)

    const offDrag = dragon.onDrag(dragMockFn)

    const offDragEnd = dragon.onDragend(dragEndMockFn)

    dragon.boost(
      {
        type: IPublicEnumDragObjectType.NodeData,
        data: [{ componentName: 'Button' }],
      },
      new MouseEvent('mousedown', { clientX: 100, clientY: 100 }),
    )

    fireEvent.mouseMove(document, { clientX: 108, clientY: 108 })
    fireEvent.mouseMove(document, { clientX: 110, clientY: 110 })
    fireEvent.mouseUp(document, { clientX: 118, clientY: 118 })

    expect(dragStartMockFn).toHaveBeenCalledTimes(1)
    expect(dragMockFn).toHaveBeenCalledTimes(2)
    expect(dragEndMockFn).toHaveBeenCalledTimes(1)
  })

  it('mouse Node', () => {
    const dragStartMockFn = vi.fn()
    const dragMockFn = vi.fn()
    const dragEndMockFn = vi.fn()

    const offDragStart = dragon.onDragstart(dragStartMockFn)
    const offDrag = dragon.onDrag(dragMockFn)
    const offDragEnd = dragon.onDragend(dragEndMockFn)

    dragon.boost(
      {
        type: IPublicEnumDragObjectType.Node,
        nodes: [doc.getNode('node_k1ow3cbn')],
      },
      new MouseEvent('mousedown', { clientX: 100, clientY: 100 }),
    )

    // mouseDown mode does not fire dragStart until the pointer shakes
    expect(dragStartMockFn).not.toHaveBeenCalled()

    fireEvent.mouseMove(document, { clientX: 108, clientY: 108 })
    expect(dragStartMockFn).toHaveBeenCalledTimes(1)
    expect(dragMockFn).toHaveBeenCalledTimes(1)
    fireEvent.mouseMove(document, { clientX: 110, clientY: 110 })
    expect(dragMockFn).toHaveBeenCalledTimes(2)
    expect(dragon.dragging).toBeTruthy()

    fireEvent.mouseUp(document, { clientX: 118, clientY: 118 })

    expect(dragEndMockFn).toHaveBeenCalledTimes(1)

    offDragStart()
    offDrag()
    offDragEnd()
    dragMockFn.mockClear()

    dragon.boost(
      {
        type: IPublicEnumDragObjectType.Node,
        nodes: [doc.getNode('node_k1ow3cbn')],
      },
      new MouseEvent('mousedown', { clientX: 100, clientY: 100 }),
    )

    fireEvent.mouseMove(document, { clientX: 108, clientY: 108 })

    expect(dragMockFn).not.toHaveBeenCalled()
  })

  it('mouse Node & esc', () => {
    const dragStartMockFn = vi.fn()
    const dragMockFn = vi.fn()
    const dragEndMockFn = vi.fn()

    const offDragStart = dragon.onDragstart(dragStartMockFn)
    const offDrag = dragon.onDrag(dragMockFn)
    const offDragEnd = dragon.onDragend(dragEndMockFn)

    dragon.boost(
      {
        type: IPublicEnumDragObjectType.Node,
        nodes: [doc.getNode('node_k1ow3cbn')],
      },
      new MouseEvent('mousedown', { clientX: 100, clientY: 100 }),
    )

    fireEvent.keyDown(document, { keyCode: 27 })
    expect(dragon.designer.dropLocation).toBeUndefined()
  })

  it('mouse Node & copy', () => {
    const dragStartMockFn = vi.fn()
    const dragMockFn = vi.fn()
    const dragEndMockFn = vi.fn()

    const offDragStart = dragon.onDragstart(dragStartMockFn)
    const offDrag = dragon.onDrag(dragMockFn)
    const offDragEnd = dragon.onDragend(dragEndMockFn)

    dragon.boost(
      {
        type: IPublicEnumDragObjectType.Node,
        nodes: [doc.getNode('node_k1ow3cbn')],
      },
      new MouseEvent('mousedown', { clientX: 100, clientY: 100 }),
    )

    const mockFn1 = vi.fn()
    project.mountSimulator({ setCopyState: mockFn1 })
    expect(dragon.getSimulators().size).toBe(1)
    fireEvent.keyDown(document, { ctrlKey: true })
    expect(mockFn1).toHaveBeenCalled()
  })

  it('from', () => {
    const dragStartMockFn = vi.fn()
    const dragMockFn = vi.fn()
    const dragEndMockFn = vi.fn()

    const offDragStart = dragon.onDragstart(dragStartMockFn)
    const offDrag = dragon.onDrag(dragMockFn)
    const offDragEnd = dragon.onDragend(dragEndMockFn)
    const mockBoostFn = vi
      .fn((e) => {
        return {
          type: IPublicEnumDragObjectType.Node,
          nodes: [doc.getNode('node_k1ow3cbn')],
        }
      })
      .mockImplementationOnce(() => null)

    const offFrom = dragon.from(document, mockBoostFn)

    // Ignored mouseDown: wrong button
    fireEvent.mouseDown(document, { button: 2 })
    expect(dragStartMockFn).not.toHaveBeenCalled()

    // Ignored mouseDown: invalid dragObject
    fireEvent.mouseDown(document, { clientX: 100, clientY: 100 })
    expect(dragStartMockFn).not.toHaveBeenCalled()

    fireEvent.mouseDown(document, { clientX: 100, clientY: 100 })
    expect(dragStartMockFn).not.toHaveBeenCalled()

    fireEvent.mouseMove(document, { clientX: 108, clientY: 108 })
    expect(dragStartMockFn).toHaveBeenCalledTimes(1)
    expect(dragMockFn).toHaveBeenCalledTimes(1)
    fireEvent.mouseMove(document, { clientX: 110, clientY: 110 })
    expect(dragMockFn).toHaveBeenCalledTimes(2)
    expect(dragon.dragging).toBeTruthy()

    fireEvent.mouseUp(document, { clientX: 118, clientY: 118 })

    expect(dragEndMockFn).toHaveBeenCalledTimes(1)

    offDragStart()
    offDrag()
    offDragEnd()
    dragMockFn.mockClear()

    fireEvent.mouseMove(document, { clientX: 100, clientY: 100 })
    expect(dragMockFn).not.toHaveBeenCalled()

    offFrom()
    fireEvent.mouseMove(document, { clientX: 100, clientY: 100 })
    expect(dragMockFn).not.toHaveBeenCalled()
  })

  it('addSensor / removeSensor', () => {
    const sensor = {
      locate: () => {},
      sensorAvailable: true,
      isEnter: () => true,
      fixEvent: () => {},
      deactiveSensor: () => {},
    }
    const sensor2 = {}
    dragon.addSensor(sensor)
    expect(dragon.sensors.length).toBe(1)
    expect(dragon.activeSensor).toBeUndefined()
    dragon.boost(
      {
        type: IPublicEnumDragObjectType.NodeData,
        data: [{ componentName: 'Button' }],
      },
      new MouseEvent('mousedown', { clientX: 100, clientY: 100 }),
    )

    fireEvent.mouseMove(document, { clientX: 108, clientY: 108 })
    fireEvent.mouseMove(document, { clientX: 110, clientY: 110 })
    fireEvent.mouseUp(document, { clientX: 118, clientY: 118 })
    expect(dragon.activeSensor).toBe(sensor)
    // remove a non-existing sensor
    dragon.removeSensor(sensor2)
    expect(dragon.sensors.length).toBe(1)
    dragon.removeSensor(sensor)
    expect(dragon.sensors.length).toBe(0)
  })

  it('has sensor', () => {
    const mockFn1 = vi.fn()
    const mockDoc = document.createElement('iframe').contentWindow?.document
    dragon.addSensor({
      fixEvent: () => {},
      locate: () => {},
      contentDocument: mockDoc,
    })
    project.mountSimulator({
      setCopyState: mockFn1,
      setNativeSelection: () => {},
      clearState: () => {},
      setDraggingState: () => {},
    })

    const mockBoostFn = vi
      .fn((e) => {
        return {
          type: IPublicEnumDragObjectType.Node,
          nodes: [doc.getNode('node_k1ow3cbn')],
        }
      })
      .mockImplementationOnce(() => null)

    const offFrom = dragon.from(document, mockBoostFn)

    // TODO: find a way to mock iframe.currentDocument
    fireEvent.mouseDown(document, { clientX: 100, clientY: 100 })
  })
})

describe('exported helpers', () => {
  it('isLocateEvent', () => {
    expect(isLocateEvent({ type: 'LocateEvent' })).toBeTruthy()
  })
  it('isShaken', () => {
    expect(
      isShaken(
        { clientX: 1, clientY: 1, target: {} },
        { clientX: 1, clientY: 1, target: { other: 1 } },
      ),
    ).toBeTruthy()
    expect(isShaken({ shaken: true })).toBeTruthy()
    expect(
      isShaken({ clientX: 1, clientY: 1 }, { clientX: 2, clientY: 2 }),
    ).toBeFalsy()
    expect(
      isShaken({ clientX: 1, clientY: 1 }, { clientX: 3, clientY: 5 }),
    ).toBeTruthy()
  })
  it('setShaken', () => {
    const e = {}
    setShaken(e)
    expect(isShaken(e)).toBeTruthy()
  })

  it('isInvalidPoint', () => {
    expect(
      isInvalidPoint({ clientX: 0, clientY: 0 }, { clientX: 6, clientY: 1 }),
    ).toBeTruthy()
    expect(
      isInvalidPoint({ clientX: 0, clientY: 0 }, { clientX: 1, clientY: 6 }),
    ).toBeTruthy()
    expect(
      isInvalidPoint({ clientX: 0, clientY: 0 }, { clientX: 6, clientY: 6 }),
    ).toBeTruthy()
    expect(
      isInvalidPoint({ clientX: 1, clientY: 1 }, { clientX: 2, clientY: 1 }),
    ).toBeFalsy()
  })

  it('isSameAs', () => {
    expect(
      isSameAs({ clientX: 1, clientY: 1 }, { clientX: 1, clientY: 1 }),
    ).toBeTruthy()
    expect(
      isSameAs({ clientX: 1, clientY: 1 }, { clientX: 2, clientY: 1 }),
    ).toBeFalsy()
  })
})
