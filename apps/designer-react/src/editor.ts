import './tailwind.css'
import './editor.css'
import { init } from '@cdlab996/lowcode-engine'
import registerPlugins from './plugins/registry'

void (async () => {
  const preference = new Map()
  // The request handlers of the React renderer
  preference.set('DataSourcePane', {
    importPlugins: [],
    dataSourceTypes: [{ type: 'fetch' }, { type: 'jsonp' }],
  })

  await registerPlugins()
  await init(
    document.getElementById('lce-container')!,
    {
      enableCondition: true,
      enableCanvasLock: true,
      supportVariableGlobally: true,
      // The engine's node menu (select, copy, paste, delete) on right click
      enableContextMenu: true,
      simulatorUrl: [
        '/runtime/react/simulator.css',
        '/runtime/react/simulator.js',
      ],
    },
    preference,
  )
})()
