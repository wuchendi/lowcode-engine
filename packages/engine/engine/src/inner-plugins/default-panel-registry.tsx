import type { Designer } from '@cdlab996/lowcode-designer'
import { SettingsPrimaryPane } from '@cdlab996/lowcode-editor-skeleton'
import DesignerPlugin from '@cdlab996/lowcode-plugin-designer'
import type { IPublicModelPluginContext } from '@cdlab996/lowcode-types'

// Register the default panels
export const defaultPanelRegistry = (designer: Designer) => {
  const fun = (ctx: IPublicModelPluginContext) => {
    return {
      init() {
        const { skeleton, config } = ctx
        skeleton.add({
          area: 'mainArea',
          name: 'designer',
          type: 'Widget',
          content: <DesignerPlugin designer={designer} />,
        })
        if (!config.get('disableDefaultSettingPanel')) {
          skeleton.add({
            area: 'rightArea',
            name: 'settingsPane',
            type: 'Panel',
            content: <SettingsPrimaryPane designer={designer} />,
            props: {
              ignoreRoot: true,
            },
            panelProps: {
              ...(config.get('defaultSettingPanelProps') || {}),
            },
          })
        }
      },
    }
  }

  fun.pluginName = '___default_panel___'

  return fun
}

export default defaultPanelRegistry
