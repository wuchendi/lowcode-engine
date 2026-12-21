# 从官方 1.x 迁移

这里说的是阿里 LowCode Engine 1.x。大致是：页面 schema 基本能直接用，接入代码和插件要改，用 Fusion 搭的页面要换掉整个组件层。

## 先确认许可证

官方是 MIT，这里是 **AGPL-3.0**。修改之后通过网络提供服务，要按 AGPL 公开修改后的源码。

## 包名

| 1.x                             | 现在                      |
| ------------------------------- | ------------------------- |
| `@alilc/lowcode-*`              | `@cdlab996/lowcode-*`     |
| `window.AliLowCodeEngine`       | `window.LowCodeEngine`    |
| `window.AliLowCodeEngineExt`    | `window.LowCodeEngineExt` |
| `@alilc/lowcode-react-renderer` | `@cdlab996/lowcode-react` |

## schema

格式没有变，有这些不同：

- `__events` 不再读取，事件只看节点上的 `onXxx` 属性。官方的设置器绑定事件时会同时写这个属性，所以已经绑好的事件不会丢。
- 设置器的默认值只显示，不写入。重新保存一个页面后，以前“点过就被写进去”的值会消失。
- 清空文本或数字，会删掉这个属性，而不是写成 `''` 或 `0`。
- React 页面不再有 `shouldComponentUpdate`、`getDerivedStateFromProps`、`getSnapshotBeforeUpdate` 和 `render`。
- 表达式统一通过 `this` 访问页面：`state.count` 要写成 `this.state.count`。

## 组件

`@alifd/next` 用了 React 19 删掉的 `findDOMNode`，在新的画布里不能运行。用它搭的页面，组件名和属性都要换成 antd 6 的，没有自动转换。

自己写的 React 组件，只要能在 React 19 下运行就不用改。组件描述的格式不变。

## 创建引擎

```ts
// 1.x
import { init, plugins } from '@alilc/lowcode-engine'

await plugins.register(MyPlugin, options)
await init(container, { enableCondition: true })

// 现在
import { createEngine } from '@cdlab996/lowcode-engine'

const engine = createEngine({
  container,
  config: { simulatorUrl, enableCondition: true },
  plugins: [MyPlugin.with(options)],
})
await engine.start()
```

没有全局的 `project`、`material` 这些对象了。页面里用 `engine.project`，插件里用 `ctx.project`。

## 插件

```ts
// 1.x
const Todo = (ctx) => ({
  init() {
    ctx.skeleton.add({
      area: 'leftArea',
      type: 'PanelDock',
      name: 'todo',
      content: TodoPane,
      props: { icon, description: '待办' },
    })
  },
})
Todo.pluginName = 'Todo'

// 现在
const Todo = definePlugin({
  name: 'Todo',
  setup(ctx) {
    ctx.workbench.add({
      type: 'panel',
      area: 'left',
      name: 'todo',
      content: TodoPane,
      icon,
      title: '待办',
    })
  },
})
```

| 1.x                               | 现在                                                                       |
| --------------------------------- | -------------------------------------------------------------------------- |
| `init` / `destroy` / `exports`    | `setup`、`ctx.onDispose()`、`setup` 的返回值                               |
| `ctx.skeleton`                    | `ctx.workbench`，见[工作台](/extend/workbench)                             |
| `ctx.event`                       | `ctx.events`，事件名和参数有类型，见[事件](/extend/events)                 |
| `project.simulatorHost`           | `ctx.canvas`，见[画布](/extend/canvas)                                     |
| `setters.registerSetter(name, …)` | `setters.register(defineSetter({ name, … }))`，见[设置器](/extend/setters) |
| `common`、`commonUI`              | 引擎的导出，普通组件从 `antd` 导入                                         |
| `workspace`                       | 没有                                                                       |
| `IPublicModelNode` 这类类型名     | 去掉前缀，见[从 3.x 迁移](/migration/from-3x#类型名)                       |

引擎不自带设置器，要加上 `@cdlab996/lowcode-setters` 的 `SettersPlugin`。

用 Fusion 写的面板，要用 antd 重写。

更细的对应关系在[从 3.x 迁移](/migration/from-3x)里：3.x 的插件接口和 1.x 大体相同。
