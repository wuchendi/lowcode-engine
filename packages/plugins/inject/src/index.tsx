import { plugins, setters } from '@cdlab996/lowcode-engine'
import type {
  IPublicModelPluginContext,
  IPublicTypePlugin,
  IPublicTypePluginRegisterOptions,
} from '@cdlab996/lowcode-types'
import { notification } from 'antd'
import * as React from 'react'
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

  // inject 已有的设计器插件
  // 覆盖后续的插件注册逻辑，所有只有本插件后面注册的插件才可以支持 inject 逻辑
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
    // 插件的初始化函数，在引擎初始化之后会立刻调用
    async init() {
      // inject 新的设计器插件
      const configMap = injectedPluginConfigMap
      if (configMap) {
        // TODO 改为引擎的 onInit 事件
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
        notification.success({
          title: '成功注入以下插件',
          description: (
            <div>
              {injectedPlugins.map((item) => (
                <p>
                  设计器插件：<b>{item.name}</b>
                </p>
              ))}
              {injectedSetters.map((item) => (
                <p>
                  setter：<b>{item.name}</b>
                </p>
              ))}
            </div>
          ),
        })
      }
    },
  }
}

Inject.pluginName = 'LowcodePluginInjectAlt'

export default Inject
Inject.meta = {
  dependencies: [],
  preferenceDeclaration: {
    title: '注入资源的主机地址',
    properties: [
      {
        key: 'injectServerHost',
        type: 'string',
        description: '注入资源的主机地址',
      },
    ],
  },
}

export { filterPackages, injectAssets, injectComponents }
