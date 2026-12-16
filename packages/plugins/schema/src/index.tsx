import { EllipsisOutlined } from '@ant-design/icons'
import { definePlugin } from '@cdlab996/lowcode-engine'
import * as React from 'react'
import PluginSchema from './editor'

export interface SchemaPluginOptions {
  /** Shows the schema of the project instead of that of the page */
  isProjectSchema?: boolean
}

export default definePlugin({
  name: 'LowcodePluginSchema',
  setup(ctx, options: SchemaPluginOptions | undefined) {
    const panel = ctx.workbench.add({
      type: 'panel',
      name: 'LowcodePluginSchema',
      area: 'left',
      align: 'bottom',
      icon: <EllipsisOutlined />,
      title: 'Schema',
      width: 'calc(100% - 50px)',
      content: () => (
        <PluginSchema
          pluginContext={ctx}
          panel={panel}
          showProjectSchema={options?.isProjectSchema ?? false}
        />
      ),
    })
  },
})
