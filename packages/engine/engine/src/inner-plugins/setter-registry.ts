import type { IPublicModelPluginContext } from '@cdlab996/lowcode-types'

// 注册默认的 setters
export const setterRegistry = (ctx: IPublicModelPluginContext) => {
  return {
    init() {
      const { config } = ctx
      if (config.get('disableDefaultSetters')) return
      // The setter bundle registers itself as a page global
      const builtinSetters = (window as any).AliLowCodeEngineExt?.setters
      if (builtinSetters) {
        ctx.setters.registerSetter(builtinSetters)
      }
    },
  }
}

setterRegistry.pluginName = '___setter_registry___'
