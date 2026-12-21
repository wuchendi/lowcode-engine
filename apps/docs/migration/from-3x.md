# 从 3.x 迁移

4.0 没有兼容层。启动设计器的页面、插件、设置器、预览页都要改；组件描述不用改，schema 只有 Vue 页面的代码要改。

这一页是要点。逐项的对应表在仓库的 [migration-4.md](https://github.com/wuchendi/lowcode-engine/blob/main/docs/migration-4.md)（英文），包括每个删掉的成员。

## 包名

| 3.x                       | 4.x                   |
| ------------------------- | --------------------- |
| `lowcode-editor-core`     | `lowcode-engine-core` |
| `lowcode-editor-skeleton` | `lowcode-workbench`   |
| `lowcode-react-renderer`  | `lowcode-react`       |

画布脚本 `react-simulator-renderer.js` 改名为 `react-simulator.js`，css 同样。

## 创建引擎

```ts
// 3.x
await plugins.register(Todo, { max: 10 })
await init(container, { simulatorUrl })

// 4.x
const engine = createEngine({
  container,
  config: { simulatorUrl },
  plugins: [Todo.with({ max: 10 })],
})
await engine.start()
```

`simulatorUrl` 没有默认值了。物料要在插件里或 `start()` 之后加载。

## 插件

| 3.x                                                   | 4.x                                           |
| ----------------------------------------------------- | --------------------------------------------- |
| 函数加 `pluginName` 和 `meta`                         | `definePlugin({ name, dependencies, setup })` |
| `init`、`destroy`、`exports`                          | `setup`、`ctx.onDispose()`、返回值            |
| `plugins.Todo.add()`                                  | `plugins.get(Todo)?.add()`                    |
| `ctx.skeleton.add({ area, type, props, panelProps })` | `ctx.workbench.add({ … })`，选项只有一层      |
| `skeleton.showPanel(name)`                            | `workbench.get(name)?.show()`                 |
| `ctx.event.emit('todo.done', id)`                     | `ctx.events.emit('todo:done', { id })`        |
| `project.onSimulatorRendererReady`                    | `canvas.onReady`                              |
| `project.simulatorHost.set('device', …)`              | `canvas.setOptions({ device })`               |
| `common.utils.executeTransaction`                     | `project.transaction`                         |

面板里显示模型内容的组件，用 `observer` 包起来，不用再写监听和自己的状态，见[读取模型](/extend/plugins#读取模型)。

## 设置器

| 3.x                            | 4.x                                           |
| ------------------------------ | --------------------------------------------- |
| `registerSetter(name, setter)` | `register(defineSetter({ name, component }))` |
| `valueType`                    | `valueTypes`                                  |
| `condition(field)`             | `accepts(value)`                              |
| `removeProp()`                 | `onChange(undefined)`                         |
| `onInitial()`                  | `onChange(getInitialValue())`                 |
| `multiValue`                   | `mixed`                                       |
| `LowCodeEngineExt.plugin`      | `LowCodeEngineExt.SettersPlugin`              |

## 预览页

```ts
// 3.x
createElement(ReactRenderer, { schema, components, locale: 'zh-CN', appHelper })

// 4.x
createElement(Renderer, {
  schema,
  components,
  app: { locale: () => 'zh-CN', messages, utils, constants },
})
```

或者用 [`createApp`](/run/render)，它会处理物料和低代码组件。

## Vue 页面的代码

三种画布的 `this` 现在一样，Vue 页面要改：

| 3.x                                                | 4.x                                                                           |
| -------------------------------------------------- | ----------------------------------------------------------------------------- |
| `this.count`                                       | `this.state.count`                                                            |
| `mounted`、`beforeUnmount`                         | `onMounted`、`onBeforeUnmount`，只支持[五个生命周期](/page-code/vue#生命周期) |
| `initComputed`、`initWatch`                        | `computed`、`watch`                                                           |
| `initProps`                                        | `props: [...]`                                                                |
| `initEmits`、`initInject`、`initProvide`、路由守卫 | 没有                                                                          |
| Options API                                        | 改写成 `setup()`，否则源码面板不保存                                          |

页面根元素的类名 `lc-page` 改成了 `lce-page`。

## 类型名

`IPublicApi`、`IPublicModel`、`IPublicType`、`IPublicEnum` 这些前缀去掉了，例如 `IPublicModelPluginContext` 是 `PluginContext`。有几个换了名字：

| 3.x                     | 4.x             |
| ----------------------- | --------------- |
| `IPublicModelNode`      | `DocumentNode`  |
| `IPublicModelSelection` | `NodeSelection` |
| `IPublicModelHistory`   | `UndoHistory`   |
| `IPublicTypeDisposable` | `Dispose`       |

有脚本可以批量替换，先运行它，再改其余的部分：

```bash
curl -O https://raw.githubusercontent.com/wuchendi/lowcode-engine/main/scripts/rename-types-4.0.mjs
node rename-types-4.0.mjs src
```

## 从 4.0 到 4.1

通过 `@cdlab996/lowcode-engine` 和插件的 `ctx` 使用引擎的，不用改。直接导入底层包的，看 [migration-4.md 的最后一节](https://github.com/wuchendi/lowcode-engine/blob/main/docs/migration-4.md#from-40-to-41)。
