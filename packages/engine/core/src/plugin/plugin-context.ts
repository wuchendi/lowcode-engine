/* eslint-disable no-multi-assign */
import { Disposables } from '@cdlab996/lowcode-shared'
import type {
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
} from '@cdlab996/lowcode-types'
import type { EngineConfig } from '../config'
import { createModuleEventBus } from '../event-bus'
import type {
  ILowCodePluginContextApiAssembler,
  ILowCodePluginContextPrivate,
  IPluginContextOptions,
} from './plugin-types'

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
  pluginEvent: IPublicApiEvent
  canvas: IPublicApiCanvas
  commonUI: IPublicApiCommonUI
  command: IPublicApiCommand

  readonly disposables = new Disposables()

  constructor(
    options: IPluginContextOptions,
    config: EngineConfig,
    contextApiAssembler: ILowCodePluginContextApiAssembler,
  ) {
    const { pluginName = 'anonymous', meta = {} } = options
    contextApiAssembler.assembleApis(this, pluginName, meta)
    const pluginEvent = createModuleEventBus(pluginName, 200)
    this.pluginEvent = pluginEvent
    this.onDispose(() => pluginEvent.removeAllListeners())
    const enhancePluginContextHook = config.get('enhancePluginContextHook')
    if (enhancePluginContextHook) {
      enhancePluginContextHook(this)
    }
  }

  onDispose(release: () => void): void {
    this.disposables.add(release)
  }

  dispose(): void {
    this.disposables.dispose()
  }
}
