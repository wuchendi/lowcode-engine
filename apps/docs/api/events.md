# 事件、命令和快捷键

用法见[扩展设计器](/extend/events)。

## 事件

插件之间的通知。事件要先声明类型：

<<< @/snippets/extend/events.ts#events{ts}

<!-- members: Events -->

| 成员   | 说明                                                 |
| ------ | ---------------------------------------------------- |
| `on`   | 监听，返回取消的函数                                 |
| `emit` | 发出。没有参数的事件只写名字。先发出、后监听的收不到 |

### 自带的事件

<!-- members: EngineEvents -->

| 成员                      | 说明                                         |
| ------------------------- | -------------------------------------------- |
| `codeEditor:addFunction`  | 发出它，打开源码面板并加一个函数             |
| `codeEditor:showFunction` | 发出它，打开源码面板并定位到一个函数         |
| `codeEditor:insertBlock`  | 发出它，告诉源码面板页面里加了一个区块的代码 |
| `outlinePane:dragend`     | 拖拽结束，不限于大纲树。`time` 是用了多少秒  |
| `outlinePane:select`      | 在大纲树里选中，`selected` 是组件名，下同    |
| `outlinePane:rename`      | 在大纲树里改名                               |
| `outlinePane:expand`      | 在大纲树里展开                               |
| `outlinePane:collapse`    | 在大纲树里收起                               |
| `outlinePane:show`        | 在大纲树里显示节点                           |
| `outlinePane:hide`        | 在大纲树里隐藏节点                           |

`codeEditor:` 开头的需要源码面板的插件。

## 命令

有名字的操作。注册时写短名，执行时写 `插件名:短名`。

<<< @/snippets/api/events.ts#command{ts}

<!-- members: Commands -->

| 成员                  | 说明                                                                 |
| --------------------- | -------------------------------------------------------------------- |
| `registerCommand`     | 注册，只能在插件里。重名时会报错                                     |
| `executeCommand`      | 执行，没有这个命令时会报错。参数原样传给命令，不会检查，也没有返回值 |
| `batchExecuteCommand` | 依次执行几个命令，画布最后渲染一次                                   |
| `listCommands`        | 所有命令的名字、说明和参数                                           |
| `onCommandError`      | 命令出错时调用。有了监听之后，`executeCommand` 不再抛出命令里的错误  |

自带的命令见[扩展设计器](/extend/events#命令)。

### 命令的定义

<!-- members: Command -->

| 成员          | 说明                           |
| ------------- | ------------------------------ |
| `name`        | 必填。短名                     |
| `handler`     | 必填。执行的函数，收到一个对象 |
| `description` | 说明                           |
| `parameters`  | 参数的说明，见下               |

<!-- members: CommandParameter -->

| 成员           | 说明                             |
| -------------- | -------------------------------- |
| `name`         | 参数名                           |
| `description`  | 说明                             |
| `defaultValue` | 默认值，只用来说明，不会自动填上 |

## 快捷键

<<< @/snippets/api/events.ts#hotkey{ts}

<!-- members: Hotkey -->

| 成员    | 说明                                                                                                                                             |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `bind`  | 绑定，可以传几个组合。函数返回 `false` 时，阻止浏览器的默认行为和事件的传播。第三个参数是 `'keydown'`、`'keyup'` 或 `'keypress'`，不写时自动选择 |
| `mount` | 在另一个窗口里也监听快捷键，比如自己创建的 iframe。画布已经有了                                                                                  |

组合键用 `+` 连接，不加空格，全部小写：

| 写法                                        | 键                            |
| ------------------------------------------- | ----------------------------- |
| `mod`                                       | macOS 上是 `⌘`，其他是 `Ctrl` |
| `ctrl`、`shift`                             |                               |
| `alt` 或 `option`                           |                               |
| `meta` 或 `command`                         | `⌘`                           |
| `enter`、`esc`、`space`、`tab`、`backspace` |                               |
| `del`                                       | `Delete`                      |
| `up`、`down`、`left`、`right`               | 方向键                        |
| `g i`                                       | 先按 `g` 再按 `i`，用空格隔开 |

焦点在输入框里时也会触发，需要的话在函数里判断 `event.target`。页面上有几个引擎时，只有最近点击过的那个响应。

## 日志

带着插件名输出到控制台。

<!-- members: Logger -->

| 成员    | 说明     |
| ------- | -------- |
| `debug` | 调试信息 |
| `log`   | 普通信息 |
| `info`  | 普通信息 |
| `warn`  | 警告     |
| `error` | 错误     |

默认只输出 `warn` 和 `error`。在网址里加 `?__logConf__=debug` 输出全部，加 `?__logConf__=debug:todo` 只看名字里有 `todo` 的插件。
