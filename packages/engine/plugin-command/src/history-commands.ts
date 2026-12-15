import { definePlugin } from '@cdlab996/lowcode-engine-core'

/** `history:undo` and `history:redo`. */
export const historyCommands = definePlugin({
  name: 'history',
  setup(ctx) {
    const { command, project } = ctx
    command.registerCommand({
      name: 'undo',
      description: 'Undo the last operation.',
      handler: () => {
        const state = project.currentDocument?.history.getState() || 0
        const enable = !!(state & 1)
        if (!enable) {
          throw new Error('Can not undo.')
        }
        project.currentDocument?.history.back()
      },
    })

    command.registerCommand({
      name: 'redo',
      description: 'Redo the last operation.',
      handler: () => {
        const state = project.currentDocument?.history.getState() || 0
        const enable = !!(state & 2)
        if (!enable) {
          throw new Error('Can not redo.')
        }
        project.currentDocument?.history.forward()
      },
    })
  },
})
