import type { Designer } from '@cdlab996/lowcode-designer'
import { definePlugin } from '@cdlab996/lowcode-engine-core'
import DesignerPlugin from '@cdlab996/lowcode-plugin-designer'
import { SettingsPrimaryPane } from '@cdlab996/lowcode-workbench'

/** The canvas and the settings pane. */
export const defaultPanels = (designer: Designer) =>
  definePlugin({
    name: 'defaultPanels',
    setup({ skeleton, config }) {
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
  })
