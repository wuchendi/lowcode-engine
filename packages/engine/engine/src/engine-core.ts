/* eslint-disable max-len */
/* eslint-disable no-param-reassign */

import type { Designer } from '@cdlab996/lowcode-designer'
import { DesignerToken } from '@cdlab996/lowcode-designer'
import {
  registerDefaults,
  SkeletonToken,
  Workbench,
} from '@cdlab996/lowcode-editor-skeleton'
import type { PluginPreference } from '@cdlab996/lowcode-engine-core'
import {
  ConfigToken,
  FocusToken,
  globalLocale,
  HotkeyToken,
  PluginContextToken,
} from '@cdlab996/lowcode-engine-core'
import { CommandPlugin } from '@cdlab996/lowcode-plugin-command'
import { OutlinePlugin } from '@cdlab996/lowcode-plugin-outline-pane'
import type {
  IPublicApiPlugins,
  IPublicModelDocumentModel,
  IPublicTypeEngineOptions,
} from '@cdlab996/lowcode-types'
import { designerAntdConfig, isPlainObject } from '@cdlab996/lowcode-utils'
import type { ThemeConfig } from 'antd'
import { App, ConfigProvider } from 'antd'
import enUS from 'antd/es/locale/en_US'
import zhCN from 'antd/es/locale/zh_CN'
import type { ReactElement } from 'react'
import { createElement } from 'react'
import { flushSync } from 'react-dom'
import type { Root } from 'react-dom/client'
import { createRoot } from 'react-dom/client'
import { builtinHotkey } from './inner-plugins/builtin-hotkey'
import { componentMetaParser } from './inner-plugins/component-meta-parser'
import { defaultContextMenu } from './inner-plugins/default-context-menu'
import { defaultPanelRegistry } from './inner-plugins/default-panel-registry'
import * as classes from './modules/classes'
import symbols from './modules/symbols'
import { createEngineServices } from './services'
import './modules/live-editing'

export * from './modules/designer-types'
export * from './modules/lowcode-types'
export * from './modules/skeleton-types'

async function registryInnerPlugin(
  designer: Designer,
  plugins: IPublicApiPlugins,
): Promise<void> {
  // Register the built-in plugins
  await plugins.register(OutlinePlugin, {}, { autoInit: true })
  await plugins.register(componentMetaParser(designer))
  await plugins.register(defaultPanelRegistry(designer))
  await plugins.register(builtinHotkey)
  await plugins.register(registerDefaults, {}, { autoInit: true })
  await plugins.register(defaultContextMenu)
  await plugins.register(CommandPlugin, {})
}

const services = createEngineServices()
const engineConfig = services.get(ConfigToken)
services.get(HotkeyToken).mount(window)
services.get(FocusToken).mount(window)

export const {
  canvas,
  command,
  common,
  commonUI,
  config,
  event,
  hotkey,
  logger,
  material,
  plugins,
  project,
  setters,
  skeleton,
} = services.get(PluginContextToken)
// declare this is open-source version
export const isOpenSource = true
export const __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = {
  symbols,
  classes,
}
engineConfig.set('isOpenSource', isOpenSource)

// container which will host LowCodeEngine DOM
let engineContainer: HTMLElement
let engineRoot: Root | undefined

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
function mount(element: ReactElement) {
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
  engineRoot = createRoot(engineContainer)
  flushSync(() =>
    engineRoot!.render(
      createElement(
        ConfigProvider,
        { theme, button, locale },
        createElement(App, { component: false }, element),
      ),
    ),
  )
}
export const version: string = VERSION_PLACEHOLDER
engineConfig.set('ENGINE_VERSION', version)

registryInnerPlugin(services.get(DesignerToken), plugins)

export async function init(
  container?: HTMLElement,
  options?: IPublicTypeEngineOptions,
  pluginPreference?: PluginPreference,
) {
  await destroy()
  let engineOptions: IPublicTypeEngineOptions | null | undefined = null
  if (isPlainObject(container)) {
    engineOptions = container as IPublicTypeEngineOptions
    engineContainer = document.createElement('div')
    engineContainer.id = 'engine'
    document.body.appendChild(engineContainer)
  } else {
    engineOptions = options
    engineContainer = container!
    if (!container) {
      engineContainer = document.createElement('div')
      engineContainer.id = 'engine'
      document.body.appendChild(engineContainer)
    }
  }
  engineConfig.setEngineOptions(engineOptions as any)

  await plugins.init(pluginPreference as any)

  mount(
    createElement(Workbench, {
      skeleton: services.get(SkeletonToken),
      className: 'engine-main',
      topAreaItemClassName: 'engine-actionitem',
    }),
  )
}

export async function destroy() {
  // remove all documents
  const { documents } = project
  if (Array.isArray(documents) && documents.length > 0) {
    documents.forEach((doc: IPublicModelDocumentModel) =>
      project.removeDocument(doc),
    )
  }

  // TODO: delete plugins except for core plugins

  // unmount DOM container, this will trigger React componentWillUnmount lifeCycle,
  // so necessary cleanups will be done.
  engineRoot?.unmount()
  engineRoot = undefined
}
