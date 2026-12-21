# 总览

有两个入口，成员几乎一样：

- `createEngine()` 返回的 `engine`，用在页面里；
- 插件 `setup(ctx)` 的 `ctx`，用在插件里。

<<< @/snippets/api/overview.ts#entries{ts}

区别在于：

|              | `engine`           | `ctx`                    |
| ------------ | ------------------ | ------------------------ |
| 独有的成员   | `start`、`dispose` | `onDispose`              |
| 注册的内容   | 引擎销毁时释放     | 插件移除或引擎销毁时释放 |
| 注册命令     | 不可以             | 可以，命令名前加插件名   |
| 日志里的名字 | `common`           | `plugin:插件名`          |

## 模块

| 成员        | 用途                               | 文档                      |
| ----------- | ---------------------------------- | ------------------------- |
| `workbench` | 画布四周的面板和按钮               | [工作台](./workbench)     |
| `project`   | 项目：页面的打开、导入和导出       | [项目](./project)         |
| `canvas`    | 画布：选项、滚动、拖拽             | [画布](./canvas)          |
| `material`  | 物料：资产包、组件描述、操作和菜单 | [物料](./material)        |
| `setters`   | 设置器                             | [设置器](./setters)       |
| `plugins`   | 插件                               | [插件](./plugins)         |
| `events`    | 插件之间的事件                     | [事件](./events)          |
| `command`   | 命令                               | [命令](./events#命令)     |
| `hotkey`    | 快捷键                             | [快捷键](./events#快捷键) |
| `logger`    | 日志                               | [日志](./events#日志)     |
| `config`    | 引擎的配置，以及用户的偏好         | [配置](./config)          |

## 模型

从 `project` 开始，一层一层往下取：

```
project
└─ currentDocument        页面 DocumentModel
   ├─ selection           选区 NodeSelection
   ├─ history             撤销历史 UndoHistory
   └─ root                根节点 DocumentNode
      ├─ children         子节点 NodeChildren
      ├─ componentMeta    组件描述 ComponentMeta
      └─ props            属性 Props
         └─ getProp()     一个属性 Prop
```

[页面](./document)、[节点](./node)、[属性](./props)、[选区和历史](./selection)各有一页。

模型里的内容都可以在 [`observer`](/extend/plugins#读取模型) 组件里直接读取，变化时会重新渲染。

## 释放

名字以 `on` 开头的方法，以及 `add`、`register`、`bind` 这类注册方法，大多返回一个函数，调用它就取消。

通过 `ctx` 的模块注册的，插件移除时会自动取消。页面、节点、选区、历史和拖拽上的监听不会，要用 `ctx.onDispose()`：

<<< @/snippets/api/overview.ts#dispose{ts}
