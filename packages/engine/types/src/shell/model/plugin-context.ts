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
} from '../api'
import type { IPublicModelEngineConfig } from './'

export interface IPublicModelPluginContext {
  /**
   * by using this, init options can be accessed from inside plugin
   */
  preference: IPluginPreferenceMananger

  /**
   * skeleton API
   */
  get skeleton(): IPublicApiSkeleton

  /**
   * hotkey API
   */
  get hotkey(): IPublicApiHotkey

  /**
   * setter API
   */
  get setters(): IPublicApiSetters

  /**
   * config API
   */
  get config(): IPublicModelEngineConfig

  /**
   * material API
   */
  get material(): IPublicApiMaterial

  /**
   * event API
   * this event works globally, can be used between plugins and engine.
   */
  get event(): IPublicApiEvent

  /**
   * project API
   */
  get project(): IPublicApiProject

  /**
   * common API
   */
  get common(): IPublicApiCommon

  /**
   * plugins API
   */
  get plugins(): IPublicApiPlugins

  /**
   * logger API
   */
  get logger(): IPublicApiLogger

  /**
   * this event works within current plugin, on an emit locally.
   */
  get pluginEvent(): IPublicApiEvent

  /**
   * canvas API
   */
  get canvas(): IPublicApiCanvas

  /**
   * commonUI API
   */
  get commonUI(): IPublicApiCommonUI

  get command(): IPublicApiCommand

  /**
   * Runs `release` when the plugin is destroyed. What it registers through
   * `event`, `hotkey`, `command` and `skeleton` is released without it.
   */
  onDispose(release: () => void): void
}
