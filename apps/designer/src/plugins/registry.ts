import { plugins } from '@cdlab996/lowcode-engine'

/**
 * More plugins can be found here
 *
 * https://github.com/cdLab996/lowcode-engine-demo-vue?tab=readme-ov-file#-credits
 */

import CodeEditor from '@cdlab996/lowcode-plugin-code-editor'
import CodeGenerator from '@cdlab996/lowcode-plugin-code-generator'
// The pane of the 2.x plugin: registered here with our titles
import ComponentsPane from '@cdlab996/lowcode-plugin-components-pane'
import DataSourcePanePlugin from '@cdlab996/lowcode-plugin-datasource-pane'
import {
  DirectiveLoadingPlugin,
  ManualPlugin,
  SetDocUrlPlugin,
  SetRefPropPlugin,
  SimulatorSelectPlugin,
  UndoRedoPlugin,
} from '@cdlab996/lowcode-plugin-essentials'
import Inject from '@cdlab996/lowcode-plugin-inject'
import SchemaPlugin from '@cdlab996/lowcode-plugin-schema'
import ZhEnPlugin from '@cdlab996/lowcode-plugin-zh-en'
import Setters from '@cdlab996/lowcode-setters'
import { projectPlugins } from '@/project'
import { isVue, runtime } from '@/runtime'
import RuntimeSwitch from './runtime-switch'

export default async function registerPlugins() {
  // Inject: debugging support
  await plugins.register(Inject)

  // Set ref-id in the advanced settings panel
  await plugins.register(SetRefPropPlugin)

  // Set the v-loading directive in the advanced panel
  if (isVue) await plugins.register(DirectiveLoadingPlugin)

  // Inject a docUrl into every component
  await plugins.register(SetDocUrlPlugin)

  // Load the default asset package and schema
  await plugins.register(projectPlugins.init)

  // Logo and runtime switching
  if (projectPlugins.logo) await plugins.register(projectPlugins.logo)
  await plugins.register(RuntimeSwitch)

  await plugins.register(ComponentsPane)

  // Page management: create, switch and delete pages
  await plugins.register(projectPlugins.pages)

  // Register component docs as low-code components
  await plugins.register(projectPlugins.lowCodeComponents)

  // Blocks: save a node tree, then insert it from the panel
  await plugins.register(projectPlugins.blocks)

  // Materials: load materials from an assets.json URL
  await plugins.register(projectPlugins.materials)

  // Register the data source panel
  await plugins.register(DataSourcePanePlugin)

  // Register the source code panel
  await plugins.register(CodeEditor, { framework: runtime })

  // Register the schema panel
  await plugins.register(SchemaPlugin)

  // Register the user guide (Vue runtime guide only)
  if (isVue) {
    await plugins.register(ManualPlugin, {
      href: 'https://wcd.pages.dev/posts/lowcode-engine-vue-guide/',
    })
  }

  // Canvas switching
  await plugins.register(SimulatorSelectPlugin)

  // Register undo/redo
  await plugins.register(UndoRedoPlugin)

  // Code generation: generate a Vue / React project
  await plugins.register(
    CodeGenerator,
    isVue
      ? { framework: 'vue', vue: runtime === 'vue2' ? 2 : 3 }
      : { framework: 'react' },
  )

  // Chinese/English switching
  await plugins.register(ZhEnPlugin)

  // Canvas locale switching (project i18n copy)
  await plugins.register(projectPlugins.canvasLocale)

  // Register action buttons (save, export, import, reset, preview)
  await plugins.register(projectPlugins.actions)

  // Register setters
  await plugins.register(Setters.plugin)
}
