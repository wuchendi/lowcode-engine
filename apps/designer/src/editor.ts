import './tailwind.css'
import { init, project } from '@cdlab996/lowcode-engine'
import { setMonacoLoader } from '@cdlab996/lowcode-plugin-base-monaco-editor'
import { setupDesignerEnvironment } from '@cdlab996/lowcode-vue3/designer'
import { intl } from './locale'
import registerPlugins from './plugins/registry'
import { isVue, runtimeFiles } from './runtime'
import './editor.css'

declare global {
  interface Window {
    monaco?: typeof import('./monaco')
  }
}

// Every code editor of the page (the plugins and the setters) loads this one,
// also the page's `window.monaco` (the E2E checks read the editor models)
setMonacoLoader(async () => {
  const monaco = await import('./monaco')
  window.monaco = monaco
  return monaco
})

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
                      title: intl('JsonpCallbackParam'),
                      type: 'string',
                    },
                    jsonpCallbackFunction: {
                      title: intl('JsonpCallbackFunction'),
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
  const device = !isVue || client === 'pc' ? 'default' : 'phone'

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
