import AliLowCodeEngineExt from '@cdlab996/lowcode-engine-ext-vue'
import type { IPublicModelPluginContext } from '@cdlab996/lowcode-types'

/** The setters and the event / variable binding panels. */
const setterRegistry = (ctx: IPublicModelPluginContext) => {
  const { setterMap, pluginMap } = AliLowCodeEngineExt
  return {
    init() {
      const { setters, skeleton } = ctx
      // React's ComponentClass<any> does not accept classes with a typed
      // getDerivedStateFromProps, hence `never`
      setters.registerSetter(setterMap as never)
      skeleton.add({
        area: 'centerArea',
        type: 'Widget',
        content: pluginMap.EventBindDialog,
        name: 'eventBindDialog',
        props: {},
      })
      skeleton.add({
        area: 'centerArea',
        type: 'Widget',
        content: pluginMap.VariableBindDialog,
        name: 'variableBindDialog',
        props: {},
      })
    },
  }
}

setterRegistry.pluginName = 'setterRegistry'

export default setterRegistry
