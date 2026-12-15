import './tailwind.css'
import type { Engine } from '@cdlab996/lowcode-engine'
import { createEngine } from '@cdlab996/lowcode-engine'
import { setMonacoLoader } from '@cdlab996/lowcode-plugin-base-monaco-editor'
import { injectPlugins } from '@cdlab996/lowcode-plugin-inject'
import { setupDesignerEnvironment } from '@cdlab996/lowcode-vue3/designer'
import { plugins } from './plugins/registry'
import { isVue, runtimeFiles } from './runtime'
import './editor.css'

declare global {
  interface Window {
    lowcodeEngine?: Engine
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

// Vue: the mobile canvas unless `?client=pc`
const client = new URLSearchParams(window.location.search).get('client')
const device = !isVue || client === 'pc' ? 'default' : 'phone'

const engine = createEngine({
  container: document.getElementById('lce-container')!,
  config: {
    enableCondition: true,
    enableCanvasLock: true,
    supportVariableGlobally: true,
    // The engine's node menu (select, copy, paste, delete) on right click
    enableContextMenu: true,
    device,
    simulatorUrl: runtimeFiles.simulator,
  },
  // Debugging support: `?debug` puts injected plugins into the list
  plugins: await injectPlugins(plugins),
})
// For the console, and the E2E checks
window.lowcodeEngine = engine

if (isVue) setupDesignerEnvironment(engine.project, { vue: runtimeFiles.vue! })

void engine.start()
