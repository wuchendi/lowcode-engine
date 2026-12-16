import type {
  Events,
  IPublicApiCanvas,
  IPublicApiCommand,
  IPublicApiHotkey,
  IPublicApiLogger,
  IPublicApiMaterial,
  IPublicApiPlugins,
  IPublicApiProject,
  IPublicApiSetters,
  Workbench,
} from '../api'
import type { IPublicModelEngineConfig } from './'

export interface IPublicModelPluginContext {
  /**
   * workbench API
   */
  get workbench(): Workbench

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

  get command(): IPublicApiCommand

  /**
   * Runs `release` when the plugin is removed or the engine disposed. What was
   * registered through the context is released without it.
   */
  onDispose(release: () => void): void
}
