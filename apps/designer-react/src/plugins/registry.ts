import { plugins } from '@cdlab996/lowcode-engine'
import EngineExt from '@cdlab996/lowcode-engine-ext-vue'
import CodeEditor from '@cdlab996/lowcode-plugin-code-editor'
import ComponentsPane from '@cdlab996/lowcode-plugin-components-pane'
import DataSourcePane from '@cdlab996/lowcode-plugin-datasource-pane'
import Inject from '@cdlab996/lowcode-plugin-inject'
import ManualPlugin from '@cdlab996/lowcode-plugin-manual'
import SchemaPlugin from '@cdlab996/lowcode-plugin-schema'
import SetDocUrlPlugin from '@cdlab996/lowcode-plugin-set-doc-url'
import SetRefPropPlugin from '@cdlab996/lowcode-plugin-set-ref-prop'
import SimulatorResizer from '@cdlab996/lowcode-plugin-simulator-select'
import UndoRedoPlugin from '@cdlab996/lowcode-plugin-undo-redo'
import ZhEnPlugin from '@cdlab996/lowcode-plugin-zh-en'
import { projectPlugins } from '../project'

export default async function registerPlugins() {
  // Local materials, setters and plugins for debugging (`?debug`)
  await plugins.register(Inject)
  await plugins.register(SetRefPropPlugin)
  // The doc link of each component in the settings pane
  await plugins.register(SetDocUrlPlugin)
  // The materials, then the saved project or the sample
  await plugins.register(projectPlugins.init)
  if (projectPlugins.logo) await plugins.register(projectPlugins.logo)
  await plugins.register(ComponentsPane)
  await plugins.register(projectPlugins.pages)
  await plugins.register(projectPlugins.lowCodeComponents)
  await plugins.register(projectPlugins.blocks)
  await plugins.register(projectPlugins.materials)
  await plugins.register(DataSourcePane)
  await plugins.register(CodeEditor, { framework: 'react' })
  await plugins.register(SchemaPlugin)
  await plugins.register(ManualPlugin, {
    href: 'https://lowcode-engine.cn/site/docs/guide/quickStart/intro',
  })
  await plugins.register(SimulatorResizer)
  await plugins.register(UndoRedoPlugin)
  await plugins.register(ZhEnPlugin)
  await plugins.register(projectPlugins.canvasLocale)
  await plugins.register(projectPlugins.actions)
  await plugins.register(EngineExt.plugin)
}
