import 'designer/tests/fixtures/window'
import type { IPublicModelPluginContext } from '@cdlab996/lowcode-types'
import { act, fireEvent } from '@testing-library/react'
import { ReactiveEffect } from '@vue/reactivity'
import formSchema from 'designer/tests/fixtures/schema/form'
import { createEngine } from '../src'

// Replaced by the engine's build
vi.hoisted(() => Object.assign(globalThis, { VERSION_PLACEHOLDER: 'test' }))

/** Records the listeners on the page and the effects that are still there. */
function track() {
  const listeners = new Set<string>()
  const effects = new Set<ReactiveEffect>()
  const ids = new WeakMap<object, number>()
  let nextId = 0
  const keyOf = (target: EventTarget, [type, listener, options]: any[]) => {
    if (!ids.has(listener)) ids.set(listener, nextId++)
    const capture = typeof options === 'object' ? options?.capture : options
    const name = target === window ? 'window' : 'document'
    return `${name} ${type} ${Boolean(capture)} #${ids.get(listener)}`
  }
  const isPage = (target: unknown): target is EventTarget =>
    target === window || target === document
  const { addEventListener, removeEventListener } = EventTarget.prototype
  const { run, stop } = ReactiveEffect.prototype
  vi.spyOn(EventTarget.prototype, 'addEventListener').mockImplementation(
    function (this: EventTarget, ...args: any) {
      const target = this ?? window
      if (isPage(target) && args[1]) listeners.add(keyOf(target, args))
      return addEventListener.apply(target, args)
    },
  )
  vi.spyOn(EventTarget.prototype, 'removeEventListener').mockImplementation(
    function (this: EventTarget, ...args: any) {
      const target = this ?? window
      if (isPage(target) && args[1]) listeners.delete(keyOf(target, args))
      return removeEventListener.apply(target, args)
    },
  )
  vi.spyOn(ReactiveEffect.prototype, 'run').mockImplementation(function (
    this: ReactiveEffect,
  ) {
    effects.add(this)
    return run.call(this)
  })
  vi.spyOn(ReactiveEffect.prototype, 'stop').mockImplementation(function (
    this: ReactiveEffect,
  ) {
    effects.delete(this)
    return stop.call(this)
  })
  return { listeners, effects }
}

async function start() {
  const engine = createEngine({
    container: document.body.appendChild(document.createElement('div')),
    config: { enableContextMenu: true, simulatorUrl: ['simulator.js'] },
  })
  await act(async () => {
    await engine.start()
    await engine.material.setAssets({ components: [], packages: [] } as any)
    engine.project.openDocument(formSchema as any)
  })
  return engine
}

