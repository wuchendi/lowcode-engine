import { definePlugin } from '@cdlab996/lowcode-engine'

// #region events
declare module '@cdlab996/lowcode-types' {
  interface EngineEvents {
    'todo:done': { id: string }
  }
}

export const TodoSource = definePlugin({
  name: 'todoSource',
  setup({ events }) {
    events.emit('todo:done', { id: '1' })
  },
})

export const TodoLog = definePlugin({
  name: 'todoLog',
  setup({ events }) {
    events.on('todo:done', ({ id }) => console.log(id))
  },
})
// #endregion events

// #region code-editor
export const AddHandler = definePlugin({
  name: 'addHandler',
  setup({ events }) {
    events.emit('codeEditor:addFunction', {
      functionName: 'onSubmit',
      template: 'onSubmit(values) { console.log(values) }',
    })
  },
})
// #endregion code-editor
