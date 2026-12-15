import type { IPublicModelPluginContext } from '@cdlab996/lowcode-types'
import addonCombine from './transducers/addon-combine'
import parseJSFunc from './transducers/parse-func'
import parseProps from './transducers/parse-props'

export const registerDefaults = (ctx: IPublicModelPluginContext) => {
  const { material } = ctx
  return {
    init() {
      // parseFunc
      material.registerMetadataTransducer(parseJSFunc, 1)

      // parseProps
      material.registerMetadataTransducer(parseProps, 5)

      // addon/platform custom
      material.registerMetadataTransducer(addonCombine, 10)
    },
  }
}

registerDefaults.pluginName = '___register_defaults___'
