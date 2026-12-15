import '../fixtures/window'
import {
  createServices,
  PluginContextToken,
} from '@cdlab996/lowcode-engine-core'
import { AssetType } from '@cdlab996/lowcode-protocol'
import type { Container } from '@cdlab996/lowcode-shared'
import { IPublicEnumDragObjectType } from '@cdlab996/lowcode-types'
import { shellModelFactory } from '../../../engine/src/shell-model-factory'
import { CanvasController } from '../../src/canvas/controller'
import { listenToCanvas } from '../../src/canvas/events'
import { CanvasFrame } from '../../src/canvas/frame'
import { Designer } from '../../src/designer/designer'
import type { DocumentModel } from '../../src/document/document-model'
import type { Project } from '../../src/project/project'
import pageMetadata from '../fixtures/component-metadata/page'
import formSchema from '../fixtures/schema/form'
import { getMockDocument, getMockEvent, getMockWindow } from '../utils'

describe('CanvasController', () => {
  let services: Container
  let designer: Designer
  let project: Project
  let doc: DocumentModel
  let host: CanvasController

  beforeAll(() => {
    services = createServices()
    services.provide(PluginContextToken, () => ({ project }) as any)
  })

  beforeEach(() => {
    designer = new Designer({ services, shellModelFactory })
    project = designer.project
    designer.createComponentMeta(pageMetadata)
    doc = project.createDocument(formSchema)
    host = new CanvasController(designer.project, designer)
    host.set('simulatorUrl', ['simulator.js'])
  })

  afterEach(() => {
    project.unload()
    project.mountSimulator(undefined)
    designer._componentMetasMap.value.clear()
    designer.dispose()
    host.dispose()
    designer = null
    project = null
    host = null
  })

  /** A frame in use, with only the members a test needs. */
  const useFrame = (members: object) => {
    ;(host as any)._frame.value = { release() {}, ...members }
  }

  describe('basic methods', () => {
    it('setProps / get / set', async () => {
      expect(host.currentDocument).toBe(designer.project.currentDocument)
      expect(host.options.device).toBe('default')
      expect(host.options.deviceClassName).toBeUndefined()
      expect(host.options.requestHandlers).toBeUndefined()
      host.setProps({
        device: 'mobile',
        deviceClassName: 'mobile-rocks',
        componentsAsset: [
          {
            type: AssetType.JSText,
            content: 'console.log(1)',
          },
          {
            type: AssetType.JSUrl,
            content: '//path/to/js',
          },
        ],
        theme: {
          type: AssetType.CSSText,
          content: '.theme {font-size: 50px;}',
        },
        requestHandlersMap: {},
      })
      expect(host.options.device).toBe('mobile')
      expect(host.options.deviceClassName).toBe('mobile-rocks')
      expect(host.options.componentsAsset).toEqual([
        {
          type: AssetType.JSText,
          content: 'console.log(1)',
        },
        {
          type: AssetType.JSUrl,
          content: '//path/to/js',
        },
      ])
      expect(host.get('theme')).toEqual({
        type: AssetType.CSSText,
        content: '.theme {font-size: 50px;}',
      })
      expect(host.options.requestHandlers).toEqual({})

      host.set('device', 'pc')
      expect(host.options.device).toBe('pc')
    })

    it('mountViewport', () => {
      const mockBounds = {
        top: 10,
        bottom: 100,
        left: 10,
        right: 100,
      }
      host.mountViewport({
        getBoundingClientRect() {
          return mockBounds
        },
      })
      expect(host.viewport.bounds).toEqual(mockBounds)
    })

    it('tells the readers of an option its changes only', () => {
      const mockFn = vi.fn()
      const frame = new CanvasFrame({ contentWindow: window } as any)
      const dispose = frame.effect(() => mockFn(host.options.device))
      expect(mockFn).toHaveBeenLastCalledWith('default')
      host.set('theme', 'theme.css')
      expect(mockFn).toHaveBeenCalledTimes(1)
      host.set('device', 'mobile')
      expect(mockFn).toHaveBeenLastCalledWith('mobile')
      dispose()
      host.set('device', 'pc')
      expect(mockFn).toHaveBeenCalledTimes(2)
    })

    it('purge', () => {
      host.dispose()
    })

    it('isEnter', () => {
      const mockBounds = {
        top: 10,
        bottom: 100,
        left: 10,
        right: 100,
      }
      host.mountViewport({
        getBoundingClientRect() {
          return mockBounds
        },
      })
      expect(
        host.isEnter({
          globalX: 5,
          globalY: 50,
        }),
      ).toBeFalsy()
      expect(
        host.isEnter({
          globalX: 115,
          globalY: 50,
        }),
      ).toBeFalsy()
      expect(
        host.isEnter({
          globalX: 50,
          globalY: 50,
        }),
      ).toBeTruthy()
      expect(
        host.isEnter({
          globalX: 50,
          globalY: 5,
        }),
      ).toBeFalsy()
      expect(
        host.isEnter({
          globalX: 50,
          globalY: 150,
        }),
      ).toBeFalsy()
      expect(
        host.isEnter({
          globalX: 150,
          globalY: 150,
        }),
      ).toBeFalsy()
    })

    it('isEnter: what floats over the canvas is not the canvas', () => {
      document.body.innerHTML =
        '<div class="lc-simulator-canvas-viewport"><b></b><iframe></iframe></div><div id="pane"><i></i></div>'
      const viewport = document.querySelector<HTMLElement>(
        '.lc-simulator-canvas-viewport',
      )!
      viewport.getBoundingClientRect = () => new DOMRect(10, 10, 90, 90)
      host.mountViewport(viewport)
      useFrame({ iframe: viewport.querySelector('iframe') })
      // jsdom has no layout
      const elementFromPoint = vi.fn()
      document.elementFromPoint = elementFromPoint
      const enters = (selector: string) => {
        elementFromPoint.mockReturnValue(document.querySelector(selector))
        return host.isEnter({ globalX: 50, globalY: 60 } as any)
      }
      expect(enters('iframe')).toBe(true)
      expect(elementFromPoint).toHaveBeenCalledWith(50, 60)
      expect(enters('.lc-simulator-canvas-viewport > b')).toBe(true)
      expect(enters('#pane')).toBe(false)
      expect(enters('#pane > i')).toBe(false)
      Reflect.deleteProperty(document, 'elementFromPoint')
      document.body.innerHTML = ''
    })

    it('fixEvent', () => {
      expect(host.fixEvent({ fixed: true, clientX: 1 })).toEqual({
        fixed: true,
        clientX: 1,
      })
    })

    it('findDOMNodes', () => {
      useFrame({ renderer: { findDOMNodes: () => null } })
      expect(host.findDOMNodes()).toBeNull()

      const mockElems = [document.createElement('div')]
      useFrame({ renderer: { findDOMNodes: () => mockElems } })
      expect(host.findDOMNodes({})).toBe(mockElems)
      expect(host.findDOMNodes({}, 'xxx')).toBeNull()
      expect(host.findDOMNodes({}, 'div')).toEqual(mockElems)
    })

    it('getClosestNodeInstance', () => {
      const mockFn = vi.fn(() => {
        return {
          node: {},
          nodeId: 'id',
          docId: 'docId',
        }
      })
      useFrame({ renderer: { getClosestNodeInstance: mockFn } })
      expect(host.getClosestNodeInstance({})).toEqual({
        node: {},
        nodeId: 'id',
        docId: 'docId',
      })
    })

    it('getNodeInstanceFromElement', () => {
      expect(host.getNodeInstanceFromElement()).toBeNull()
      host.instances.closest = () => {
        return null
      }
      expect(host.getNodeInstanceFromElement({})).toBeNull()
      host.instances.closest = () => {
        return {
          docId: project.currentDocument.id,
          nodeId: 'xxx',
        }
      }
      expect(host.getNodeInstanceFromElement({})).toBeTruthy()
    })

    it('getDropContainer', () => {
      const instance = {}
      host.instances.at = () => ({ node: doc.rootNode, instance })
      const dragObject = {
        type: IPublicEnumDragObjectType.NodeData,
        data: { componentName: 'Button' },
      }
      expect(host.getDropContainer({ target: {}, dragObject })).toEqual({
        container: doc.rootNode,
        instance,
      })
    })

    it('getComponentInstances', () => {
      const mockNode = {
        id: 'nodeId',
        document: { id: 'docId' },
      }
      host.instances.set('docId', 'nodeId', [{ comp: true }, { comp2: true }])
      expect(host.getComponentInstances(mockNode)).toEqual([
        { comp: true },
        { comp2: true },
      ])

      const mockInst = { inst: true }
      host.instances.closest = () => {
        return {
          instance: mockInst,
        }
      }
      expect(
        host.getComponentInstances(mockNode, { instance: mockInst }),
      ).toEqual([{ comp: true }, { comp2: true }])
    })

    it('sensorAvailable / deactiveSensor', () => {
      expect(host.sensorAvailable).toBeTruthy()
      host.deactiveSensor()
      expect(host.sensing).toBeFalsy()
    })

    it('setInstance', () => {
      const node = { id: 'id1', document: { id: 'docId1' } }
      host.instances.set('docId1', 'id1', [{}])
      expect(host.getComponentInstances(node)).toEqual([{}])

      host.instances.set('docId1', 'id1', null)
      expect(host.getComponentInstances(node)).toBeNull()
    })
  })

  describe('locate', () => {
    beforeEach(() => {
      const mockBounds = {
        top: 10,
        bottom: 100,
        left: 10,
        right: 100,
      }
      host.mountViewport({
        getBoundingClientRect() {
          return mockBounds
        },
      })
    })
    it('locate without nodes', () => {
      expect(
        host.locate({
          dragObject: {
            type: IPublicEnumDragObjectType.Node,
            nodes: [],
          },
        }),
      ).toBeUndefined()
    })
    it('locate without a document', () => {
      project.removeDocument(doc)
      expect(
        host.locate({
          dragObject: {
            type: IPublicEnumDragObjectType.Node,
            nodes: [doc.getNode('page')],
          },
        }),
      ).toBeNull()
    })
    it('locate without a drop container', () => {
      expect(
        host.locate({
          dragObject: {
            type: IPublicEnumDragObjectType.Node,
            nodes: [doc.getNode('form')],
          },
        }),
      ).toBeUndefined()
    })
    it('locate', () => {
      host.locate({
        dragObject: {
          type: IPublicEnumDragObjectType.Node,
          nodes: [doc.getNode('page')],
        },
      })
    })
  })

  describe('canvas events', () => {
    const at = { bubbles: true, button: 0, clientX: 10, clientY: 10 }
    let body: HTMLElement
    const press = (type: string, init = {}) =>
      body.dispatchEvent(new MouseEvent(type, { ...at, ...init }))
    const onEvent = (name: string) => {
      const listener = vi.fn()
      designer.events.on(`designer.builtinSimulator.${name}`, listener)
      return listener
    }
    const pointAt = (id: string | null) => {
      host.instances.at = () =>
        id ? ({ node: doc.getNode(id), instance: {} } as any) : null
    }

    beforeEach(() => {
      const contentDocument = document.implementation.createHTMLDocument()
      body = contentDocument.body
      listenToCanvas({ contentDocument, dispatchEvent() {} } as any, host)
    })

    it('a click selects the node', () => {
      const onSelect = onEvent('select')
      pointAt('node_k1ow3cbd')
      press('mousedown')
      press('mouseup')
      expect(doc.selection.selected).toEqual(['node_k1ow3cbd'])
      expect(onSelect).toHaveBeenCalledWith({ selected: 'PageHeader' })
    })

    it('a press that moves away selects nothing', () => {
      pointAt('node_k1ow3cbd')
      press('mousedown')
      press('mouseup', { clientX: 60 })
      expect(doc.selection.selected).toEqual([])
    })

    it('a click with ctrl adds a node, and takes it out again', () => {
      const other = doc.getNode('form')!.children!.get(0)!.id
      doc.selection.select('node_k1ow3cbd')
      pointAt(other)
      press('mousedown', { ctrlKey: true })
      press('mouseup', { ctrlKey: true })
      expect(doc.selection.selected).toEqual(['node_k1ow3cbd', other])
      press('mousedown', { ctrlKey: true })
      press('mouseup', { ctrlKey: true })
      expect(doc.selection.selected).toEqual(['node_k1ow3cbd'])
    })

    it('a press in live mode does nothing without the meta key', () => {
      host.set('designMode', 'live')
      pointAt('node_k1ow3cbd')
      press('mousedown')
      press('mouseup')
      expect(doc.selection.selected).toEqual([])
    })

    it('the pointer marks the node it is on', () => {
      const capture = vi.spyOn(designer.detecting, 'capture')
      pointAt('node_k1ow3cbd')
      press('mouseover')
      expect(capture).toHaveBeenLastCalledWith(doc.getNode('node_k1ow3cbd'))
      pointAt(null)
      press('mouseover')
      expect(capture).toHaveBeenLastCalledWith(null)
    })

    it('reports a context menu with the node, or alone', () => {
      const onContextMenu = onEvent('contextmenu')
      pointAt('node_k1ow3cbd')
      press('contextmenu')
      expect(onContextMenu).toHaveBeenLastCalledWith(
        expect.objectContaining({
          selected: 'PageHeader',
          node: doc.getNode('node_k1ow3cbd'),
          originalEvent: expect.any(MouseEvent),
        }),
      )
      pointAt(null)
      press('contextmenu')
      expect(Object.keys(onContextMenu.mock.lastCall![0])).toEqual([
        'originalEvent',
      ])
    })

    it('keeps clicks from form controls only', () => {
      const button = body.appendChild(document.createElement('button'))
      const input = body.appendChild(document.createElement('input'))
      const click = (element: Element) =>
        element.dispatchEvent(
          new MouseEvent('click', { bubbles: true, cancelable: true }),
        )
      expect(click(button)).toBe(true)
      expect(click(input)).toBe(false)
    })
  })

  describe('a canvas frame that loses its document', () => {
    /** A frame whose window dispatches its own events. */
    const createFrame = () => {
      const events = new EventTarget()
      const contentDocument = getMockDocument()
      const write = vi.spyOn(contentDocument, 'write')
      const contentWindow = Object.assign(getMockWindow(contentDocument), {
        addEventListener: events.addEventListener.bind(events),
        removeEventListener: events.removeEventListener.bind(events),
        dispatchEvent: events.dispatchEvent.bind(events),
      })
      const frame: any = { contentWindow, contentDocument, dispatchEvent() {} }
      return { frame, contentWindow, write }
    }

    it('is replaced, its renderer disposed', async () => {
      const { frame, contentWindow } = createFrame()
      await host.mountContentFrame(frame)
      const { dispose } = contentWindow.renderer
      host.instances.set('doc', 'node', [{} as any])
      const key = host.frameKey

      contentWindow.dispatchEvent(new Event('pagehide'))
      expect(dispose).toHaveBeenCalledTimes(1)
      expect(host.renderer).toBeUndefined()
      expect(contentWindow.lowcodeCanvas).toBeUndefined()
      expect((host.instances as any).map.size).toBe(0)
      expect(host.frameKey).not.toBe(key)

      const next = createFrame()
      await host.mountContentFrame(next.frame)
      expect(host.contentWindow).toBe(next.contentWindow)

      // The view then removes the old frame: nothing to replace
      const nextKey = host.frameKey
      contentWindow.dispatchEvent(new Event('pagehide'))
      expect(host.frameKey).toBe(nextKey)
      expect(host.contentWindow).toBe(next.contentWindow)
    })

    it('the next one gets the environment set before the props change', async () => {
      host.set('environment', ['vue.js'])
      await host.mountContentFrame(createFrame().frame)
      host.setProps({ device: 'phone' })
      const { frame, write } = createFrame()
      await host.mountContentFrame(frame)
      expect(write.mock.calls[0][0]).toContain('src="vue.js"')
    })

    it('the next one loads the added libraries too', async () => {
      host.set('library', [{ package: 'a', library: 'A', urls: ['a.js'] }])
      await host.mountContentFrame(createFrame().frame)
      await host.setupComponents([
        { package: 'b', library: 'B', urls: ['b.js'] },
      ])
      const { frame, write } = createFrame()
      await host.mountContentFrame(frame)
      expect(write.mock.calls[0][0]).toContain('src="a.js"')
      expect(write.mock.calls[0][0]).toContain('src="b.js"')
    })
  })

  it('reports a missing simulatorUrl', async () => {
    host.set('simulatorUrl', undefined)
    const contentDocument = getMockDocument()
    const contentWindow = getMockWindow(contentDocument)
    await expect(
      host.mountContentFrame({ contentWindow, contentDocument } as any),
    ).rejects.toThrow('simulatorUrl')
  })

  it('mountContentFrame and canvas events', async () => {
    const mockDocument = getMockDocument()
    const mockWindow = getMockWindow(mockDocument)
    const mockIframe = {
      contentWindow: mockWindow,
      contentDocument: mockDocument,
      dispatchEvent() {},
    }

    // Invalid branches
    host.mountContentFrame()
    expect(host.contentWindow).toBeUndefined()

    host.set('library', [
      {
        package: '@ali/vc-deep',
        library: 'lib',
        urls: ['a.js', 'b.js'],
      },
    ])

    await host.mountContentFrame(mockIframe)

    expect(host.contentWindow).toBe(mockWindow)

    mockDocument.triggerEventListener(
      'mouseover',
      getMockEvent(mockDocument.createElement('div')),
      host,
    )
    mockDocument.triggerEventListener(
      'mouseleave',
      getMockEvent(mockDocument.createElement('div')),
      host,
    )
    mockDocument.triggerEventListener(
      'mousedown',
      getMockEvent(mockDocument.createElement('div')),
      host,
    )
    mockDocument.triggerEventListener(
      'mouseup',
      getMockEvent(mockDocument.createElement('div')),
      host,
    )
    mockDocument.triggerEventListener(
      'mousemove',
      getMockEvent(mockDocument.createElement('div')),
      host,
    )
    mockDocument.triggerEventListener(
      'click',
      getMockEvent(document.createElement('input')),
      host,
    )
    mockDocument.triggerEventListener(
      'dblclick',
      getMockEvent(mockDocument.createElement('div')),
      host,
    )
    mockDocument.triggerEventListener(
      'contextmenu',
      getMockEvent(mockDocument.createElement('div')),
      host,
    )
  })
})
