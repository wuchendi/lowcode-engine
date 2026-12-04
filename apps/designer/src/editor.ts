import './tailwind.css'
import { init, project } from '@cdlab996/lowcode-engine'
import { setupDesignerEnvironment } from '@cdlab996/lowcode-vue3/designer'
import registerPlugins from './plugins/registry'
import { isVue, runtimeFiles } from './runtime'
import './editor.css'

void (async () => {
  const preference = new Map()
  preference.set('DataSourcePane', {
    importPlugins: [],
    dataSourceTypes: [
      { type: 'fetch' },
      isVue
        ? {
            type: 'jsonp',
            // The JSONP options of the Vue renderer and the generated code
            schema: {
              type: 'object',
              properties: {
                options: {
                  type: 'object',
                  properties: {
                    jsonpCallback: {
                      title: '回调参数名',
                      type: 'string',
                    },
                    jsonpCallbackFunction: {
                      title: '回调函数名',
                      type: 'string',
                    },
                  },
                },
              },
            },
          }
        : { type: 'jsonp' },
    ],
  })

  await registerPlugins()

  // Vue: the mobile canvas unless `?client=pc`
  const client = new URLSearchParams(window.location.search).get('client')
  const device = !isVue || client === 'pc' ? 'default' : 'mobile'

  if (isVue) setupDesignerEnvironment(project, { vue: runtimeFiles.vue! })

  await init(
    document.getElementById('lce-container')!,
    {
      enableCondition: true,
      enableCanvasLock: true,
      supportVariableGlobally: true,
      // The engine's node menu (select, copy, paste, delete) on right click
      enableContextMenu: true,
      device,
      simulatorUrl: runtimeFiles.simulator,
    },
    preference,
  )
})()
