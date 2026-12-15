import type { IPublicModelPluginContext } from '../model'

/** What `definePlugin` makes a plugin of. */
export interface PluginDefinition<Options = undefined, Exports = unknown> {
  /** Unique in an engine. Also the scope of the plugin's commands */
  name: string
  /** The names of the plugins to set up before this one */
  dependencies?: string[]
  /**
   * Runs once: when the engine starts, in the order of the dependencies, or at
   * once for a plugin added to a running engine. What is registered through
   * `ctx` goes with the plugin; `ctx.onDispose` is for the rest.
   *
   * @returns what other plugins get from `ctx.plugins.get(plugin)`
   */
  setup(
    ctx: IPublicModelPluginContext,
    options: Options,
  ): Exports | Promise<Exports>
}

/**
 * A plugin, made by `definePlugin`. One with required options cannot be given
 * to an engine as it is, only `plugin.with(options)`.
 */
export interface Plugin<Options = undefined, Exports = unknown> {
  readonly name: string
  readonly dependencies: readonly string[]
  readonly setup: (
    ctx: IPublicModelPluginContext,
    options: Options,
  ) => Exports | Promise<Exports>
  /** The options `setup` gets */
  readonly options?: unknown
  /** The plugin with its options */
  readonly with: (options: Options) => Plugin<undefined, Exports>
}
