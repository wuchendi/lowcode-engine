import type {
  Canvas,
  Commands,
  Events,
  Hotkey,
  Logger,
  Material,
  Plugins,
  Project,
  Setters,
  Workbench,
} from '../api'
import type { EngineConfig } from './'

export interface PluginContext {
  /**
   * workbench API
   */
  get workbench(): Workbench

  /**
   * hotkey API
   */
  get hotkey(): Hotkey

  /**
   * setter API
   */
  get setters(): Setters

  /**
   * config API
   */
  get config(): EngineConfig

  /**
   * material API
   */
  get material(): Material

  /**
   * The events between the plugins of the engine
   */
  get events(): Events

  /**
   * project API
   */
  get project(): Project

  /**
   * plugins API
   */
  get plugins(): Plugins

  /**
   * logger API
   */
  get logger(): Logger

  /**
   * canvas API
   */
  get canvas(): Canvas

  get command(): Commands

  /**
   * Runs `release` when the plugin is removed or the engine disposed. What was
   * registered through the context is released without it.
   */
  onDispose(release: () => void): void
}
