# 插件

设计器的功能几乎都是插件加的，包括组件库、源码面板和出码。

下面分别介绍插件的各个部分。想看一个完整的例子，从[写一个插件](/tutorial/plugin)开始。

<<< @/snippets/extend/plugin.tsx#minimal{tsx}

`name` 在一个引擎里不能重复。`setup` 在 `engine.start()` 时执行一次，可以是异步的，后面的插件会等它。

把插件放进 `createEngine()` 的 `plugins`，数组的顺序就是执行的顺序，也决定了面板和按钮的先后。引擎启动之后，可以用 `engine.plugins.register(插件)` 再加，`engine.plugins.delete(名字)` 移除。

## 选项和返回值

`setup` 的第二个参数是选项，返回值给其他插件用：

<<< @/snippets/extend/plugin.tsx#options{tsx}

有必填选项的插件，要用 `.with()` 传入，类型会检查：

<<< @/snippets/extend/plugin.tsx#use{tsx}

## 依赖其他插件

`dependencies` 里的插件会先执行。用 `plugins.get(插件)` 取它的返回值，类型也会带过来：

<<< @/snippets/extend/plugin.tsx#dependency{tsx}

## 释放

通过 `ctx` 注册的内容，包括面板、命令、快捷键、设置器和事件监听，会在插件移除或引擎销毁时自动释放。定时器、全局监听这些引擎不知道的，用 `ctx.onDispose()`。

文档、节点、选区和历史上的监听属于对应的模型，不属于插件，也要自己释放：

```ts
const stop = project.currentDocument?.onChangeSelection(update)
if (stop) ctx.onDispose(stop)
```

`setup` 抛出错误时，这个插件和依赖它的插件会被移除，其他插件不受影响。

## 读取模型

组件要显示选中的节点、属性这类内容时，用 `observer` 包起来。它读到的内容变了就会重新渲染，不用写监听：

<<< @/snippets/extend/plugin.tsx#observer{tsx}

::: warning 遍历节点用 children
`document.nodesMap` 是一个普通的 Map，节点增减时不会触发重新渲染。要跟着页面更新，从 `document.root` 开始遍历 `children`。
:::

`observer` 要从 `@cdlab996/lowcode-engine` 导入。工作台里的组件用 `useEngine()` 取当前引擎。

## ctx 上有什么

| 成员                          | 用途                                 |
| ----------------------------- | ------------------------------------ |
| `workbench`                   | [面板和按钮](/extend/workbench)      |
| `canvas`                      | [画布](/extend/canvas)               |
| `project`                     | 页面、节点、schema                   |
| `material`                    | 物料、组件描述、节点的操作和右键菜单 |
| `setters`                     | [设置器](/extend/setters)            |
| `events`、`command`、`hotkey` | [事件、命令和快捷键](/extend/events) |
| `plugins`                     | 其他插件                             |
| `config`                      | 引擎配置                             |
| `logger`                      | 日志                                 |

每个方法见 [API](/api/)。

## 现成的插件

| 包                               | 功能                                                     |
| -------------------------------- | -------------------------------------------------------- |
| `lowcode-plugin-components-pane` | 组件库面板                                               |
| `lowcode-plugin-project`         | 页面、区块、物料、保存、预览，见[项目存储](/run/project) |
| `lowcode-plugin-code-editor`     | 源码面板                                                 |
| `lowcode-plugin-datasource-pane` | 数据源面板                                               |
| `lowcode-plugin-code-generator`  | 出码                                                     |
| `lowcode-plugin-schema`          | 查看和编辑 schema                                        |
| `lowcode-plugin-essentials`      | 撤销 / 重做、画布尺寸、ref、文档链接、帮助按钮           |
| `lowcode-plugin-zh-en`           | 切换设计器语言                                           |
| `lowcode-plugin-inject`          | 调试时注入本地的物料、插件和设置器                       |

包名前面都有 `@cdlab996/`。源码面板和 schema 面板用 Monaco 编辑器，需要先用 `setMonacoLoader` 告诉它从哪里加载，参考 [`apps/designer/src/editor.ts`](https://github.com/wuchendi/lowcode-engine/blob/main/apps/designer/src/editor.ts)。
