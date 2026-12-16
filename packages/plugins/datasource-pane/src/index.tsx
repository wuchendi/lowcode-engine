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
    ctx.workbench.add({
      type: 'panel',
      name: 'dataSourcePane',
      area: 'left',
      icon: <DatabaseOutlined />,
      title: {
        type: 'i18n',
        'zh-CN': zhCN.DataSources,
        'en-US': enUS.DataSources,
      },
      width: 300,
      needsCanvas: true,
      content: DataSourcePanePlugin,
      contentProps: {
        importPlugins: options.importPlugins,
        dataSourceTypes: options.dataSourceTypes,
        project: ctx.project,
        canvas: ctx.canvas,
        logger: ctx.logger,
        setters: ctx.setters,
      },
    })
  },
})
