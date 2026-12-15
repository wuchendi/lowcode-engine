import type {
  IPublicModelPluginContext,
  IPublicTypeAssetsJson,
  IPublicTypeRootSchema,
} from '@cdlab996/lowcode-types'
import type { BlocksOptions } from './utils/presets'
import type { ProjectRuntime, ProjectStorage } from './utils/storage'

/** The APIs of the engine whose project is designed */
export type ProjectApis = Pick<
  IPublicModelPluginContext,
  'material' | 'plugins' | 'project'
>

export interface ProjectOptions {
  /** The renderer of the designer: storage keys and project files per runtime. */
  runtime: ProjectRuntime
  /** The designer's materials. */
  assets: IPublicTypeAssetsJson
  /** What a designer without a saved project shows. */
  sample: {
    /** Pages (and low-code components, `Component` roots). */
    roots: IPublicTypeRootSchema[]
    /** Project messages (`this.i18n(key)`). */
    i18n?: Record<string, Record<string, string>>
  }
  /** Preset blocks, next to the user's own. */
  blocks?: BlocksOptions
  /** Logo in the top bar. */
  logo?: { src: string; href?: string }
  /** Extra query of the preview (`preview.html?page=&locale=`). */
  previewQuery?: Record<string, string>
  /** Where the project is saved (localStorage by default). */
  storage?: ProjectStorage
}
