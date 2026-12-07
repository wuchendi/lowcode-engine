import { plugins, setters } from '@cdlab996/lowcode-engine'
import type {
  IPublicModelPluginContext,
  IPublicTypePlugin,
  IPublicTypePluginRegisterOptions,
} from '@cdlab996/lowcode-types'
import { notifyInjected } from './notify'
import type { InjectedResource, InjectOptions } from './utils'
import {
  filterPackages,
  getInjectedResource,
  injectAssets,
  injectComponents,
  needInject,
  setInjectServerHost,
} from './utils'

let injectedPluginConfigMap: Record<string, IPublicTypePlugin | null> | null =
  null
let injectedPlugins: InjectedResource[] = []

export async function getInjectedPlugin(
  name: string | undefined,
  injectOptions?: InjectOptions,
) {
  if (!injectedPluginConfigMap) {
    const configMap: Record<string, IPublicTypePlugin | null> = {}
    injectedPlugins = await getInjectedResource('plugin', injectOptions)
    injectedPlugins.forEach((item) => {
      const plugin: IPublicTypePlugin = item.module
      configMap[plugin.pluginName] = plugin
    })
    injectedPluginConfigMap = configMap
  }
  if (name === undefined) return undefined
  return injectedPluginConfigMap[name]
}

interface IOptions extends InjectOptions {
  injectServerHost?: string
}

const Inject = (ctx: IPublicModelPluginContext, options: IOptions = {}) => {
  const { injectServerHost, ...injectOptions } = options
  if (!needInject) {
    return {
      init() {},
    }
  }

  if (options?.injectServerHost) {
    setInjectServerHost(options.injectServerHost)
  }

  // Inject the already registered designer plugins
  // Override the subsequent registration logic, so only plugins registered after this one support injection
  const originalRegister = plugins.register
  plugins.register = async function (
    plugin: IPublicTypePlugin,
    pluginOptions?: any,
    registerOptions?: IPublicTypePluginRegisterOptions,
  ) {
    const { pluginName } = plugin
    const injectedSameNamePlugin = await getInjectedPlugin(
      pluginName,
      injectOptions,
    )
    if (injectedSameNamePlugin && injectedPluginConfigMap) {
      injectedPluginConfigMap[pluginName] = null
      return originalRegister.call(
        this,
        injectedSameNamePlugin,
        pluginOptions,
        registerOptions,
      )
    }
    return originalRegister.call(this, plugin, pluginOptions, registerOptions)
  }

  return {
    // Plugin init function, called right after the engine initializes
    async init() {
      // Inject new designer plugins
      const configMap = injectedPluginConfigMap
      if (configMap) {
        // TODO switch to the engine's onInit event
        setTimeout(async () => {
          for (const plugin of Object.values(configMap)) {
            if (plugin) {
              await plugins.register(plugin, undefined, { autoInit: true })
            }
          }
        })
      }
      const injectedSetters = await getInjectedResource('vs', injectOptions)
      injectedSetters.forEach((item) => {
        setters.registerSetter(item.module.displayName, item.module)
      })
      if (injectedPlugins.length > 0 || injectedSetters.length > 0) {
        notifyInjected('injectedPlugins', [
          ...injectedPlugins.map((item): ['designerPlugin', string] => [
            'designerPlugin',
            item.name,
          ]),
          ...injectedSetters.map((item): ['setter', string] => [
            'setter',
            item.name,
          ]),
        ])
      }
    },
  }
}

Inject.pluginName = 'LowcodePluginInjectAlt'

export default Inject
Inject.meta = {
  dependencies: [],
  preferenceDeclaration: {
    title: 'Inject server host',
    properties: [
      {
        key: 'injectServerHost',
        type: 'string',
        description: 'Host of the server that serves the injected resources',
      },
    ],
  },
}

export { filterPackages, injectAssets, injectComponents }
