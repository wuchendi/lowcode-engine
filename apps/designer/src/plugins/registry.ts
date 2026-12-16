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
import SchemaPlugin from '@cdlab996/lowcode-plugin-schema'
import ZhEnPlugin from '@cdlab996/lowcode-plugin-zh-en'
import { SettersPlugin } from '@cdlab996/lowcode-setters'
import type { Plugin } from '@cdlab996/lowcode-types'
import { intl } from '@/locale'
import { projectPlugins } from '@/project'
import { isVue, runtime } from '@/runtime'
import RuntimeSwitch from './runtime-switch'

const dataSourcePane = DataSourcePanePlugin.with({
  dataSourceTypes: [
    { type: 'fetch' },
    isVue
      ? {
          type: 'jsonp',
          // The JSONP options of the Vue renderer and the generated code
          schema: {
            type: 'object',
            properties: {
              options: {
                type: 'object',
                properties: {
                  jsonpCallback: {
                    title: intl('JsonpCallbackParam'),
                    type: 'string',
                  },
                  jsonpCallbackFunction: {
                    title: intl('JsonpCallbackFunction'),
                    type: 'string',
                  },
                },
              },
            },
          },
        }
      : { type: 'jsonp' },
  ],
})

/** The plugins of the designer, in the order their panes and buttons appear. */
export const plugins: Plugin[] = [
  // Set ref-id in the advanced settings panel
  SetRefPropPlugin,

  // Set the v-loading directive in the advanced panel
  ...(isVue ? [DirectiveLoadingPlugin] : []),

  // Inject a docUrl into every component
  SetDocUrlPlugin,

  // Load the default asset package and schema
  projectPlugins.init,

  // Logo and runtime switching
  ...(projectPlugins.logo ? [projectPlugins.logo] : []),
  RuntimeSwitch,

  ComponentsPane,

  // Page management: create, switch and delete pages
  projectPlugins.pages,

  // Register component docs as low-code components
  projectPlugins.lowCodeComponents,

  // Blocks: save a node tree, then insert it from the panel
  projectPlugins.blocks,

  // Materials: load materials from an assets.json URL
  projectPlugins.materials,

  dataSourcePane,

  // The source code panel
  CodeEditor.with({ framework: runtime }),

  // The schema panel
  SchemaPlugin,

  // The user guide (Vue runtime guide only)
  ...(isVue
    ? [
        ManualPlugin.with({
          href: 'https://wcd.pages.dev/posts/lowcode-engine-vue-guide/',
        }),
      ]
    : []),

  // Canvas switching
  SimulatorSelectPlugin,

  UndoRedoPlugin,

  // Generate a Vue / React project
  CodeGenerator.with(
    isVue
      ? { framework: 'vue', vue: runtime === 'vue2' ? 2 : 3 }
      : { framework: 'react' },
  ),

  // Chinese/English switching
  ZhEnPlugin,

  // Canvas locale switching (project i18n copy)
  projectPlugins.canvasLocale,

  // Action buttons (save, export, import, reset, preview)
  projectPlugins.actions,

  SettersPlugin,
]
