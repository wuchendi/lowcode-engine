import 'designer/tests/fixtures/window'
import { DesignerToken } from '@cdlab996/lowcode-designer'
import {
  registerDefaults,
  SkeletonToken,
  Workbench,
} from '@cdlab996/lowcode-editor-skeleton'
import {
  AssetsToken,
  ConfigToken,
  FocusToken,
  HotkeyToken,
  PluginContextToken,
  PluginsToken,
} from '@cdlab996/lowcode-engine-core'
import { CommandPlugin } from '@cdlab996/lowcode-plugin-command'
import { OutlinePlugin } from '@cdlab996/lowcode-plugin-outline-pane'
import type { IPublicModelPluginContext } from '@cdlab996/lowcode-types'
import { act, fireEvent, render } from '@testing-library/react'
import { ReactiveEffect } from '@vue/reactivity'
import formSchema from 'designer/tests/fixtures/schema/form'
import { builtinHotkey } from '../src/inner-plugins/builtin-hotkey'
import { componentMetaParser } from '../src/inner-plugins/component-meta-parser'
import { defaultContextMenu } from '../src/inner-plugins/default-context-menu'
import { defaultPanelRegistry } from '../src/inner-plugins/default-panel-registry'
import { createEngineServices } from '../src/services'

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
  const services = createEngineServices()
  const config = services.get(ConfigToken)
  config.set('ENGINE_VERSION', '4.0.0')
  config.set('enableContextMenu', true)
  services.get(HotkeyToken).mount(window)
  services.get(FocusToken).mount(window)
  const apis = services.get(PluginContextToken)
  const { plugins, project } = apis
  const designer = services.get(DesignerToken)
  await plugins.register(OutlinePlugin, {}, { autoInit: true })
  await plugins.register(componentMetaParser(designer))
  await plugins.register(defaultPanelRegistry(designer))
  await plugins.register(builtinHotkey)
  await plugins.register(registerDefaults, {}, { autoInit: true })
  await plugins.register(defaultContextMenu)
  await plugins.register(CommandPlugin, {})
  await plugins.init()
  const view = render(
    <Workbench skeleton={services.get(SkeletonToken)} className="engine" />,
  )
  await act(async () => {
    await services.get(AssetsToken).set({ components: [], packages: [] } as any)
    project.openDocument(formSchema as any)
  })
  return {
    apis,
    container: view.container,
    designer,
    async dispose() {
      await services.get(PluginsToken).dispose()
      view.unmount()
      services.dispose()
    },
  }
}

describe('dispose', () => {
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
    await (await start()).dispose()

    const { listeners, effects } = track()
    const engine = await start()
    expect(engine.container.querySelector('iframe')).not.toBeNull()
    expect(engine.designer.currentDocument).toBeTruthy()
    const inUse = [...listeners].join('\n')
    for (const type of ['keydown', 'click', 'contextmenu'])
      expect(inUse).toContain(`document ${type}`)
    expect(effects.size).toBeGreaterThan(0)

    await engine.dispose()
    expect([...listeners]).toEqual([])
    expect(effects.size).toBe(0)
    expect(engine.designer.project.documents).toHaveLength(0)
  })

  it('a deleted plugin takes what it registered with it', async () => {
    const engine = await start()
    const { event, plugins, skeleton, command } = engine.apis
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
    await engine.dispose()
  })
})
