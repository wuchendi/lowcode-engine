import type { IPublicTypePluginMeta } from '../type/plugin-meta'

export interface IPublicModelPluginInstance {
  /**
   * current plugin instance is disabled or not
   */
  disabled: boolean

  /**
   * plugin name
   */
  get pluginName(): string

  /**
   * depenency info
   */
  get dep(): string[]

  /**
   * meta info of this plugin
   */
  get meta(): IPublicTypePluginMeta
}
