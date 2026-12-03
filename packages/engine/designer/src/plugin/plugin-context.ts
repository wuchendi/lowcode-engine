/* eslint-disable no-multi-assign */
import {
  createModuleEventBus,
  engineConfig,
} from '@cdlab996/lowcode-editor-core'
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
  IPublicApiWorkspace,
  IPublicEnumPluginRegisterLevel,
  IPublicModelEngineConfig,
  IPublicModelPluginContext,
  IPublicModelWindow,
  IPublicTypePluginDeclaration,
  IPublicTypePreferenceValueType,
} from '@cdlab996/lowcode-types'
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
  workspace: IPublicApiWorkspace
  registerLevel: IPublicEnumPluginRegisterLevel
  editorWindow: IPublicModelWindow
  commonUI: IPublicApiCommonUI
  isPluginRegisteredInWorkspace: false
  command: IPublicApiCommand

  constructor(
    options: IPluginContextOptions,
    contextApiAssembler: ILowCodePluginContextApiAssembler,
  ) {
    const { pluginName = 'anonymous', meta = {} } = options
    contextApiAssembler.assembleApis(this, pluginName, meta)
    this.pluginEvent = createModuleEventBus(pluginName, 200)
    const enhancePluginContextHook = engineConfig.get(
      'enhancePluginContextHook',
    )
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
