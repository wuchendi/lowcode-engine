import { createEngine, definePlugin } from '@cdlab996/lowcode-engine'
import ComponentsPane from '@cdlab996/lowcode-plugin-components-pane'
import { UndoRedoPlugin } from '@cdlab996/lowcode-plugin-essentials'
import { SettersPlugin } from '@cdlab996/lowcode-setters'
import { assets } from './assets'
import { page } from './page'

const LoadProject = definePlugin({
  name: 'loadProject',
  async setup({ material, project }) {
    await material.setAssets(assets)
    project.openDocument(page)
  },
})

const engine = createEngine({
  container: document.getElementById('app')!,
  config: {
    simulatorUrl: ['/runtime/simulator.css', '/runtime/simulator.js'],
    enableContextMenu: true,
  },
  plugins: [LoadProject, ComponentsPane, UndoRedoPlugin, SettersPlugin],
})

await engine.start()
