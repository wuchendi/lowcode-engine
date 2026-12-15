import type { IPublicModelPluginInstance, IPublicTypePlugin } from '../model'
import type { IPublicTypePluginRegisterOptions } from '../type/plugin-register-options'

export type PluginOptionsType = string | number | boolean | object

export interface IPublicApiPlugins {
  /**
   * Get what other plugins export through the plugin API
   */
  [key: string]: any

  register(
    pluginModel: IPublicTypePlugin,
    options?: Record<string, PluginOptionsType>,
    registerOptions?: IPublicTypePluginRegisterOptions,
  ): Promise<void>

  /**
   * get plugin instance by name
   */
  get(pluginName: string): IPublicModelPluginInstance | null

  /**
   * get all plugin instances
   */
  getAll(): IPublicModelPluginInstance[]

  /**
   * check if plugin with certain name exists
   */
  has(pluginName: string): boolean

  /**
   * delete plugin instance by name
   */
  delete(pluginName: string): void
}
