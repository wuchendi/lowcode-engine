import { QuestionCircleOutlined } from '@ant-design/icons'
import { definePlugin } from '@cdlab996/lowcode-engine'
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

export default definePlugin({
  name: 'PluginManual',
  setup(ctx, { href, target = '_blank' }: Options) {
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
})
