import { definePlugin } from '@cdlab996/lowcode-engine'
import { injectAssets } from '@cdlab996/lowcode-plugin-inject'
import type {
  IPublicTypeAssetsJson,
  IPublicTypeRootSchema,
} from '@cdlab996/lowcode-types'
import type { ProjectOptions } from '../options'
import type { ProjectStorage } from '../utils/storage'
import type { ProjectMaterials } from './materials'
import { restoreMaterials } from './materials'

/**
 * Loads the materials, then the saved project (or the sample): every page and
 * component is open, the first page is the current one.
 */
export function createInitPlugin(
  options: ProjectOptions,
  storage: ProjectStorage,
  materials: ProjectMaterials,
) {
  return definePlugin({
    name: 'ProjectInit',
    async setup(ctx) {
      const { material, project, canvas } = ctx
      const assets = (await injectAssets(
        options.assets,
      )) as IPublicTypeAssetsJson
      // Before the project materials merge into the assets
      await material.setAssets(assets)

      const saved = await storage.load()
      // The materials the project added, before its pages render
      await restoreMaterials(material, materials, saved?.materials)
      const projectSchema = saved?.schema
      // The other fields of the project, kept in its exported schema
      const {
        componentsTree: _tree,
        componentsMap: _map,
        i18n: _i18n,
        ...fields
      } = projectSchema ?? {}
      for (const [key, value] of Object.entries(fields)) {
        project.set(key as never, value as never)
      }
      // The project messages (`this.i18n(key)`); the sample has its own
      project.set(
        'i18n',
        (projectSchema ? projectSchema.i18n : options.sample.i18n) ?? {},
      )
      const roots = (
        projectSchema?.componentsTree.length
          ? projectSchema.componentsTree
          : options.sample.roots
      ) as IPublicTypeRootSchema[]

      let opened = false
      canvas.onReady(() => {
        // A canvas that reloads shows the open pages, as edited
        if (opened) return
        opened = true
        const docs = roots.map((root) => project.openDocument(root))
        const first =
          docs[roots.findIndex((root) => root.componentName !== 'Component')]
        if (first) project.openDocument(first.id)
      })
    },
  })
}
