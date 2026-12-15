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

interface IOptions extends InjectOptions {
  injectServerHost?: string
}

const Inject = (ctx: IPublicModelPluginContext, options: IOptions = {}) => {
  const { injectServerHost, ...injectOptions } = options
  const { plugins, setters } = ctx
  if (!needInject) {
    return {
      init() {},
    }
  }

  if (options?.injectServerHost) {
    setInjectServerHost(options.injectServerHost)
  }

  let configMap: Record<string, IPublicTypePlugin | null> | null = null
  let injectedPlugins: InjectedResource[] = []

  async function injectedPlugin(name: string) {
    if (!configMap) {
      injectedPlugins = await getInjectedResource('plugin', injectOptions)
      configMap = Object.fromEntries(
        injectedPlugins.map(({ module }) => [module.pluginName, module]),
      )
    }
    return configMap?.[name]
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
    const injectedSameNamePlugin = await injectedPlugin(pluginName)
    if (injectedSameNamePlugin && configMap) {
      configMap[pluginName] = null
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
      const injected = configMap
      if (injected) {
        // TODO switch to the engine's onInit event
        setTimeout(async () => {
          for (const plugin of Object.values(injected)) {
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
