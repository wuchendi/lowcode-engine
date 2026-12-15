import type { Plugin, PluginDefinition } from '@cdlab996/lowcode-types'

/** Makes a plugin; its options and exports are those of `setup`. */
export function definePlugin<Options = undefined, Exports = void>(
  definition: PluginDefinition<Options, Exports>,
): Plugin<Options, Exports> {
  const plugin: Plugin<Options, Exports> = {
    name: definition.name,
    dependencies: definition.dependencies ?? [],
    setup: (ctx, options) => definition.setup(ctx, options),
    with: (options) => ({ ...plugin, options }) as never,
  }
  return plugin
}
