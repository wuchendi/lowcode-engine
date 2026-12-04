import type { IPublicModelPluginInstance, IPublicTypePlugin } from '../model'
import type { IPublicTypePreferenceValueType } from '../type'
import type { IPublicTypePluginRegisterOptions } from '../type/plugin-register-options'

export interface IPluginPreferenceMananger {
  // eslint-disable-next-line max-len
  getPreferenceValue: (
    key: string,
    defaultValue?: IPublicTypePreferenceValueType,
  ) => IPublicTypePreferenceValueType | undefined
}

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
   * use this to get preference config for this plugin when engine.init() called
   */
  getPluginPreference(
    pluginName: string,
  ): Record<string, IPublicTypePreferenceValueType> | null | undefined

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
