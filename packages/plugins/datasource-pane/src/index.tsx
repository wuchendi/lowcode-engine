import { DatabaseOutlined } from '@ant-design/icons'
import { definePlugin } from '@cdlab996/lowcode-engine'
import enUS from './locale/en-US.json'
import zhCN from './locale/zh-CN.json'
import DataSourcePanePlugin from './pane'
import type { DataSourcePaneImportPlugin, DataSourceType } from './types'

export interface Options {
  importPlugins?: DataSourcePaneImportPlugin[]
  dataSourceTypes: DataSourceType[]
}

export default definePlugin({
  name: 'DataSourcePane',
  setup(ctx, options: Options) {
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
      },
      content: DataSourcePanePlugin,
      contentProps: {
        importPlugins: options.importPlugins,
        dataSourceTypes: options.dataSourceTypes,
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
})
