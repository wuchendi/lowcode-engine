import type { Designer } from '@cdlab996/lowcode-designer'
import { definePlugin } from '@cdlab996/lowcode-engine-core'
import DesignerPlugin from '@cdlab996/lowcode-plugin-designer'
import { SettingsPrimaryPane } from '@cdlab996/lowcode-workbench'

/** The canvas and the settings pane. */
export const defaultPanels = (designer: Designer) =>
  definePlugin({
    name: 'defaultPanels',
    setup({ workbench, config }) {
      workbench.add({
        type: 'widget',
        name: 'designer',
        area: 'main',
        content: <DesignerPlugin designer={designer} />,
      })
      if (!config.get('disableDefaultSettingPanel')) {
        workbench.add({
          type: 'panel',
          name: 'settingsPane',
          area: 'right',
          content: <SettingsPrimaryPane designer={designer} />,
        })
      }
    },
  })
