import type { Plugin } from '@cdlab996/lowcode-types'
import type { ProjectApis, ProjectOptions } from './options'
import { createActionsPlugin, saveProject } from './plugins/actions'
import { createBlocksPlugin } from './plugins/blocks'
import CanvasLocalePlugin from './plugins/canvas-locale'
import { createInitPlugin } from './plugins/init'
import { createLogoPlugin } from './plugins/logo'
import LowCodeComponentsPlugin from './plugins/lowcode-components'
import type { ProjectMaterials } from './plugins/materials'
import { createMaterialsPlugin } from './plugins/materials'
import PagesPlugin from './plugins/pages'
import type { ProjectStorage } from './utils/storage'
import { createLocalProjectStorage } from './utils/storage'
import './index.css'

export type { ProjectApis, ProjectOptions } from './options'
export * from './runtime'
export type { BlockCode, BlocksOptions, PresetBlock } from './utils/presets'

/**
 * The project plugins of a designer, to register in this order (the top bar
 * and the left area follow it): `init` first, `logo`, `pages`,
 * `lowCodeComponents`, `blocks`, `materials`, `canvasLocale`, `actions`.
 */
export interface ProjectPlugins {
  storage: ProjectStorage
  /** Saves the project being designed. */
  save(engine: ProjectApis): Promise<void>
  init: Plugin
  logo?: Plugin
  pages: Plugin
  lowCodeComponents: Plugin
  blocks: Plugin
  materials: Plugin
  canvasLocale: Plugin
  actions: Plugin
}

export function createProjectPlugins(options: ProjectOptions): ProjectPlugins {
  const storage =
    options.storage ??
    createLocalProjectStorage(window.localStorage, options.runtime)
  const materials: ProjectMaterials = { urls: [] }
  return {
    storage,
    save: (engine) => saveProject(engine, storage, materials),
    init: createInitPlugin(options, storage, materials),
    logo: options.logo ? createLogoPlugin(options.logo) : undefined,
    pages: PagesPlugin,
    lowCodeComponents: LowCodeComponentsPlugin,
    blocks: createBlocksPlugin(options.runtime, options.blocks),
    materials: createMaterialsPlugin(materials),
    canvasLocale: CanvasLocalePlugin,
    actions: createActionsPlugin(options, storage, materials),
  }
}
