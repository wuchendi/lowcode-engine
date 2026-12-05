import { DatabaseOutlined } from '@ant-design/icons'
import type { IPublicModelPluginContext } from '@cdlab996/lowcode-types'
import enUS from './locale/en-US.json'
import zhCN from './locale/zh-CN.json'
import DataSourcePanePlugin from './pane'
import type { DataSourcePaneImportPlugin, DataSourceType } from './types'

export interface Options {
  importPlugins?: DataSourcePaneImportPlugin[]
  dataSourceTypes: DataSourceType[]
}

const plugin = (ctx: IPublicModelPluginContext, options?: Options) => {
  return {
    width: 300,
    // Plugin dependencies (array of plugin names)
    dep: [],
    // Data and methods exposed by the plugin
    exports() {
      return {}
    },
    // Plugin init function, called right after the engine initializes
    init() {
      const dataSourceTypes =
        ctx.preference.getPreferenceValue('dataSourceTypes') ||
        options?.dataSourceTypes
      const importPlugins =
        ctx.preference.getPreferenceValue('importPlugins') ||
        options?.importPlugins
      const schemaDock = ctx.skeleton.add({
        area: 'leftArea',
        name: 'dataSourcePane',
        type: 'PanelDock',
        props: {
          icon: <DatabaseOutlined />,
          description: {
            type: 'i18n',
            'zh-CN': zhCN.DataSources,
            'en-US': enUS.DataSources,
          },
        },
        panelProps: {
          width: '300px',
          // title: 'Source panel',
        },
        content: DataSourcePanePlugin,
        contentProps: {
          importPlugins,
          dataSourceTypes,
          event: ctx.event,
          project: ctx.project,
          logger: ctx.logger,
          setters: ctx.setters,
        },
      })

      schemaDock && schemaDock.disable()
      ctx.project.onSimulatorRendererReady(() => {
        schemaDock?.enable()
      })
    },
  }
}

plugin.pluginName = 'DataSourcePane'
plugin.meta = {
  preferenceDeclaration: {
    title: 'Data source pane plugin preferences',
    properties: [
      {
        key: 'importPlugins',
        type: 'array',
        description: '',
      },
      {
        key: 'dataSourceTypes',
        type: 'array',
        description: 'Data source types',
      },
    ],
  },
}

export default plugin
