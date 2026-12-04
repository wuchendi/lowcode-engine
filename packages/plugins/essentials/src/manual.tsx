import { QuestionCircleOutlined } from '@ant-design/icons'
import type { IPublicModelPluginContext } from '@cdlab996/lowcode-types'
import React from 'react'

interface Options {
  /**
   * Link address
   */
  href: string
  /**
   * Link target, default is '_blank'
   */
  target?: '_blank' | '_self' | '_parent' | '_top' | string
}

const PluginManual = (ctx: IPublicModelPluginContext, options: Options) => {
  return {
    init() {
      const { href, target = '_blank' } = options

      ctx.skeleton.add({
        area: 'leftArea',
        name: 'manualPane',
        type: 'PanelDock',
        props: {
          align: 'bottom',
          icon: <QuestionCircleOutlined />,
          description: { type: 'i18n', 'zh-CN': '如何使用', 'en-US': 'Help' },
          onClick() {
            window.open(href, target)?.focus()
          },
        },
      })
    },
  }
}

PluginManual.pluginName = 'PluginManual'
PluginManual.meta = {
  preferenceDeclaration: {
    title: 'PluginManual Plugin Parameter Definition',
    properties: [
      {
        key: 'href',
        type: 'string',
        description: 'Link address',
      },
      {
        key: 'target',
        type: 'string',
        description: 'Link target',
      },
    ],
  },
}

export default PluginManual
