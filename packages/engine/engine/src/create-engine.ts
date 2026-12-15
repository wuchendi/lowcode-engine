import { DesignerToken } from '@cdlab996/lowcode-designer'
import {
  registerDefaults,
  SkeletonToken,
  Workbench,
} from '@cdlab996/lowcode-editor-skeleton'
import {
  ConfigToken,
  FocusToken,
  globalLocale,
  HostToken,
  HotkeyToken,
  PluginContextToken,
  PluginsToken,
} from '@cdlab996/lowcode-engine-core'
import { CommandPlugin } from '@cdlab996/lowcode-plugin-command'
import { OutlinePlugin } from '@cdlab996/lowcode-plugin-outline-pane'
import type {
  IPublicModelPluginContext,
  IPublicTypeEngineOptions,
  IPublicTypePlugin,
} from '@cdlab996/lowcode-types'
import { designerAntdConfig } from '@cdlab996/lowcode-utils'
import type { ThemeConfig } from 'antd'
import { App, ConfigProvider } from 'antd'
import enUS from 'antd/es/locale/en_US'
import zhCN from 'antd/es/locale/zh_CN'
import type { ReactElement } from 'react'
import { createElement } from 'react'
import { flushSync } from 'react-dom'
import type { Root } from 'react-dom/client'
import { createRoot } from 'react-dom/client'
import { EngineContext } from './context'
import { builtinHotkey } from './inner-plugins/builtin-hotkey'
import { componentMetaParser } from './inner-plugins/component-meta-parser'
import { defaultContextMenu } from './inner-plugins/default-context-menu'
import { defaultPanelRegistry } from './inner-plugins/default-panel-registry'
import { createEngineServices } from './services'

export const version: string = VERSION_PLACEHOLDER

export interface EngineOptions {
  /** The workbench is rendered in it */
  container: HTMLElement
  /** Tells the stored layouts apart when the page has several engines */
  id?: string
  config?: IPublicTypeEngineOptions
  /** In the order their panes appear; `[plugin, options]` for one with options */
  plugins?: (IPublicTypePlugin | [plugin: IPublicTypePlugin, options: any])[]
}

/** An engine: the APIs its plugins get too, and its life. */
export interface Engine
  extends Omit<IPublicModelPluginContext, 'pluginEvent' | 'onDispose'> {
  /** Starts the plugins and renders the workbench. */
  start(): Promise<void>
  /** Releases everything; to call at any time, also during `start()`. */
  dispose(): Promise<void>
}

/** A CSS variable of the engine theme on the page, or its default. */
function themeColor(name: string, fallback: string) {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim()
  return value || fallback
}

/**
 * antd's theme for the designer UI, from the engine's CSS variables (antd
 * derives its palette from concrete colors, not from `var()`).
 */
function antdTheme(): ThemeConfig {
  return {
    token: {
      colorPrimary: themeColor('--color-brand', '#006cff'),
      fontSize: 12,
    },
  }
}

/**
 * Renders the workbench synchronously (the code after it reads its DOM),
 * inside antd's theme; antd's static `message` / `modal` get it too.
 */
function mount(container: HTMLElement, element: ReactElement): Root {
  const theme = antdTheme()
  // antd inserts a space in two-character CJK button labels by default
  const button = { autoInsertSpace: false }
  // antd's own texts (empty states, pickers, modal buttons) in the engine
  // locale; switching the locale reloads the designer
  const locale = globalLocale.getLocale() === 'en-US' ? enUS : zhCN
  Object.assign(designerAntdConfig, { theme, button, locale })
  ConfigProvider.config({
    holderRender: (children) =>
      createElement(ConfigProvider, { theme, button, locale }, children),
  })
  const root = createRoot(container)
  flushSync(() =>
    root.render(
      createElement(
        ConfigProvider,
        { theme, button, locale },
        createElement(App, { component: false }, element),
      ),
    ),
  )
  return root
}

/**
 * Creates an engine. The page is not touched before `start()`, and more
 * plugins can be registered until then. Materials are for a plugin to load, or
 * for after `start()`: the built-in plugins complete the component metas.
 */
export function createEngine(options: EngineOptions): Engine {
  const { container, id, config = {}, plugins = [] } = options
  const services = createEngineServices(id)
  services.get(ConfigToken).set('ENGINE_VERSION', version)
  services.get(ConfigToken).setEngineOptions(config)

  let root: Root | undefined
  let starting: Promise<void> | undefined
  let disposing: Promise<void> | undefined

  const run = async () => {
    const designer = services.get(DesignerToken)
    const builtin: IPublicTypePlugin[] = [
      OutlinePlugin,
      componentMetaParser(designer),
      defaultPanelRegistry(designer),
      builtinHotkey,
      registerDefaults,
      defaultContextMenu,
      CommandPlugin,
    ]
    for (const entry of [...builtin, ...plugins]) {
      const [plugin, pluginOptions] = Array.isArray(entry) ? entry : [entry]
      await engine.plugins.register(plugin, pluginOptions)
    }
    await services.get(PluginsToken).init()
    if (disposing) return

    services.get(HostToken).mount(container)
    services.get(HotkeyToken).mount(window)
    services.get(FocusToken).mount(window)
    const workbench = createElement(Workbench, {
      skeleton: services.get(SkeletonToken),
      className: 'engine-main',
      topAreaItemClassName: 'engine-actionitem',
    })
    root = mount(
      container,
      createElement(EngineContext.Provider, { value: engine }, workbench),
    )
  }

  const release = async () => {
    await services.get(PluginsToken).dispose()
    root?.unmount()
    services.dispose()
  }

  const engine: Engine = Object.assign(services.get(PluginContextToken), {
    start() {
      if (disposing) return Promise.reject(new Error('The engine is disposed'))
      starting ??= run()
      return starting
    },
    dispose() {
      disposing ??= release()
      return disposing
    },
  })
  return engine
}
