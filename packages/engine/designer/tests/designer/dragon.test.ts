import type { Container } from '@cdlab996/lowcode-shared'
import '../fixtures/window'
import { createServices } from '@cdlab996/lowcode-engine-core'
import { IPublicEnumDragObjectType } from '@cdlab996/lowcode-types'
import { fireEvent } from '@testing-library/react'
import { shellModelFactory } from '../../../engine/src/shell-model-factory'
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
  let services: Container
  let designer: Designer
  let project: Project
  let doc: DocumentModel
  let dragon: Dragon

  beforeAll(() => {
    services = createServices()
  })

  beforeEach(() => {
    designer = new Designer({ services, shellModelFactory })
    project = designer.project
    doc = project.createDocument(formSchema)
    dragon = new Dragon(designer)
  })

  afterEach(() => {
    project.unload()
    project.mountSimulator(undefined)
    designer.dispose()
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

    fireEvent.mouseMove(document, { buttons: 1, clientX: 108, clientY: 108 })
    fireEvent.mouseMove(document, { buttons: 1, clientX: 110, clientY: 110 })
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

    fireEvent.mouseMove(document, { buttons: 1, clientX: 108, clientY: 108 })
    expect(dragStartMockFn).toHaveBeenCalledTimes(1)
    expect(dragMockFn).toHaveBeenCalledTimes(1)
    fireEvent.mouseMove(document, { buttons: 1, clientX: 110, clientY: 110 })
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

    fireEvent.mouseMove(document, { buttons: 1, clientX: 108, clientY: 108 })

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

  it('shows whether a drag moves or copies', () => {
    const setDragging = vi.fn()
    project.mountSimulator({
      setDragging,
      setNativeSelection: () => {},
      dispose: () => {},
    } as any)
    const shown = () => setDragging.mock.lastCall?.[0]
    const start = () =>
      dragon.boost(
        {
          type: IPublicEnumDragObjectType.Node,
          nodes: [doc.getNode('node_k1ow3cbn')],
        },
        new MouseEvent('mousedown', { clientX: 100, clientY: 100 }),
      )
    const move = (init: object = {}) =>
      fireEvent.mouseMove(document, {
        buttons: 1,
        clientX: 108,
        clientY: 108,
        ...init,
      })
    const { classList } = document.documentElement

    start()
    fireEvent.keyDown(document, { ctrlKey: true })
    expect(setDragging).not.toHaveBeenCalled()
    fireEvent.keyUp(document)
    move()
    expect(shown()).toBe('move')
    expect(classList.contains('lc-cursor-dragging')).toBe(true)
    fireEvent.keyDown(document, { ctrlKey: true })
    expect(shown()).toBe('copy')
    expect(classList.contains('lc-cursor-copy')).toBe(true)
    fireEvent.keyUp(document)
    expect(shown()).toBe('move')
    fireEvent.mouseUp(document, { clientX: 108, clientY: 108 })
    expect(shown()).toBeNull()
    expect(classList.contains('lc-cursor-dragging')).toBe(false)

    start()
    fireEvent.keyDown(document, { ctrlKey: true })
    move({ ctrlKey: true })
    expect(shown()).toBe('copy')
    fireEvent.mouseUp(document, { clientX: 108, clientY: 108 })
    expect(shown()).toBeNull()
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

    fireEvent.mouseMove(document, { buttons: 1, clientX: 108, clientY: 108 })
    expect(dragStartMockFn).toHaveBeenCalledTimes(1)
    expect(dragMockFn).toHaveBeenCalledTimes(1)
    fireEvent.mouseMove(document, { buttons: 1, clientX: 110, clientY: 110 })
    expect(dragMockFn).toHaveBeenCalledTimes(2)
    expect(dragon.dragging).toBeTruthy()

    fireEvent.mouseUp(document, { clientX: 118, clientY: 118 })

    expect(dragEndMockFn).toHaveBeenCalledTimes(1)

    offDragStart()
    offDrag()
    offDragEnd()
    dragMockFn.mockClear()

    fireEvent.mouseMove(document, { buttons: 1, clientX: 100, clientY: 100 })
    expect(dragMockFn).not.toHaveBeenCalled()

    offFrom()
    fireEvent.mouseMove(document, { buttons: 1, clientX: 100, clientY: 100 })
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

    fireEvent.mouseMove(document, { buttons: 1, clientX: 108, clientY: 108 })
    fireEvent.mouseMove(document, { buttons: 1, clientX: 110, clientY: 110 })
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
      setDragging: mockFn1,
      setNativeSelection: () => {},
      dispose: () => {},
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

describe('the end of a drag', () => {
  const services = createServices()
  let designer: Designer
  let doc: DocumentModel
  let dragon: Dragon
  let sensor: any
  let dragend: ReturnType<typeof vi.fn>

  /** The sensor covers x < 500 and refuses x < 100. */
  const inSensor = 300
  const refused = 50
  const outside = 600

  const boost = (dragObject?: any) =>
    dragon.boost(
      dragObject ?? {
        type: IPublicEnumDragObjectType.NodeData,
        data: [{ componentName: 'Button' }],
      },
      new MouseEvent('mousedown', { clientX: 900, clientY: 100 }),
    )
  const move = (clientX: number, buttons = 1) =>
    fireEvent.mouseMove(document, { buttons, clientX, clientY: 100 })
  const release = (clientX: number) =>
    fireEvent.mouseUp(document, { clientX, clientY: 100 })
  const schema = () => JSON.stringify(doc.schema)
  const buttons = () => schema().split('"Button"').length

  beforeEach(() => {
    designer = new Designer({ services, shellModelFactory })
    doc = designer.project.createDocument(formSchema)
    dragon = designer.dragon
    dragend = vi.fn()
    dragon.onDragend(dragend)
    sensor = {
      sensorAvailable: true,
      isEnter: (e: any) => e.globalX < 500,
      fixEvent: (e: any) => e,
      deactiveSensor: vi.fn(),
      locate: vi.fn((e: any) =>
        e.globalX < 100
          ? null
          : designer.createLocation({
              target: doc.rootNode,
              detail: { type: 'Children', index: 0, valid: true },
              source: 'test',
              event: e,
            } as any),
      ),
    }
    dragon.addSensor(sensor)
  })

  afterEach(() => {
    designer.project.unload()
    designer.dispose()
  })

  const ends = () => {
    expect(dragend).toHaveBeenCalledTimes(1)
    expect(dragon.dragging).toBe(false)
    expect(designer.dropLocation).toBeUndefined()
    expect(designer.detecting.enable).toBe(true)
    expect(document.documentElement.className).not.toContain('lc-cursor')
    release(inSensor)
    expect(dragend).toHaveBeenCalledTimes(1)
  }

  it('ends nowhere when the designer is disposed', () => {
    boost()
    move(inSensor)
    expect(dragon.dragging).toBe(true)
    designer.dispose()
    ends()
  })

  it('drops over a sensor', () => {
    const before = buttons()
    boost()
    move(inSensor)
    expect(designer.dropLocation).toBeDefined()
    release(inSensor)
    expect(buttons()).toBe(before + 1)
    ends()
  })

  it('drops where the mouse is released, not where it last moved', () => {
    const before = buttons()
    boost()
    move(outside)
    release(inSensor)
    expect(buttons()).toBe(before + 1)
    ends()
  })

  const cancels: Record<string, () => void> = {
    'a move and a release outside': () => {
      move(outside)
      expect(designer.dropLocation).toBeUndefined()
      expect(dragon.activeSensor).toBeUndefined()
      expect(sensor.deactiveSensor).toHaveBeenCalled()
      release(outside)
    },
    'a release outside without a move there': () => release(outside),
    'a release at the corner of the window': () => {
      sensor.isEnter = (e: any) => e.globalX > 0 && e.globalX < 500
      fireEvent.mouseMove(document, { buttons: 1, clientX: 0, clientY: 0 })
      fireEvent.mouseUp(document, { clientX: 0, clientY: 0 })
    },
    'a drop the sensor refuses': () => {
      move(refused)
      expect(designer.dropLocation).toBeUndefined()
      release(refused)
    },
    'a second mousedown': () =>
      fireEvent.mouseDown(document, { clientX: inSensor, clientY: 100 }),
    'a move with no button held': () => move(inSensor + 1, 0),
    Escape: () => fireEvent.keyDown(document, { keyCode: 27 }),
    'Escape in an element that keeps its keys': () => {
      const input = document.body.appendChild(document.createElement('input'))
      input.addEventListener('keydown', (e) => e.stopPropagation())
      fireEvent.keyDown(input, { keyCode: 27 })
      input.remove()
    },
  }
  for (const [name, end] of Object.entries(cancels)) {
    it(`inserts nothing on ${name}`, () => {
      const before = schema()
      boost()
      move(inSensor)
      expect(designer.dropLocation).toBeDefined()
      end()
      ends()
      expect(schema()).toBe(before)
    })

    it(`moves nothing on ${name}`, () => {
      const before = schema()
      // the canvas the node is of does not take the drop either
      designer.project.mountSimulator({
        ...sensor,
        isSimulator: true,
        scrollToNode: () => {},
        setNativeSelection: () => {},
        setDragging: () => {},
        dispose: () => {},
      } as any)
      boost({
        type: IPublicEnumDragObjectType.Node,
        nodes: [doc.getNode('node_k1ow3cbn')],
      })
      move(inSensor)
      end()
      ends()
      expect(schema()).toBe(before)
    })
  }

  it('starts no drag from a move with no button held', () => {
    boost()
    move(inSensor, 0)
    move(inSensor + 10)
    expect(dragon.dragging).toBe(false)
    expect(dragend).not.toHaveBeenCalled()
  })

  it('makes no click of the release of a drag', async () => {
    const click = vi.fn()
    document.body.addEventListener('click', click)
    boost()
    move(inSensor)
    move(outside)
    release(outside)
    fireEvent.click(document.body)
    expect(click).not.toHaveBeenCalled()
    await new Promise((resolve) => setTimeout(resolve))
    fireEvent.click(document.body)
    expect(click).toHaveBeenCalledTimes(1)

    // cancelled: the button is released later
    boost()
    move(inSensor)
    fireEvent.keyDown(document, { keyCode: 27 })
    await new Promise((resolve) => setTimeout(resolve))
    release(outside)
    fireEvent.click(document.body)
    expect(click).toHaveBeenCalledTimes(1)
    await new Promise((resolve) => setTimeout(resolve))
    fireEvent.click(document.body)
    expect(click).toHaveBeenCalledTimes(2)

    // no drag
    boost()
    release(900)
    fireEvent.click(document.body)
    expect(click).toHaveBeenCalledTimes(3)
    document.body.removeEventListener('click', click)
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
