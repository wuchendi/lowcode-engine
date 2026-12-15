import { EllipsisOutlined } from '@ant-design/icons'
import { definePlugin } from '@cdlab996/lowcode-engine'
import * as React from 'react'
import type { SchemaPluginContext } from './editor'
import PluginSchema from './editor'
import { enUS, zhCN } from './locale'

export interface SchemaPluginOptions {
  /** Shows the schema of the project instead of that of the page */
  isProjectSchema?: boolean
}

export default definePlugin({
  name: 'LowcodePluginSchema',
  setup(ctx, options: SchemaPluginOptions | undefined) {
    const texts = ctx.common.utils.createIntl({ 'en-US': enUS, 'zh-CN': zhCN })
    const pluginContext: SchemaPluginContext = { ...ctx, ...texts }

    ctx.skeleton.add({
      area: 'leftArea',
      name: 'LowcodePluginSchema',
      type: 'PanelDock',
      props: {
        align: 'bottom',
        icon: <EllipsisOutlined />,
        description: 'Schema',
      },
      panelProps: {
        width: 'calc(100% - 50px)',
      },
      content: () => (
        <PluginSchema
          pluginContext={pluginContext}
          showProjectSchema={options?.isProjectSchema ?? false}
        />
      ),
    })
  },
})
