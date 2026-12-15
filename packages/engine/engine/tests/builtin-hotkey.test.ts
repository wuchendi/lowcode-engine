import type { ILowCodePluginContextPrivate } from '@cdlab996/lowcode-engine-core'
import {
  createServices,
  EngineConfig,
  Hotkey as InnerHotkey,
  LowCodePluginManager,
} from '@cdlab996/lowcode-engine-core'
import 'designer/tests/fixtures/window'
import { Designer } from '@cdlab996/lowcode-designer'
import { Canvas, Logger, Project } from '@cdlab996/lowcode-shell'
import type { IPublicApiPlugins } from '@cdlab996/lowcode-types'
import { fireEvent } from '@testing-library/react'
import formSchema from 'designer/tests/fixtures/schema/form'
import { builtinHotkey } from '../src/inner-plugins/builtin-hotkey'
import { shellModelFactory } from '../src/modules/shell-model-factory'

const services = createServices()

let designer: Designer

// keyCode table: https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/keyCode
// The hotkey module works on keyCode, so key / code cannot be used yet
describe('builtin hotkeys', () => {
  let pluginManager: LowCodePluginManager
  let project: any = {}
  beforeAll(() => {
    return new Promise((resolve, reject) => {
      const hotkey: any = new InnerHotkey()
      hotkey.mount(window)
      const logger = new Logger({ level: 'warn', bizName: 'common' })
      // The plugin keeps the canvas it gets in init(), each test has a new designer
      const canvas: any = new Proxy(
        {},
        { get: (_, key) => Reflect.get(new Canvas(designer), key) },
      )
      const contextApiAssembler = {
        assembleApis(context: ILowCodePluginContextPrivate) {
          context.plugins = pluginManager as IPublicApiPlugins
          context.hotkey = hotkey
          context.logger = logger
          context.project = project
          context.canvas = canvas
        },
      }
      pluginManager = new LowCodePluginManager(
        new EngineConfig(),
        contextApiAssembler,
      ).toProxy()
      pluginManager.register(builtinHotkey)
      pluginManager.init().then(() => {
        resolve({})
      })
    })
  })
  afterAll(() => {
    pluginManager.dispose()
  })
  beforeEach(() => {
    // History sessions end on a timer: the undo / redo tests step through them
    vi.useFakeTimers()
    designer = new Designer({ services, shellModelFactory })
    designer.project.open(formSchema)
    project.__proto__ = new Project(designer.project)
  })
  afterEach(() => {
    vi.useRealTimers()
    designer = null
  })

  it('right', () => {
    const firstCardNode = designer.currentDocument?.getNode('node_k1ow3cbj')!
    firstCardNode.select()

    fireEvent.keyDown(document, { keyCode: 39 })

    expect(
      designer.currentSelection?.selected.includes('node_k1ow3cbl'),
    ).toBeTruthy()
  })

  it('left', () => {
    const firstCardNode = designer.currentDocument?.getNode('node_k1ow3cbl')!
    firstCardNode.select()

    fireEvent.keyDown(document, { keyCode: 37 })

    expect(
      designer.currentSelection?.selected.includes('node_k1ow3cbj'),
    ).toBeTruthy()
  })

  it('down', () => {
    const firstCardNode = designer.currentDocument?.getNode('node_k1ow3cbl')!
    firstCardNode.select()

    fireEvent.keyDown(document, { keyCode: 40 })

    expect(
      designer.currentSelection?.selected.includes('node_k1ow3cbo'),
    ).toBeTruthy()
  })

  it('up', () => {
    const secondCardNode = designer.currentDocument?.getNode('node_k1ow3cbm')!
    secondCardNode.select()

    fireEvent.keyDown(document, { keyCode: 38 })

    expect(
      designer.currentSelection?.selected.includes('node_k1ow3cbl'),
    ).toBeTruthy()
  })

  // Swap with the right sibling
  it('option + right', () => {
    const firstButtonNode = designer.currentDocument?.getNode('node_k1ow3cbn')!
    firstButtonNode.select()

    fireEvent.keyDown(document, { keyCode: 39, altKey: true })

    expect(firstButtonNode.prevSibling?.getId()).toBe('node_k1ow3cbp')
  })

  // Swap with the left sibling
  it('option + left', () => {
    const secondButtonNode = designer.currentDocument?.getNode('node_k1ow3cbp')!
    secondButtonNode.select()

    fireEvent.keyDown(document, { keyCode: 37, altKey: true })

    expect(secondButtonNode.nextSibling?.getId()).toBe('node_k1ow3cbn')
  })

  // Move the node up to its parent
  it('option + up', () => {
    const firstCardNode = designer.currentDocument?.getNode('node_k1ow3cbp')!
    firstCardNode.select()

    fireEvent.keyDown(document, { keyCode: 38, altKey: true })
  })

  // Move the node into its sibling
  it('option + up', () => {
    const firstCardNode = designer.currentDocument?.getNode('node_k1ow3cbp')!
    firstCardNode.select()

    fireEvent.keyDown(document, { keyCode: 40, altKey: true })
  })

  // Undo
  it('command + z', () => {
    const firstButtonNode = designer.currentDocument?.getNode('node_k1ow3cbn')!
    let secondButtonNode = designer.currentDocument?.getNode('node_k1ow3cbp')!

    // Wait for the first session to end
    vi.advanceTimersByTime(1000)

    firstButtonNode.remove()
    expect(secondButtonNode.getParent()?.children.size).toBe(1)

    vi.advanceTimersByTime(1000)

    fireEvent.keyDown(document, { keyCode: 90, metaKey: true })

    // Re-read the node: documentModel.import refreshes the whole canvas
    secondButtonNode = designer.currentDocument?.getNode('node_k1ow3cbp')!
    expect(secondButtonNode.getParent()?.children.size).toBe(2)
  })

  // Redo
  it('command + y', () => {
    const firstButtonNode = designer.currentDocument?.getNode('node_k1ow3cbn')!
    let secondButtonNode = designer.currentDocument?.getNode('node_k1ow3cbp')!

    // Wait for the first session to end
    vi.advanceTimersByTime(1000)

    firstButtonNode.remove()
    expect(secondButtonNode.getParent()?.children.size).toBe(1)

    vi.advanceTimersByTime(1000)

    fireEvent.keyDown(document, { keyCode: 90, metaKey: true })

    // Re-read the node: documentModel.import refreshes the whole canvas
    secondButtonNode = designer.currentDocument?.getNode('node_k1ow3cbp')!
    expect(secondButtonNode.getParent()?.children.size).toBe(2)

    vi.advanceTimersByTime(1000)

    fireEvent.keyDown(document, { keyCode: 89, metaKey: true })

    // Re-read the node: documentModel.import refreshes the whole canvas
    secondButtonNode = designer.currentDocument?.getNode('node_k1ow3cbp')!
    expect(secondButtonNode.getParent()?.children.size).toBe(1)
  })

  it('command + c', () => {
    const firstCardNode = designer.currentDocument?.getNode('node_k1ow3cbp')!
    firstCardNode.select()

    fireEvent.keyDown(document, { keyCode: 67, metaKey: true })
  })

  it('command + v', () => {
    const secondButtonNode = designer.currentDocument?.getNode('node_k1ow3cbp')!
    secondButtonNode.select()

    fireEvent.keyDown(document, { keyCode: 67, metaKey: true })

    fireEvent.keyDown(document, { keyCode: 86, metaKey: true })

    vi.advanceTimersByTime(1000)

    // clipboard is async, assertion disabled for now
    // expect(secondButtonNode.getParent()?.children.size).toBe(3);
  })

  // Clear the selection
  it('escape', () => {
    const firstCardNode = designer.currentDocument?.getNode('node_k1ow3cbp')!
    firstCardNode.select()

    expect(
      designer.currentSelection!.selected.includes('node_k1ow3cbp'),
    ).toBeTruthy()

    fireEvent.keyDown(document, { keyCode: 27 })

    expect(designer.currentSelection!.selected.length).toBe(0)
  })

  // Delete a node
  it('delete', () => {
    const firstButtonNode = designer.currentDocument?.getNode('node_k1ow3cbn')!
    const secondButtonNode = designer.currentDocument?.getNode('node_k1ow3cbp')!
    firstButtonNode.select()

    expect(secondButtonNode.prevSibling.id).toBe('node_k1ow3cbn')

    fireEvent.keyDown(document, { keyCode: 46 })

    expect(secondButtonNode.prevSibling).toBeNull()
  })

  describe('edge cases', () => {
    it('liveEditing mode', () => {
      designer.project.mountSimulator({
        liveEditing: {
          editing: {},
        },
      })
      designer.currentDocument?.selection.select('page')
      // nothing happened
      fireEvent.keyDown(document, { keyCode: 39 })
      expect(designer.currentDocument?.selection.selected[0]).toBe('page')

      fireEvent.keyDown(document, { keyCode: 37 })
      expect(designer.currentDocument?.selection.selected[0]).toBe('page')

      fireEvent.keyDown(document, { keyCode: 40 })
      expect(designer.currentDocument?.selection.selected[0]).toBe('page')

      fireEvent.keyDown(document, { keyCode: 38 })
      expect(designer.currentDocument?.selection.selected[0]).toBe('page')

      fireEvent.keyDown(document, { keyCode: 39, altKey: true })
      expect(designer.currentDocument?.selection.selected[0]).toBe('page')

      fireEvent.keyDown(document, { keyCode: 37, altKey: true })
      expect(designer.currentDocument?.selection.selected[0]).toBe('page')

      fireEvent.keyDown(document, { keyCode: 40, altKey: true })
      expect(designer.currentDocument?.selection.selected[0]).toBe('page')

      fireEvent.keyDown(document, { keyCode: 38, altKey: true })
      expect(designer.currentDocument?.selection.selected[0]).toBe('page')

      fireEvent.keyDown(document, { keyCode: 90, metaKey: true })
      expect(designer.currentDocument?.selection.selected[0]).toBe('page')

      fireEvent.keyDown(document, { keyCode: 89, metaKey: true })
      expect(designer.currentDocument?.selection.selected[0]).toBe('page')

      fireEvent.keyDown(document, { keyCode: 67, metaKey: true })
      expect(designer.currentDocument?.selection.selected[0]).toBe('page')

      fireEvent.keyDown(document, { keyCode: 86, metaKey: true })
      expect(designer.currentDocument?.selection.selected[0]).toBe('page')

      fireEvent.keyDown(document, { keyCode: 27 })
      expect(designer.currentDocument?.selection.selected[0]).toBe('page')

      fireEvent.keyDown(document, { keyCode: 46 })
      expect(designer.currentDocument?.selection.selected[0]).toBe('page')
    })

    it('isFormEvent: true', () => {
      const inputDOMNode = document.createElement('INPUT')
      document.body.appendChild(inputDOMNode)
      designer.currentDocument?.selection.select('page')
      // nothing happened

      fireEvent.keyDown(inputDOMNode, { keyCode: 39 })
      expect(designer.currentDocument?.selection.selected[0]).toBe('page')

      fireEvent.keyDown(inputDOMNode, { keyCode: 37 })
      expect(designer.currentDocument?.selection.selected[0]).toBe('page')

      fireEvent.keyDown(inputDOMNode, { keyCode: 40 })
      expect(designer.currentDocument?.selection.selected[0]).toBe('page')

      fireEvent.keyDown(inputDOMNode, { keyCode: 38 })
      expect(designer.currentDocument?.selection.selected[0]).toBe('page')

      fireEvent.keyDown(inputDOMNode, { keyCode: 39, altKey: true })
      expect(designer.currentDocument?.selection.selected[0]).toBe('page')

      fireEvent.keyDown(inputDOMNode, { keyCode: 37, altKey: true })
      expect(designer.currentDocument?.selection.selected[0]).toBe('page')

      fireEvent.keyDown(inputDOMNode, { keyCode: 40, altKey: true })
      expect(designer.currentDocument?.selection.selected[0]).toBe('page')

      fireEvent.keyDown(inputDOMNode, { keyCode: 38, altKey: true })
      expect(designer.currentDocument?.selection.selected[0]).toBe('page')

      fireEvent.keyDown(inputDOMNode, { keyCode: 90, metaKey: true })
      expect(designer.currentDocument?.selection.selected[0]).toBe('page')

      fireEvent.keyDown(inputDOMNode, { keyCode: 89, metaKey: true })
      expect(designer.currentDocument?.selection.selected[0]).toBe('page')

      fireEvent.keyDown(inputDOMNode, { keyCode: 67, metaKey: true })
      expect(designer.currentDocument?.selection.selected[0]).toBe('page')

      fireEvent.keyDown(inputDOMNode, { keyCode: 86, metaKey: true })
      expect(designer.currentDocument?.selection.selected[0]).toBe('page')

      fireEvent.keyDown(inputDOMNode, { keyCode: 27 })
      expect(designer.currentDocument?.selection.selected[0]).toBe('page')

      fireEvent.keyDown(inputDOMNode, { keyCode: 46 })
      expect(designer.currentDocument?.selection.selected[0]).toBe('page')
    })

    it('doc is null', () => {
      designer.currentDocument?.selection.select('page')
      designer.project.documents = []

      fireEvent.keyDown(document, { keyCode: 39 })

      fireEvent.keyDown(document, { keyCode: 37 })

      fireEvent.keyDown(document, { keyCode: 40 })

      fireEvent.keyDown(document, { keyCode: 38 })

      fireEvent.keyDown(document, { keyCode: 39, altKey: true })

      fireEvent.keyDown(document, { keyCode: 37, altKey: true })

      fireEvent.keyDown(document, { keyCode: 40, altKey: true })

      fireEvent.keyDown(document, { keyCode: 38, altKey: true })

      fireEvent.keyDown(document, { keyCode: 90, metaKey: true })

      fireEvent.keyDown(document, { keyCode: 89, metaKey: true })

      fireEvent.keyDown(document, { keyCode: 67, metaKey: true })

      fireEvent.keyDown(document, { keyCode: 86, metaKey: true })

      fireEvent.keyDown(document, { keyCode: 27 })

      fireEvent.keyDown(document, { keyCode: 46 })
    })

    it('selected is []', () => {
      fireEvent.keyDown(document, { keyCode: 39 })

      fireEvent.keyDown(document, { keyCode: 37 })

      fireEvent.keyDown(document, { keyCode: 40 })

      fireEvent.keyDown(document, { keyCode: 38 })

      fireEvent.keyDown(document, { keyCode: 39, altKey: true })

      fireEvent.keyDown(document, { keyCode: 37, altKey: true })

      fireEvent.keyDown(document, { keyCode: 40, altKey: true })

      fireEvent.keyDown(document, { keyCode: 38, altKey: true })

      fireEvent.keyDown(document, { keyCode: 90, metaKey: true })

      fireEvent.keyDown(document, { keyCode: 89, metaKey: true })

      fireEvent.keyDown(document, { keyCode: 67, metaKey: true })

      fireEvent.keyDown(document, { keyCode: 86, metaKey: true })

      fireEvent.keyDown(document, { keyCode: 27 })

      fireEvent.keyDown(document, { keyCode: 46 })
    })
  })
})
