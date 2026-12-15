import type {
  ILowCodePluginContextApiAssembler,
  ILowCodePluginContextPrivate,
} from '@cdlab996/lowcode-engine-core'
import { LowCodePluginManager } from '@cdlab996/lowcode-engine-core'
import type { IPublicTypePluginMeta } from './../../../../lib/packages/types/src/shell/type/plugin-meta.d'
import '../fixtures/window'
import {
  Editor,
  globalContext,
  Hotkey as InnerHotkey,
  Setters as InnerSetters,
} from '@cdlab996/lowcode-engine-core'
import { IPublicEnumDragObjectType } from '@cdlab996/lowcode-types'
import { AssetType } from '@cdlab996/lowcode-utils'
import { fireEvent } from '@testing-library/react'
import { shellModelFactory } from '../../../engine/src/modules/shell-model-factory'
import { BuiltinSimulatorHost } from '../../src/builtin-simulator/host'
import { Designer } from '../../src/designer/designer'
import type { DocumentModel } from '../../src/document/document-model'
import type { Project } from '../../src/project/project'
import pageMetadata from '../fixtures/component-metadata/page'
import formSchema from '../fixtures/schema/form'
import { getMockDocument, getMockEvent, getMockWindow } from '../utils'

describe('BuiltinSimulatorHost', () => {
  let editor: Editor
  let designer: Designer
  let project: Project
  let doc: DocumentModel
  let host: BuiltinSimulatorHost

  beforeAll(() => {
    editor = new Editor()
    const pluginContextApiAssembler: ILowCodePluginContextApiAssembler = {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      assembleApis: (
        context: ILowCodePluginContextPrivate,
        pluginName: string,
        meta: IPublicTypePluginMeta,
      ) => {
        context.project = project
        const eventPrefix = meta?.eventPrefix || 'common'
      },
    }
    const innerPlugins = new LowCodePluginManager(pluginContextApiAssembler)
    // The host mounts the skeleton's focus tracker on the canvas window
    editor.set('skeleton' as any, { focusTracker: { mount() {} } })
    editor.set('innerHotkey', new InnerHotkey())
    editor.set('setters', new InnerSetters())
    editor.set('innerPlugins' as any, innerPlugins)
    !globalContext.has(Editor) && globalContext.register(editor, Editor)
  })

  beforeEach(() => {
    designer = new Designer({ editor, shellModelFactory })
    project = designer.project
    designer.createComponentMeta(pageMetadata)
    doc = project.createDocument(formSchema)
    host = new BuiltinSimulatorHost(designer.project, designer)
  })

  afterEach(() => {
    project.unload()
    project.mountSimulator(undefined)
    designer._componentMetasMap.value.clear()
    designer.purge()
    host.purge()
    designer = null
    project = null
    host = null
  })

  describe('basic methods', () => {
    it('setProps / get / set', async () => {
      expect(host.currentDocument).toBe(designer.project.currentDocument)
      expect(host.renderEnv).toBe('default')
      expect(host.device).toBe('default')
      expect(host.deviceClassName).toBeUndefined()
      expect(host.requestHandlersMap).toBeNull()
      host.setProps({
        renderEnv: 'react',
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
      expect(host.renderEnv).toBe('react')
      expect(host.device).toBe('mobile')
      expect(host.deviceClassName).toBe('mobile-rocks')
      expect(host.componentsAsset).toEqual([
        {
          type: AssetType.JSText,
          content: 'console.log(1)',
        },
        {
          type: AssetType.JSUrl,
          content: '//path/to/js',
        },
      ])
      expect(host.theme).toEqual({
        type: AssetType.CSSText,
        content: '.theme {font-size: 50px;}',
      })
      expect(host.componentsMap).toEqual(designer.componentsMap)
      expect(host.requestHandlersMap).toEqual({})

      host.set('renderEnv', 'vue')
      expect(host.renderEnv).toBe('vue')

      expect(host.getComponentContext).toThrow('Method not implemented.')
    })

    it('connect', () => {
      const mockFn = vi.fn()
      const mockRenderer = { isSimulatorRenderer: true }
      host.connect(mockRenderer, mockFn)
      expect(host.renderer).toEqual(mockRenderer)

      // await delayObxTick();
      expect(mockFn).toHaveBeenCalled()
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

    it('effect', () => {
      const mockFn = vi.fn()
      const dispose = host.effect(() => mockFn(host.device))
      expect(mockFn).toHaveBeenLastCalledWith('default')
      host.set('device', 'mobile')
      expect(mockFn).toHaveBeenLastCalledWith('mobile')
      dispose()
      host.set('device', 'pc')
      expect(mockFn).toHaveBeenCalledTimes(2)
    })

    it('purge', () => {
      host.purge()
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
      ;(host as any)._iframe = viewport.querySelector('iframe')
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
      host.connect(
        {
          findDOMNodes: () => {
            return null
          },
        },
        () => {},
      )
      expect(host.findDOMNodes()).toBeNull()

      const mockElems = [document.createElement('div')]
      host.connect(
        {
          findDOMNodes: () => {
            return mockElems
          },
        },
        () => {},
      )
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
      host.connect(
        {
          getClosestNodeInstance: mockFn,
        },
        () => {},
      )
      expect(host.getClosestNodeInstance()).toEqual({
        node: {},
        nodeId: 'id',
        docId: 'docId',
      })
    })

    it('getNodeInstanceFromElement', () => {
      expect(host.getNodeInstanceFromElement()).toBeNull()
      host.getClosestNodeInstance = () => {
        return null
      }
      expect(host.getNodeInstanceFromElement({})).toBeNull()
      host.getClosestNodeInstance = () => {
        return {
          docId: project.currentDocument.id,
          nodeId: 'xxx',
        }
      }
      expect(host.getNodeInstanceFromElement({})).toBeTruthy()
    })

    it('getDropContainer', () => {
      host.getNodeInstanceFromElement = () => {
        return {
          node: doc.rootNode,
        }
      }
      host.getDropContainer({
        target: {},
        dragObject: {
          type: IPublicEnumDragObjectType.Node,
          nodes: [doc.getNode('page')],
        },
      })
    })

    it('getComponentInstances', () => {
      const mockNode = {
        id: 'nodeId',
        document: { id: 'docId' },
      }
      host.setInstance('docId', 'nodeId', [{ comp: true }, { comp2: true }])
      expect(host.getComponentInstances(mockNode)).toEqual([
        { comp: true },
        { comp2: true },
      ])

      const mockInst = { inst: true }
      host.getClosestNodeInstance = () => {
        return {
          instance: mockInst,
        }
      }
      expect(
        host.getComponentInstances(mockNode, { instance: mockInst }),
      ).toEqual([{ comp: true }, { comp2: true }])
    })

    it('setNativeSelection / setDraggingState / setCopyState / clearState', () => {
      const mockFn1 = vi.fn()
      const mockFn2 = vi.fn()
      const mockFn3 = vi.fn()
      const mockFn4 = vi.fn()
      host.connect(
        {
          setNativeSelection: mockFn1,
          setDraggingState: mockFn2,
          setCopyState: mockFn3,
          clearState: mockFn4,
        },
        () => {},
      )
      host.setNativeSelection(true)
      expect(mockFn1).toHaveBeenCalledWith(true)
      host.setDraggingState(false)
      expect(mockFn2).toHaveBeenCalledWith(false)
      host.setCopyState(true)
      expect(mockFn3).toHaveBeenCalledWith(true)
      host.clearState()
      expect(mockFn4).toHaveBeenCalled()
    })

    it('sensorAvailable / deactiveSensor', () => {
      expect(host.sensorAvailable).toBeTruthy()
      host.deactiveSensor()
      expect(host.sensing).toBeFalsy()
    })

    it('getComponent', () => {
      host.connect(
        {
          getComponent: () => {
            return {}
          },
        },
        () => {},
      )
      expect(host.getComponent()).toEqual({})
      expect(host.createComponent()).toBeNull()
      expect(host.setSuspense()).toBeFalsy()
    })

    it('setInstance', () => {
      const node = { id: 'id1', document: { id: 'docId1' } }
      host.setInstance('docId1', 'id1', [{}])
      expect(host.getComponentInstances(node)).toEqual([{}])

      host.setInstance('docId1', 'id1', null)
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
    it('notFoundComponent', () => {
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

  describe('event setup', () => {
    it('setupDragAndClick selects the clicked node', () => {
      const contentDocument = document.implementation.createHTMLDocument()
      ;(host as any)._contentDocument.value = contentDocument
      const node = doc.getNode('node_k1ow3cbd')
      host.getNodeInstanceFromElement = () => ({ node }) as any
      const selectMockFn = vi.fn()
      editor.eventBus.on('designer.builtinSimulator.select', selectMockFn)
      host.setupDragAndClick()

      const { body } = contentDocument
      body.dispatchEvent(
        new MouseEvent('mousedown', {
          bubbles: true,
          button: 0,
          clientX: 10,
          clientY: 10,
        }),
      )
      body.dispatchEvent(
        new MouseEvent('mouseup', {
          bubbles: true,
          button: 0,
          clientX: 10,
          clientY: 10,
        }),
      )

      expect(doc.selection.selected).toEqual(['node_k1ow3cbd'])
      expect(selectMockFn).toHaveBeenCalledWith({ selected: 'PageHeader' })
      editor.eventBus.off('designer.builtinSimulator.select', selectMockFn)
    })
    it('setupContextMenu', async () => {
      const mockDocument = getMockDocument()
      const mockWindow = getMockWindow(mockDocument)
      const mockIframe = {
        contentWindow: mockWindow,
        contentDocument: mockDocument,
        dispatchEvent() {},
      }

      host.set('library', [
        {
          package: '@ali/vc-deep',
          library: 'lib',
          urls: ['a.js', 'b.js'],
        },
      ])

      host.componentsConsumer.consume(() => {})
      host.injectionConsumer.consume(() => {})
      await host.mountContentFrame(mockIframe)

      host.setupContextMenu()
      host.getNodeInstanceFromElement = () => {
        return {
          node: {
            componentMeta: {
              componentName: 'Button',
              getMetadata() {
                return {}
              },
            },
            contains() {},
          },
        }
      }
      const mockFn = vi.fn()
      host.designer.editor.on('designer.builtinSimulator.contextmenu', mockFn)
      fireEvent.contextMenu(document, {})
      // TODO:
      // expect(mockFn).toHaveBeenCalledWith({ selected: 'Button' });
    })
  })

  describe('a canvas frame that loses its document', () => {
    /** A frame whose window dispatches its own events. */
    const createFrame = () => {
      const events = new EventTarget()
      const contentDocument = getMockDocument()
      const write = vi.spyOn(contentDocument, 'write')
      const contentWindow = {
        ...getMockWindow(contentDocument),
        addEventListener: events.addEventListener.bind(events),
        removeEventListener: events.removeEventListener.bind(events),
        dispatchEvent: events.dispatchEvent.bind(events),
      }
      const frame: any = { contentWindow, contentDocument, dispatchEvent() {} }
      return { frame, contentWindow, write }
    }

    beforeEach(() => {
      host.componentsConsumer.consume(() => {})
      host.injectionConsumer.consume(() => {})
    })

    it('is replaced, its renderer disposed', async () => {
      const { frame, contentWindow } = createFrame()
      await host.mountContentFrame(frame)
      const dispose = vi.fn(() => {
        contentWindow.SimulatorRenderer = null
      })
      contentWindow.addEventListener('beforeunload', dispose)
      host.setInstance('doc', 'node', [{} as any])
      const key = host.frameKey

      contentWindow.dispatchEvent(new Event('pagehide'))
      expect(dispose).toHaveBeenCalledTimes(1)
      expect((host as any).instancesMap.size).toBe(0)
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

    it('does not dispose a renderer that did so itself', async () => {
      const { frame, contentWindow } = createFrame()
      await host.mountContentFrame(frame)
      const dispose = vi.fn()
      contentWindow.addEventListener('beforeunload', dispose)
      contentWindow.SimulatorRenderer = null as any
      contentWindow.dispatchEvent(new Event('pagehide'))
      expect(dispose).not.toHaveBeenCalled()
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
    expect(host._iframe).toBeUndefined()

    host.set('library', [
      {
        package: '@ali/vc-deep',
        library: 'lib',
        urls: ['a.js', 'b.js'],
      },
    ])

    host.componentsConsumer.consume(() => {})
    host.injectionConsumer.consume(() => {})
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
