import type { Designer } from '@cdlab996/lowcode-designer'
import { definePlugin } from '@cdlab996/lowcode-engine-core'

/** The component metas of the designer, from the assets. */
export const componentMetas = (designer: Designer) =>
  definePlugin({
    name: 'componentMetas',
    setup({ material }) {
      material.onChangeAssets(() => {
        const { components = [] } = material.getAssets()!
        designer.buildComponentMetasMap(components as never)
      })
    },
  })
