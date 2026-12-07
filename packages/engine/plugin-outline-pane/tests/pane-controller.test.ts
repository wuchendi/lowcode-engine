import { PaneController } from '../src/controllers/pane-controller'
import { createTree } from './context'

/** A tree row per node of the page, each 20px high, under one shell. */
function setup() {
  const context = createTree()
  const shell = document.body.appendChild(document.createElement('div'))
  const controller = new PaneController('test', context.master)
  controller.mount(shell)
  const event = (globalY: number, init: object = {}) =>
    ({
      type: 'LocateEvent',
      globalX: 10,
      globalY,
      target: shell,
      originalEvent: { view: window },
      dragObject: { type: 'nodedata', data: { componentName: 'Text' } },
      ...init,
    }) as any
  return { ...context, shell, controller, event }
}

describe('PaneController', () => {
  // jsdom has no layout
  const elementFromPoint = vi.fn()
  beforeEach(() => {
    document.elementFromPoint = elementFromPoint
  })
  afterEach(() => {
    Reflect.deleteProperty(document, 'elementFromPoint')
    elementFromPoint.mockReset()
    document.body.innerHTML = ''
  })

  it('enters the tree under the mouse only', () => {
    const { controller, shell, event } = setup()
    shell.getBoundingClientRect = () => new DOMRect(0, 0, 100, 100)
    const tree = shell.appendChild(document.createElement('div'))
    elementFromPoint.mockReturnValue(tree)
    expect(controller.isEnter(event(50))).toBe(true)
    expect(elementFromPoint).toHaveBeenCalledWith(10, 50)
    // the blank below it
    elementFromPoint.mockReturnValue(shell)
    expect(controller.isEnter(event(50))).toBe(false)
    // a dialog over it
    elementFromPoint.mockReturnValue(document.body)
    expect(controller.isEnter(event(50))).toBe(false)
    elementFromPoint.mockReturnValue(null)
    expect(controller.isEnter(event(50))).toBe(false)
  })

  it('targets the row under the mouse of a drag from the canvas', () => {
    const { controller, shell, event } = setup()
    const row = shell.appendChild(document.createElement('div'))
    elementFromPoint.mockReturnValue(row)
    const e = event(50, {
      canvasX: 400,
      canvasY: 500,
      originalEvent: { view: { document: {} } },
    })
    expect(controller.fixEvent(e).target).toBe(row)
    expect(elementFromPoint).toHaveBeenCalledWith(10, 50)
  })

  it('keeps the location at the insertion line', () => {
    const { controller, shell, event, doc } = setup()
    expect(controller.locate(event(50))).toBeTruthy()
    const location = doc.dropLocation!
    const line = shell.appendChild(document.createElement('div'))
    line.className = 'insertion'
    const kept = controller.locate(event(51, { target: line }))
    expect(kept).toBeTruthy()
    expect(kept!.target!.id).toBe(location.target!.id)
    expect(doc.dropLocation!.target!.id).toBe(location.target!.id)
  })
})
