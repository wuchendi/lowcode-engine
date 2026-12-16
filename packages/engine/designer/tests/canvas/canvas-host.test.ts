import '../fixtures/window'
import {
  ConfigToken,
  createServices,
  globalLocale,
  PluginContextToken,
} from '@cdlab996/lowcode-engine-core'
import type { CanvasHost, CanvasState } from '@cdlab996/lowcode-shared/canvas'
import { shellModelFactory } from '../../../engine/src/shell-model-factory'
import { CanvasController } from '../../src/canvas/controller'
import { Designer } from '../../src/designer/designer'
import { getMockDocument, getMockRenderer, getMockWindow } from '../utils'

const schema = (id: string, fileName: string) =>
  ({
    componentName: 'Page',
    id,
    fileName,
    children: [{ componentName: 'Box', id: `${id}-box`, props: { a: 1 } }],
  }) as any

describe('the designer side of a canvas', () => {
  let designer: Designer
  let host: CanvasController
  let win: any
  let errors: unknown[]

  beforeEach(() => {
    const services = createServices()
    services.provide(PluginContextToken, () => ({}) as any)
    designer = new Designer({ services, shellModelFactory })
    designer.project.load(
      { componentsTree: [schema('a', 'index'), schema('b', 'about')] } as any,
      true,
    )
    host = new CanvasController(designer.project, designer)
    host.set('simulatorUrl', ['canvas.js'])
    designer.project.mountSimulator(host)
    errors = []
  })

  afterEach(() => designer.dispose())

  /** Mounts a frame whose bundle connects `renderer`. */
  async function mount(renderer = getMockRenderer()) {
    const doc = getMockDocument()
    win = getMockWindow(doc, renderer)
    let canvas!: CanvasHost
    doc.close = () =>
      win.lowcodeCanvas.connect((given: CanvasHost) => {
        canvas = given
        return renderer
      })
    await host.mountContentFrame({
      contentWindow: win,
      contentDocument: doc,
    } as any)
    return { canvas, renderer }
  }

  it('gives the state of the project, and runs the effects that read it', async () => {
    const { canvas } = await mount()
    const { project } = designer
    const [first, second] = project.documents
    const changes: {
      [K in keyof CanvasState]?: [change: () => void, value: unknown]
    } = {
      currentDocument: [() => second.open(), second.id],
      designMode: [() => host.set('designMode', 'live'), 'live'],
      device: [() => host.set('device', 'phone'), 'phone'],
      locale: [() => host.set('locale', 'ja-JP'), 'ja-JP'],
      designerLocale: [() => globalLocale.setLocale('zh-CN'), 'zh-CN'],
      layout: [
        () => project.set('config', { layout: { componentName: 'L' } } as any),
        { componentName: 'L' },
      ],
      messages: [
        () => project.set('i18n', { 'en-US': { a: 'A' } }),
        { 'en-US': { a: 'A' } },
      ],
      appHelper: [
        () =>
          designer.services
            .get(ConfigToken)
            .set('appHelper', { constants: { x: 1 } }),
        { constants: { x: 1 } },
      ],
      requestHandlers: [
        () => host.set('requestHandlersMap', { m: 1 }),
        { m: 1 },
      ],
      componentsMap: [
        () => {
          designer.createComponentMeta({ componentName: 'Box' } as any)
          designer.refreshComponentMetasMap()
        },
        undefined,
      ],
      documents: [() => first.remove(), [second.id]],
    }
    const read = (key: keyof CanvasState) => {
      const value = canvas.state[key] as any
      if (key === 'documents') return value.map((doc: any) => doc.id)
      return key === 'currentDocument' ? value?.id : value
    }
    for (const [key, [change, value]] of Object.entries(changes)) {
      const name = key as keyof CanvasState
      const seen: unknown[] = []
      const stop = canvas.effect(() => seen.push(read(name)))
      change()
      expect(seen.length, name).toBeGreaterThan(1)
      if (value !== undefined)
        expect(seen[seen.length - 1], name).toEqual(value)
      const runs = seen.length
      stop()
      host.set('device', `${runs}`)
      expect(seen.length, name).toBe(runs)
    }
    expect(canvas.state.componentsMap).toHaveProperty('Box')

    project.set('utils', [{ name: 'u', type: 'function' }] as any)
    project.set('constants', { c: 1 } as any)
    expect(canvas.state.utils).toEqual([{ name: 'u', type: 'function' }])
    expect(canvas.state.constants).toEqual({ c: 1 })
  })

  it('gives the documents and their nodes, one object for each', async () => {
    const { canvas } = await mount()
    const [doc] = canvas.state.documents
    expect(canvas.state.currentDocument).toBe(doc)
    expect(doc.id).toBe(designer.project.documents[0].id)
    expect([doc.fileName, doc.root?.id]).toEqual(['index', 'a'])
    const node = doc.getNode('a-box')!
    expect(doc.getNode('a-box')).toBe(node)
    expect(doc.getNode('none')).toBeNull()
    expect(node.export()).toMatchObject({
      componentName: 'Box',
      props: { a: 1 },
    })

    const changed = vi.fn()
    const stop = node.onPropChange(changed)
    const model = designer.project.documents[0].getNode('a-box')!
    model.setPropValue('a', 2)
    expect(changed).toHaveBeenCalledTimes(1)
    expect(node.export()).toMatchObject({ props: { a: 2 } })
    stop()
    model.setPropValue('a', 3)
    expect(changed).toHaveBeenCalledTimes(1)

    const children = vi.fn()
    doc.root!.onChildrenChange(children)
    model.remove()
    expect(children).toHaveBeenCalled()
  })

  it('tells how a container is while it is empty', async () => {
    designer.createComponentMeta({
      componentName: 'Box',
      configure: { component: { isContainer: true, noPlaceholder: true } },
    } as any)
    const { canvas } = await mount()
    const [doc] = canvas.state.documents
    const node = doc.getNode('a-box')!
    expect([node.isContainer, node.noPlaceholder, node.isLocked]).toEqual([
      true,
      true,
      false,
    ])
    designer.project.documents[0].rootNode!.lock(true)
    expect(node.isLocked).toBe(true)
  })

  it('opens documents and keeps the instances', async () => {
    const { canvas } = await mount()
    const second = designer.project.documents[1]
    canvas.openDocument(second.id)
    expect(designer.project.currentDocument).toBe(second)
    const node = second.getNode('b-box')!
    const instances = [{}]
    canvas.setInstances(second.id, 'b-box', instances)
    expect(host.getComponentInstances(node)).toEqual(instances)
    canvas.setInstances(second.id, 'b-box', null)
    expect(host.getComponentInstances(node)).toBeNull()
  })

  it('loads the assets, then shows the pages and tells the plugins', async () => {
    const order: string[] = []
    const ready = vi.fn(() => order.push('ready'))
    designer.project.onRendererReady(ready)
    host.set('library', [
      { package: 'x', library: 'X', urls: ['x.js'], async: true },
    ])
    host.set('componentsAsset', 'components.js')
    const renderer = getMockRenderer({
      load: vi.fn(async (asset) => void order.push(`load ${asset}`)),
      loadAsyncLibrary: vi.fn(async (map) => {
        order.push(`async ${Object.keys(map)}`)
      }),
      render: vi.fn(() => order.push('render')),
    } as any)
    await mount(renderer)
    expect(order).toEqual(['load components.js', 'async x', 'render', 'ready'])
    expect(host.renderer).toBe(renderer)

    host.set('componentsAsset', 'next.js')
    expect(renderer.load).toHaveBeenLastCalledWith('next.js')
  })

  it('passes the drags on', async () => {
    const { renderer } = await mount()
    host.setDragging('copy')
    expect(renderer.setDragging).toHaveBeenCalledWith('copy')
    host.setNativeSelection(false)
    expect(renderer.setNativeSelection).toHaveBeenCalledWith(false)
  })

  it('shows no page with `disableAutoRender` before a rerender', async () => {
    const { config } = designer
    config.set('disableAutoRender', true)
    host.dispose()
    host = new CanvasController(designer.project, designer)
    host.set('simulatorUrl', ['canvas.js'])
    const { renderer } = await mount()
    expect(renderer.render).not.toHaveBeenCalled()
    host.rerender()
    expect(renderer.render).toHaveBeenCalledTimes(1)
  })

  it('ends with the frame', async () => {
    const { canvas, renderer } = await mount()
    const seen = vi.fn()
    canvas.effect(() => seen(canvas.state.device))
    host.dispose()
    expect(renderer.dispose).toHaveBeenCalledTimes(1)
    host.set('device', 'phone')
    expect(seen).toHaveBeenCalledTimes(1)
  })

  it('reports a bundle that does not connect', async () => {
    const doc = getMockDocument()
    const events = new EventTarget()
    win = Object.assign(getMockWindow(doc), {
      addEventListener: events.addEventListener.bind(events),
      removeEventListener: events.removeEventListener.bind(events),
    })
    doc.close = () =>
      void setTimeout(() => events.dispatchEvent(new Event('load')))
    await expect(
      host.mountContentFrame({
        contentWindow: win,
        contentDocument: doc,
      } as any),
    ).rejects.toThrow(/did not connect.*canvas\.js/)
  })
})