describe('createEngine', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    )
  })
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('leaves no listener on the page and no effect', async () => {
    // React and antd keep what their first use adds to the page
    await act(async () => (await start()).dispose())

    const { listeners, effects } = track()
    const engine = await start()
    expect(document.querySelector('iframe')).not.toBeNull()
    expect(engine.project.currentDocument).toBeTruthy()
    const inUse = [...listeners].join('\n')
    for (const type of ['keydown', 'click'])
      expect(inUse).toContain(`document ${type}`)
    expect(effects.size).toBeGreaterThan(0)

    await act(() => engine.dispose())
    expect([...listeners]).toEqual([])
    expect(effects.size).toBe(0)
    expect(document.querySelector('iframe')).toBeNull()
  })

  it('a deleted plugin takes what it registered with it', async () => {
    const engine = await start()
    const { event, plugins, skeleton, command } = engine
    const called = vi.fn()
    const plugin = (ctx: IPublicModelPluginContext) => ({
      init() {
        ctx.skeleton.add({
          area: 'leftArea',
          type: 'PanelDock',
          name: 'own',
          content: 'own',
        })
        ctx.hotkey.bind('x', () => called('hotkey'), 'keydown')
        ctx.event.on('common:own', () => called('event'))
        ctx.command.registerCommand({ name: 'run', handler() {} })
      },
    })
    plugin.pluginName = 'own'
    plugin.meta = { commandScope: 'own' }
    const use = () => {
      fireEvent.keyDown(document, { keyCode: 88 })
      event.emit('own')
      return [
        skeleton.getAreaItems('leftArea')!.some(({ name }) => name === 'own'),
        Boolean(skeleton.getPanel('own')),
        command.listCommands().some(({ name }) => name === 'own:run'),
      ]
    }

    await act(() => plugins.register(plugin, {}, { autoInit: true }))
    expect(use()).toEqual([true, true, true])
    expect(called.mock.calls).toEqual([['hotkey'], ['event']])

    await act(() => plugins.delete('own'))
    expect(use()).toEqual([false, false, false])
    expect(called).toHaveBeenCalledTimes(2)
    await act(() => engine.dispose())
  })

  it('touches the page only once it starts', async () => {
    const { listeners } = track()
    const container = document.createElement('div')
    const engine = createEngine({ container })
    engine.project.openDocument(formSchema as any)
    expect([...listeners]).toEqual([])
    expect(container.childNodes).toHaveLength(0)
    await engine.dispose()
  })

  it('disposes while it starts, and more than once', async () => {
    const { listeners } = track()
    const container = document.createElement('div')
    const destroy = vi.fn()
    let go = () => {}
    const slow = () => ({
      init: () => new Promise<void>((resolve) => (go = resolve)),
      destroy,
    })
    slow.pluginName = 'slow'
    const late = vi.fn()
    const after = () => ({ init: late })
    after.pluginName = 'after'

    const engine = createEngine({ container, plugins: [slow, after] })
    const starting = engine.start()
    await vi.waitFor(() => expect(go).not.toBe(undefined))
    await new Promise((resolve) => setTimeout(resolve, 20))
    const disposing = engine.dispose()
    expect(engine.dispose()).toBe(disposing)
    go()
    await Promise.all([starting, disposing])
    expect(destroy).toHaveBeenCalledTimes(1)
    expect(late).not.toHaveBeenCalled()
    expect(container.childNodes).toHaveLength(0)
    expect([...listeners]).toEqual([])
    await expect(engine.start()).rejects.toThrow('disposed')
  })

  it('gives its options to the plugins, in order', async () => {
    const calls: unknown[] = []
    const plugin = (name: string) =>
      Object.assign(
        (_ctx: IPublicModelPluginContext, options: unknown) => ({
          init: () => void calls.push([name, options]),
        }),
        {
          pluginName: name,
          meta: {
            preferenceDeclaration: {
              title: name,
              properties: [{ key: 'of', type: 'string', description: '' }],
            },
          },
        },
      )
    const engine = createEngine({
      container: document.createElement('div'),
      plugins: [plugin('a'), [plugin('b'), { of: 'b' }]],
    })
    await act(() => engine.start())
    expect(calls.map(([name]: any) => name)).toEqual(['a', 'b'])
    expect(calls[1]).toEqual(['b', { of: 'b' }])
    await act(() => engine.dispose())
  })

  it('gives the keyboard to the engine used last', async () => {
    const pressed: string[] = []
    const engines = ['first', 'second'].map((name) => {
      const container = document.body.appendChild(document.createElement('div'))
      const engine = createEngine({ container, id: name })
      engine.hotkey.bind('x', () => void pressed.push(name), 'keydown')
      return { container, engine }
    })
    const [first, second] = engines
    await act(async () => {
      for (const { engine } of engines) await engine.start()
    })
    const press = () => fireEvent.keyDown(document, { keyCode: 88 })

    press()
    fireEvent.mouseDown(second.container)
    press()
    fireEvent.mouseDown(first.container)
    press()
    await act(() => first.engine.dispose())
    press()
    expect(pressed).toEqual(['first', 'second', 'first', 'second'])
    await act(() => second.engine.dispose())
  })
})
