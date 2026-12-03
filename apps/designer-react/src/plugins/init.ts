import type {
  IPublicModelPluginContext,
  IPublicTypeAssetsJson,
  IPublicTypeRootSchema,
} from '@cdlab996/lowcode-types'
import assets from '../assets/assets.json'
import sample from '../assets/schema.json'
import { loadProject } from '../storage'

/** Loads the Fusion materials, then the saved page or the sample page. */
const editorInit = (ctx: IPublicModelPluginContext) => ({
  async init() {
    const { material, project } = ctx
    await material.setAssets(assets as unknown as IPublicTypeAssetsJson)
    const saved = loadProject()
    const root = (saved?.componentsTree[0] ?? sample) as IPublicTypeRootSchema
    project.onSimulatorRendererReady(() => {
      project.openDocument(root)
    })
  },
})

editorInit.pluginName = 'editorInit'

export default editorInit
