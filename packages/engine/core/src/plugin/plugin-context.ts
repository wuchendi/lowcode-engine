/* eslint-disable no-multi-assign */
import type {
  IPluginPreferenceMananger,
  IPublicApiCanvas,
  IPublicApiCommand,
  IPublicApiCommon,
  IPublicApiCommonUI,
  IPublicApiEvent,
  IPublicApiHotkey,
  IPublicApiLogger,
  IPublicApiMaterial,
  IPublicApiPlugins,
  IPublicApiProject,
  IPublicApiSetters,
  IPublicApiSkeleton,
  IPublicModelEngineConfig,
  IPublicModelPluginContext,
  IPublicTypePluginDeclaration,
  IPublicTypePreferenceValueType,
} from '@cdlab996/lowcode-types'
import type { EngineConfig } from '../config'
import { createModuleEventBus } from '../event-bus'
import type {
  ILowCodePluginContextApiAssembler,
  ILowCodePluginContextPrivate,
  IPluginContextOptions,
} from './plugin-types'
import { isValidPreferenceKey } from './plugin-utils'

export default class PluginContext
  implements IPublicModelPluginContext, ILowCodePluginContextPrivate
{
  hotkey: IPublicApiHotkey
  project: IPublicApiProject
  skeleton: IPublicApiSkeleton
  setters: IPublicApiSetters
  material: IPublicApiMaterial
  event: IPublicApiEvent
  config: IPublicModelEngineConfig
  common: IPublicApiCommon
  logger: IPublicApiLogger
  plugins: IPublicApiPlugins
  preference: IPluginPreferenceMananger
  pluginEvent: IPublicApiEvent
  canvas: IPublicApiCanvas
  commonUI: IPublicApiCommonUI
  command: IPublicApiCommand

  constructor(
    options: IPluginContextOptions,
    config: EngineConfig,
    contextApiAssembler: ILowCodePluginContextApiAssembler,
  ) {
    const { pluginName = 'anonymous', meta = {} } = options
    contextApiAssembler.assembleApis(this, pluginName, meta)
    this.pluginEvent = createModuleEventBus(pluginName, 200)
    const enhancePluginContextHook = config.get('enhancePluginContextHook')
    if (enhancePluginContextHook) {
      enhancePluginContextHook(this)
    }
  }

  setPreference(
    pluginName: string,
    preferenceDeclaration: IPublicTypePluginDeclaration | undefined,
  ): void {
    const getPreferenceValue = (
      key: string,
      defaultValue?: IPublicTypePreferenceValueType,
    ): IPublicTypePreferenceValueType | undefined => {
      if (!isValidPreferenceKey(key, preferenceDeclaration)) {
        return undefined
      }
      const pluginPreference =
        this.plugins.getPluginPreference(pluginName) || {}
      if (
        pluginPreference[key] === undefined ||
        pluginPreference[key] === null
      ) {
        return defaultValue
      }
      return pluginPreference[key]
    }

    this.preference = {
      getPreferenceValue,
    }
  }
}
