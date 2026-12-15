import { definePlugin } from '@cdlab996/lowcode-engine-core'
import addonCombine from './transducers/addon-combine'
import parseJSFunc from './transducers/parse-func'
import parseProps from './transducers/parse-props'

/** Completes the component metas: functions, then props, then the groups. */
export const metadataDefaults = definePlugin({
  name: 'metadataDefaults',
  setup({ material }) {
    material.registerMetadataTransducer(parseJSFunc, 1)
    material.registerMetadataTransducer(parseProps, 5)
    material.registerMetadataTransducer(addonCombine, 10)
  },
})
