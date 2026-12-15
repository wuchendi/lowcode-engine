import { AppstoreOutlined } from '@ant-design/icons'
import { definePlugin } from '@cdlab996/lowcode-engine'
import ComponentsPane from './pane'

export default definePlugin({
  name: 'ComponentPanelPlugin',
  setup(ctx) {
    const { skeleton, project } = ctx
    // Register the components pane
    const componentsPane = skeleton.add({
      area: 'leftArea',
      type: 'PanelDock',
      name: 'componentsPane',
      content: ComponentsPane,
      contentProps: { pluginContext: ctx },
      props: {
        align: 'top',
        icon: <AppstoreOutlined />,
        description: {
          type: 'i18n',
          'zh-CN': '组件库',
          'en-US': 'Components',
        },
      },
    })
    componentsPane?.disable?.()
    project.onSimulatorRendererReady(() => {
      componentsPane?.enable?.()
    })
  },
})
