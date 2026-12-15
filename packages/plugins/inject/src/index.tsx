import { definePlugin } from '@cdlab996/lowcode-engine'
import type { Plugin } from '@cdlab996/lowcode-types'
import { notifyInjected } from './notify'
import type { InjectOptions } from './utils'
import {
  filterPackages,
  getInjectedResource,
  injectAssets,
  injectComponents,
  needInject,
  setInjectServerHost,
} from './utils'

export interface InjectPluginsOptions extends InjectOptions {
  /** Host of the server that serves the injected resources */
  injectServerHost?: string
}

/**
 * The plugins with the injected ones: one of the same name is replaced, and
 * its options go to the injected one; others follow. A last plugin registers
 * the injected setters. Without injection, `plugins` as they are.
 */
export async function injectPlugins(
  plugins: Plugin[],
  { injectServerHost, ...options }: InjectPluginsOptions = {},
): Promise<Plugin[]> {
  if (!needInject) return plugins
  if (injectServerHost) setInjectServerHost(injectServerHost)

  const resources = await getInjectedResource('plugin', options)
  const injected = new Map<string, Plugin>(
    resources.map(({ module }) => [module.name, module]),
  )
  const result = plugins.map((plugin) => {
    const other = injected.get(plugin.name)
    injected.delete(plugin.name)
    return other ? { ...other, options: plugin.options } : plugin
  })
  const setters = await getInjectedResource('vs', options)

  return [
    ...result,
    ...injected.values(),
    definePlugin({
      name: 'injectedSetters',
      setup(ctx) {
        for (const { module } of setters) {
          ctx.setters.registerSetter(module.displayName, module)
        }
        if (resources.length > 0 || setters.length > 0) {
          notifyInjected('injectedPlugins', [
            ...resources.map((item): ['designerPlugin', string] => [
              'designerPlugin',
              item.name,
            ]),
            ...setters.map((item): ['setter', string] => ['setter', item.name]),
          ])
        }
      },
    }),
  ]
}

export { filterPackages, injectAssets, injectComponents }
