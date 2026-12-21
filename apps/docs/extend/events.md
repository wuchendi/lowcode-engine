# 事件、命令和快捷键

## 事件

插件之间用 `ctx.events` 通信。事件名写成 `插件:事件`，参数只有一个，类型用声明合并加上：

<<< @/snippets/extend/events.ts#events{ts}

需要返回值、或者一定要对方在场时，用[插件的返回值](/extend/plugins#选项和返回值)更合适。

源码面板提供了三个事件，可以从别处往页面代码里加函数：

<<< @/snippets/extend/events.ts#code-editor{ts}

| 事件                      | 作用                                             |
| ------------------------- | ------------------------------------------------ |
| `codeEditor:addFunction`  | 打开源码面板，加一个函数                         |
| `codeEditor:showFunction` | 打开源码面板，定位到一个函数                     |
| `codeEditor:insertBlock`  | 告诉源码面板，已经保存的页面里加了一个区块的代码 |

## 命令

命令是有名字的操作，按钮、快捷键和其他插件都可以调用：

```ts
command.registerCommand({ name: 'add', handler: ({ title }) => add(title) })
command.executeCommand('todo:add', { title: '写文档' })
```

注册时写短名，调用时前面加插件名。`batchExecuteCommand()` 一次执行多个，在撤销历史里只算一步。

引擎自带的命令：

| 命令                           | 参数                                  |
| ------------------------------ | ------------------------------------- |
| `history:undo`、`history:redo` |                                       |
| `node:add`                     | `parentNodeId`、`nodeSchema`、`index` |
| `node:move`                    | `nodeId`、`targetNodeId`、`index`     |
| `node:remove`                  | `nodeId`                              |
| `node:update`                  | `nodeId`、`nodeSchema`                |
| `node:updateProps`             | `nodeId`、`props`                     |
| `node:removeProps`             | `nodeId`、`propNames`                 |

命令执行出错时，默认抛给调用方。用 `command.onCommandError()` 加了监听之后，改为交给监听函数。

## 快捷键

```ts
hotkey.bind('mod+d', (event) => {
  event.preventDefault()
})
```

`mod` 在 macOS 上是 `⌘`，其他系统上是 `Ctrl`。焦点在画布里时也有效。焦点在输入框里时同样会触发，不需要的话在函数里判断 `event.target`。
