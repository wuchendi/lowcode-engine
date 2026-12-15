import type { IPublicTypePlugin } from '@cdlab996/lowcode-types'
import type { ProjectApis, ProjectOptions } from './options'
import { createActionsPlugin, saveProject } from './plugins/actions'
import { createBlocksPlugin } from './plugins/blocks'
import CanvasLocalePlugin from './plugins/canvas-locale'
import { createInitPlugin } from './plugins/init'
import { createLogoPlugin } from './plugins/logo'
import LowCodeComponentsPlugin from './plugins/lowcode-components'
import MaterialsPlugin from './plugins/materials'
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
  init: IPublicTypePlugin
  logo?: IPublicTypePlugin
  pages: IPublicTypePlugin
  lowCodeComponents: IPublicTypePlugin
  blocks: IPublicTypePlugin
  materials: IPublicTypePlugin
  canvasLocale: IPublicTypePlugin
  actions: IPublicTypePlugin
}

export function createProjectPlugins(options: ProjectOptions): ProjectPlugins {
  const storage =
    options.storage ??
    createLocalProjectStorage(window.localStorage, options.runtime)
  return {
    storage,
    save: (engine) => saveProject(engine, storage),
    init: createInitPlugin(options, storage),
    logo: options.logo ? createLogoPlugin(options.logo) : undefined,
    pages: PagesPlugin,
    lowCodeComponents: LowCodeComponentsPlugin,
    blocks: createBlocksPlugin(options.runtime, options.blocks),
    materials: MaterialsPlugin,
    canvasLocale: CanvasLocalePlugin,
    actions: createActionsPlugin(options, storage),
  }
}
