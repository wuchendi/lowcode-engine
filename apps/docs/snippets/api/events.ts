import { definePlugin } from '@cdlab996/lowcode-engine'

// #region command
export const Rename = definePlugin({
  name: 'rename',
  setup({ command, project }) {
    command.registerCommand({
      name: 'selected',
      description: '给选中的节点改名',
      parameters: [{ name: 'title', description: '新的名字' }],
      handler: ({ title }: { title: string }) => {
        project.currentDocument?.selection.node?.setExtraPropValue(
          'title',
          title,
        )
      },
    })
    command.executeCommand('rename:selected', { title: '提交按钮' })
  },
})
// #endregion command

// #region hotkey
export const Save = definePlugin({
  name: 'save',
  setup({ hotkey, project }) {
    hotkey.bind('mod+s', () => {
      project.currentDocument?.history.savePoint()
      return false // 不打开浏览器的保存窗口
    })
  },
})
// #endregion hotkey
