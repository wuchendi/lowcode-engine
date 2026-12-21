import { createEngine, definePlugin } from '@cdlab996/lowcode-engine'

const container = document.getElementById('app')!

// #region options
const engine = createEngine({
  container,
  config: {
    simulatorUrl: ['/simulator/react.js', '/simulator/react.css'],
    enableContextMenu: true,
    supportVariableGlobally: true,
  },
})
// #endregion options

// #region config
export const Permission = definePlugin({
  name: 'permission',
  setup({ config, workbench }) {
    // 现在和以后每次写入都会调用
    config.onGot('readonly', (readonly: boolean) => {
      const panel = workbench.get('settingsPane')
      if (readonly) panel?.hide()
      else panel?.show()
    })
  },
})

engine.config.set('readonly', true)

const preference = engine.config.getPreference()
preference.set('fontSize', 14, 'editor')
preference.get('fontSize', 'editor') // 14
// #endregion config
