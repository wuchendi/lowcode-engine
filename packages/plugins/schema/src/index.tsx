import { EllipsisOutlined } from '@ant-design/icons'
import type { IPublicModelPluginContext } from '@cdlab996/lowcode-types'
import * as React from 'react'
import type { SchemaPluginContext } from './editor'
import PluginSchema from './editor'
import { enUS, zhCN } from './locale'

const plugin = (ctx: IPublicModelPluginContext, options: any) => {
  return {
    // Plugin init function, called right after the engine initializes
    init() {
      const { intl, intlNode, getLocale } = ctx.common.utils.createIntl({
        'en-US': enUS,
        'zh-CN': zhCN,
      })
      Object.assign(ctx, { intl, intlNode, getLocale })
      const isProjectSchema = (options && options['isProjectSchema']) === true

      // Add a panel to the engine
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
            pluginContext={ctx as SchemaPluginContext}
            showProjectSchema={isProjectSchema}
          />
        ),
      })
    },
  }
}

plugin.pluginName = 'LowcodePluginSchema'
plugin.meta = {
  preferenceDeclaration: {
    title: 'Schema panel settings',
    properties: [
      {
        key: 'isProjectSchema',
        type: 'boolean',
        description: 'Whether the panel shows the project schema',
        default: false,
      },
    ],
  },
}

export default plugin
