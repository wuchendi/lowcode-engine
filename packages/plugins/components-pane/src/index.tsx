import { AppstoreOutlined } from '@ant-design/icons'
import { definePlugin } from '@cdlab996/lowcode-engine'
import ComponentsPane from './pane'

export default definePlugin({
  name: 'ComponentPanelPlugin',
  setup(ctx) {
    ctx.workbench.add({
      type: 'panel',
      name: 'componentsPane',
      area: 'left',
      icon: <AppstoreOutlined />,
      title: { type: 'i18n', 'zh-CN': '组件库', 'en-US': 'Components' },
      needsCanvas: true,
      content: ComponentsPane,
      contentProps: { pluginContext: ctx },
    })
  },
})
