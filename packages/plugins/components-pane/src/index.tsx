import { AppstoreOutlined } from '@ant-design/icons'
import type { IPublicModelPluginContext } from '@cdlab996/lowcode-types'
import ComponentsPane from './pane'

const ComponentPanelPlugin = (ctx: IPublicModelPluginContext) => {
  return {
    async init() {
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
  }
}
ComponentPanelPlugin.pluginName = 'ComponentPanelPlugin'
export default ComponentPanelPlugin
