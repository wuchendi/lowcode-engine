import type { Plugin } from '../type'

export interface IPublicApiPlugins {
  /**
   * Adds a plugin: to set up when the engine starts, or at once when it has
   * started. Rejects when its name is taken, or when its setup fails.
   */
  register(plugin: Plugin): Promise<void>

  /**
   * What the setup of the plugin returned; `undefined` while it is not set up.
   */
  get<Exports>(plugin: Plugin<any, Exports>): Exports | undefined

  has(name: string): boolean

  /**
   * Removes a plugin with all it registered.
   *
   * @returns whether there was one
   */
  delete(name: string): boolean
}
