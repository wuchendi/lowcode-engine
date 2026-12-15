/* eslint-disable max-len */
/* eslint-disable no-param-reassign */

import type { IDesigner } from '@cdlab996/lowcode-designer'
import { Designer } from '@cdlab996/lowcode-designer'
import {
  Skeleton as InnerSkeleton,
  registerDefaults,
  Workbench,
} from '@cdlab996/lowcode-editor-skeleton'
import type {
  IEditor,
  ILowCodePluginContextApiAssembler,
  ILowCodePluginContextPrivate,
  PluginPreference,
} from '@cdlab996/lowcode-engine-core'
import {
  commonEvent,
  Editor,
  Event,
  engineConfig,
  globalContext,
  globalLocale,
  Command as InnerCommand,
  Hotkey as InnerHotkey,
  Setters as InnerSetters,
  LowCodePluginManager,
} from '@cdlab996/lowcode-engine-core'
import {
  Canvas,
  Command,
  Common,
  CommonUI,
  Config,
  Hotkey,
  Logger,
  Material,
  Plugins,
  Project,
  Setters,
  Skeleton,
} from '@cdlab996/lowcode-shell'
import type {
  IPublicApiPlugins,
  IPublicModelDocumentModel,
  IPublicModelPluginContext,
  IPublicTypeEngineOptions,
  IPublicTypePluginMeta,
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
import './modules/live-editing'
import { CommandPlugin } from '@cdlab996/lowcode-plugin-command'
import { OutlinePlugin } from '@cdlab996/lowcode-plugin-outline-pane'
import { builtinHotkey } from './inner-plugins/builtin-hotkey'
import { componentMetaParser } from './inner-plugins/component-meta-parser'
import { defaultContextMenu } from './inner-plugins/default-context-menu'
import { defaultPanelRegistry } from './inner-plugins/default-panel-registry'
import * as classes from './modules/classes'
import { shellModelFactory } from './modules/shell-model-factory'
import symbols from './modules/symbols'

export * from './modules/designer-types'
export * from './modules/lowcode-types'
export * from './modules/skeleton-types'

async function registryInnerPlugin(
  designer: IDesigner,
  editor: IEditor,
  plugins: IPublicApiPlugins,
): Promise<void> {
  // Register the built-in plugins
  const componentMetaParserPlugin = componentMetaParser(designer)
  const defaultPanelRegistryPlugin = defaultPanelRegistry(editor)
  await plugins.register(OutlinePlugin, {}, { autoInit: true })
  await plugins.register(componentMetaParserPlugin)
  await plugins.register(defaultPanelRegistryPlugin)
  await plugins.register(builtinHotkey)
  await plugins.register(registerDefaults, {}, { autoInit: true })
  await plugins.register(defaultContextMenu)
  await plugins.register(CommandPlugin, {})
}

const editor = new Editor()
globalContext.register(editor, Editor)
globalContext.register(editor, 'editor')

const engineContext: Partial<ILowCodePluginContextPrivate> = {}

const innerSkeleton = new InnerSkeleton(editor)
editor.set('skeleton' as any, innerSkeleton)

const designer = new Designer({ editor, shellModelFactory })
editor.set('designer' as any, designer)

const { project: innerProject } = designer

const innerHotkey = new InnerHotkey()
const hotkey = new Hotkey(innerHotkey)
const project = new Project(innerProject)
const skeleton = new Skeleton(innerSkeleton, 'any')
const innerSetters = new InnerSetters()
const setters = new Setters(innerSetters)
const innerCommand = new InnerCommand()
const command = new Command(
  innerCommand,
  engineContext as IPublicModelPluginContext,
)

const material = new Material(editor)
const commonUI = new CommonUI(editor)
editor.set('project', project)
editor.set('setters' as any, setters)
editor.set('material', material)
editor.set('innerHotkey', innerHotkey)
const config = new Config(engineConfig)
const event = new Event(commonEvent, { prefix: 'common' })
const logger = new Logger({ level: 'warn', bizName: 'common' })
const common = new Common()
const canvas = new Canvas(editor)
let plugins: Plugins

const pluginContextApiAssembler: ILowCodePluginContextApiAssembler = {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  assembleApis: (
    context: ILowCodePluginContextPrivate,
    pluginName: string,
    meta: IPublicTypePluginMeta,
  ) => {
    context.hotkey = hotkey
    context.project = project
    context.skeleton = new Skeleton(innerSkeleton, pluginName)
    context.setters = setters
    context.material = material
    const eventPrefix = meta?.eventPrefix || 'common'
    const commandScope = meta?.commandScope
    context.event = new Event(commonEvent, { prefix: eventPrefix })
    context.config = config
    context.common = common
    context.canvas = canvas
    context.plugins = plugins
    context.logger = new Logger({
      level: 'warn',
      bizName: `plugin:${pluginName}`,
    })
    context.commonUI = commonUI
    context.command = new Command(
      innerCommand,
      context as IPublicModelPluginContext,
      {
        commandScope,
      },
    )
    editor.set('pluginContext', context)
  },
}

const innerPlugins = new LowCodePluginManager(pluginContextApiAssembler)
plugins = new Plugins(innerPlugins).toProxy()
editor.set('innerPlugins' as any, innerPlugins)
editor.set('plugins' as any, plugins)

engineContext.skeleton = skeleton
engineContext.plugins = plugins
engineContext.project = project
engineContext.setters = setters
engineContext.material = material
engineContext.event = event
engineContext.logger = logger
engineContext.hotkey = hotkey
engineContext.common = common
engineContext.canvas = canvas
engineContext.commonUI = commonUI
engineContext.command = command

export {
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
}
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

registryInnerPlugin(designer, editor, plugins)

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
      skeleton: innerSkeleton,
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
