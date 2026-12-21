import { createEngine, definePlugin } from '@cdlab996/lowcode-engine'

const container = document.getElementById('app')!

// #region entries
const Titles = definePlugin({
  name: 'titles',
  setup(ctx) {
    // 插件里用 ctx
    ctx.project.onChangeDocument((doc) => console.log(doc.id))
  },
})

const engine = createEngine({ container, plugins: [Titles] })
await engine.start()
// 页面里用 engine
engine.project.currentDocument?.selection.clear()
// #endregion entries

// #region dispose
export const Watcher = definePlugin({
  name: 'watcher',
  setup(ctx) {
    let stop: (() => void) | undefined
    // 通过 ctx 的模块注册，自动取消
    ctx.project.onChangeDocument((doc) => {
      stop?.()
      // 页面上的监听，自己取消
      stop = doc.onAddNode((node) => console.log(node.componentName))
    })
    ctx.onDispose(() => stop?.())
  },
})
// #endregion dispose
