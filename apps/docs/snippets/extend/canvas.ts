import { definePlugin } from '@cdlab996/lowcode-engine'

// #region canvas
export const MobileCanvas = definePlugin({
  name: 'mobileCanvas',
  setup({ canvas }) {
    canvas.setOptions({ device: 'mobile', locale: 'en-US' })
    canvas.onReady(() => {
      console.log('画布加载好了', canvas.document?.title)
    })
  },
})
// #endregion canvas

// #region nodes
export const NodeTools = definePlugin({
  name: 'nodeTools',
  setup({ project, command, hotkey }) {
    const disableSelected = () => {
      const nodes = project.currentDocument?.selection.getNodes() ?? []
      // 一次改很多节点时，画布只重新渲染一次
      project.transaction(() => {
        for (const node of nodes) node.setPropValue('disabled', true)
      })
    }

    command.registerCommand({
      name: 'disableSelected',
      description: '禁用选中的组件',
      handler: disableSelected,
    })
    hotkey.bind('mod+d', (event) => {
      event.preventDefault()
      command.executeCommand('nodeTools:disableSelected')
    })
  },
})
// #endregion nodes

// #region menu
export const NodeMenu = definePlugin({
  name: 'nodeMenu',
  setup({ material }) {
    material.addContextMenuOption({
      name: 'printSchema',
      title: '打印 schema',
      condition: (nodes) => nodes?.length === 1,
      action: (nodes) => console.log(nodes?.[0].schema),
    })
    material.removeBuiltinComponentAction('copy')
  },
})
// #endregion menu
