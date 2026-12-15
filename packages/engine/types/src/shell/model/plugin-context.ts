import type {
  Events,
  IPublicApiCanvas,
  IPublicApiCommand,
  IPublicApiCommon,
  IPublicApiCommonUI,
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
   * The events between the plugins of the engine
   */
  get events(): Events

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
   * canvas API
   */
  get canvas(): IPublicApiCanvas

  /**
   * commonUI API
   */
  get commonUI(): IPublicApiCommonUI

  get command(): IPublicApiCommand

  /**
   * Runs `release` when the plugin is removed or the engine disposed. What was
   * registered through the context is released without it.
   */
  onDispose(release: () => void): void
}
