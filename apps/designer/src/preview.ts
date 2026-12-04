import { loadScript } from './preview/load-script'
import { isVue, runtimeFiles } from './runtime'

// Each runtime's preview is its own chunk; the React one reads the globals
void (async () => {
  if (isVue) {
    await import('./preview/vue')
    return
  }
  for (const name of ['react', 'react-dom', 'prop-types', 'lodash']) {
    await loadScript(`/runtime/vendor/${name}.js`)
  }
  await loadScript(runtimeFiles.renderer)
  await import('./preview/react')
})()
