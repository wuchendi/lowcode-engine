/* eslint-disable max-len */
/* eslint-disable no-param-reassign */

import { createElement } from 'react'
import type { ReactElement } from 'react'
import type { ThemeConfig } from 'antd'
import { App, ConfigProvider } from 'antd'
import enUS from 'antd/es/locale/en_US'
import zhCN from 'antd/es/locale/zh_CN'
import { flushSync } from 'react-dom'
import type { Root } from 'react-dom/client'
import { createRoot } from 'react-dom/client'
import type { IEditor } from '@cdlab996/lowcode-editor-core'
import {
  commonEvent,
  Editor,
  engineConfig,
  globalContext,
  globalLocale,
  Command as InnerCommand,
  Hotkey as InnerHotkey,
  Setters as InnerSetters,
} from '@cdlab996/lowcode-editor-core'
import type {
  IPublicApiPlugins,
  IPublicApiWorkspace,
  IPublicModelDocumentModel,
  IPublicModelPluginContext,
  IPublicTypeDisposable,
  IPublicTypeEngineOptions,
  IPublicTypePluginMeta,
} from '@cdlab996/lowcode-types'
import { IPublicEnumPluginRegisterLevel } from '@cdlab996/lowcode-types'
import type {
  IDesigner,
  ILowCodePluginContextApiAssembler,
  ILowCodePluginContextPrivate,
  PluginPreference,
} from '@cdlab996/lowcode-designer'
import { Designer, LowCodePluginManager } from '@cdlab996/lowcode-designer'
import {
  Skeleton as InnerSkeleton,
  registerDefaults,
  Workbench,
} from '@cdlab996/lowcode-editor-skeleton'
import type { IWorkspace } from '@cdlab996/lowcode-workspace'
import {
  Workspace as InnerWorkspace,
  Workbench as WorkSpaceWorkbench,
} from '@cdlab996/lowcode-workspace'
import {
  Canvas,
  Command,
  Common,
  CommonUI,
  Config,
  Event,
  Hotkey,
  Logger,
  Material,
  Plugins,
  Project,
  Setters,
  Skeleton,
  Workspace,
} from '@cdlab996/lowcode-shell'
import { designerAntdConfig, isPlainObject } from '@cdlab996/lowcode-utils'
import './modules/live-editing'
import * as classes from './modules/classes'
import symbols from './modules/symbols'
import { componentMetaParser } from './inner-plugins/component-meta-parser'
import { defaultPanelRegistry } from './inner-plugins/default-panel-registry'
import { shellModelFactory } from './modules/shell-model-factory'
import { builtinHotkey } from './inner-plugins/builtin-hotkey'
import { defaultContextMenu } from './inner-plugins/default-context-menu'
import { CommandPlugin } from '@cdlab996/lowcode-plugin-command'
import { OutlinePlugin } from '@cdlab996/lowcode-plugin-outline-pane'

export * from './modules/skeleton-types'
export * from './modules/designer-types'
export * from './modules/lowcode-types'

async function registryInnerPlugin(
  designer: IDesigner,
  editor: IEditor,
  plugins: IPublicApiPlugins,
): Promise<IPublicTypeDisposable> {
  // 注册一批内置插件
  const componentMetaParserPlugin = componentMetaParser(designer)
  const defaultPanelRegistryPlugin = defaultPanelRegistry(editor)
  await plugins.register(OutlinePlugin, {}, { autoInit: true })
  await plugins.register(componentMetaParserPlugin)
  await plugins.register(defaultPanelRegistryPlugin)
  await plugins.register(builtinHotkey)
  await plugins.register(registerDefaults, {}, { autoInit: true })
  await plugins.register(defaultContextMenu)
  await plugins.register(CommandPlugin, {})

  return () => {
    plugins.delete(OutlinePlugin.pluginName)
    plugins.delete(componentMetaParserPlugin.pluginName)
    plugins.delete(defaultPanelRegistryPlugin.pluginName)
    plugins.delete(builtinHotkey.pluginName)
    plugins.delete(registerDefaults.pluginName)
    plugins.delete(defaultContextMenu.pluginName)
    plugins.delete(CommandPlugin.pluginName)
  }
}

const innerWorkspace: IWorkspace = new InnerWorkspace(
  registryInnerPlugin,
  shellModelFactory,
)
const workspace: IPublicApiWorkspace = new Workspace(innerWorkspace)
const editor = new Editor()
globalContext.register(editor, Editor)
globalContext.register(editor, 'editor')
globalContext.register(innerWorkspace, 'workspace')

const engineContext: Partial<ILowCodePluginContextPrivate> = {}

const innerSkeleton = new InnerSkeleton(editor)
editor.set('skeleton' as any, innerSkeleton)

const designer = new Designer({ editor, shellModelFactory })
editor.set('designer' as any, designer)

const { project: innerProject } = designer

const innerHotkey = new InnerHotkey()
const hotkey = new Hotkey(innerHotkey)
const project = new Project(innerProject)
const skeleton = new Skeleton(innerSkeleton, 'any', false)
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
    context.skeleton = new Skeleton(innerSkeleton, pluginName, false)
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
    context.workspace = workspace
    context.commonUI = commonUI
    context.command = new Command(
      innerCommand,
      context as IPublicModelPluginContext,
      {
        commandScope,
      },
    )
    context.registerLevel = IPublicEnumPluginRegisterLevel.Default
    context.isPluginRegisteredInWorkspace = false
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
engineContext.workspace = workspace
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
  workspace,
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

const pluginPromise = registryInnerPlugin(designer, editor, plugins)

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

  if (options && options.enableWorkspaceMode) {
    const disposeFun = await pluginPromise
    disposeFun && disposeFun()
    mount(
      createElement(WorkSpaceWorkbench, {
        workspace: innerWorkspace,
        // skeleton: workspace.skeleton,
        className: 'engine-main',
        topAreaItemClassName: 'engine-actionitem',
      }),
    )
    innerWorkspace.enableAutoOpenFirstWindow = engineConfig.get(
      'enableAutoOpenFirstWindow',
      true,
    )
    innerWorkspace.setActive(true)
    innerWorkspace.initWindow()
    innerHotkey.activate(false)
    await innerWorkspace.plugins.init(pluginPreference)
    return
  }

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
