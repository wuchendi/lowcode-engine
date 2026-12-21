# 引擎

`@cdlab996/lowcode-engine` 的导出。

## 创建和销毁

<<< @/snippets/api/engine.tsx#create{tsx}

`createEngine()` 只创建引擎，不改动页面。调用 `start()` 之后才执行插件、渲染工作台。

### createEngine 的选项

<!-- members: createEngine -->

| 成员        | 说明                                                                   |
| ----------- | ---------------------------------------------------------------------- |
| `container` | 必填。工作台渲染在这个元素里，它要有高度                               |
| `id`        | 页面上有多个引擎时，用来区分各自保存在浏览器里的偏好，如面板的固定状态 |
| `config`    | 引擎的[选项](./config#引擎的选项)                                      |
| `plugins`   | 插件，按数组的顺序执行。有必填选项的插件写 `插件.with(选项)`           |

### Engine

<!-- members: Engine -->

| 成员        | 说明                                                                 |
| ----------- | -------------------------------------------------------------------- |
| `start`     | 启动。重复调用得到同一个 Promise；销毁之后再调用会报错               |
| `dispose`   | 释放插件、工作台和画布。随时可以调用，包括启动的过程中；不能再次启动 |
| `workbench` | [工作台](./workbench)                                                |
| `project`   | [项目](./project)                                                    |
| `canvas`    | [画布](./canvas)                                                     |
| `material`  | [物料](./material)                                                   |
| `setters`   | [设置器](./setters)                                                  |
| `plugins`   | [插件](./plugins)                                                    |
| `events`    | [事件](./events)                                                     |
| `command`   | [命令](./events#命令)，在这里只能执行，注册要在插件里                |
| `hotkey`    | [快捷键](./events#快捷键)                                            |
| `logger`    | [日志](./events#日志)                                                |
| `config`    | [配置](./config)                                                     |

启动时，缺少依赖或者插件互相依赖，`start()` 会报错。某个插件的 `setup` 出错只影响它自己和依赖它的插件，错误写进日志。

物料要在插件里加载，或者等 `start()` 完成之后再加载：引擎自带的插件负责补全组件描述，它们要先执行。

## 函数和组件

<!-- members: @cdlab996/lowcode-engine -->

### 定义

| 成员           | 说明                                                     |
| -------------- | -------------------------------------------------------- |
| `createEngine` | 创建引擎，见上                                           |
| `definePlugin` | 定义[插件](./plugins)。选项和返回值的类型由 `setup` 推出 |
| `defineSetter` | 定义[设置器](./setters)。原样返回参数，只用来检查类型    |
| `version`      | 引擎的版本号                                             |

### 在组件里使用引擎

| 成员            | 说明                                                                                       |
| --------------- | ------------------------------------------------------------------------------------------ |
| `useEngine`     | 组件所在的工作台的引擎。不在工作台里时报错，`Modal.confirm()` 这类静态方法弹出的内容也不在 |
| `EngineContext` | 同一个引擎的 React Context，给类组件的 `static contextType` 用                             |
| `observer`      | 包住组件，它读到的模型内容变化时重新渲染                                                   |

<<< @/snippets/api/engine.tsx#observer{tsx}

### 语言

设计器的语言由页面上所有的引擎共用。

| 成员             | 说明                                                                                               |
| ---------------- | -------------------------------------------------------------------------------------------------- |
| `getLocale`      | 当前语言，如 `'zh-CN'`                                                                             |
| `setLocale`      | 修改语言，并保存在浏览器里。`antd` 自带的文字只在启动时设置，要刷新页面才会跟着变                  |
| `onChangeLocale` | 语言变化时调用，返回取消的函数                                                                     |
| `createIntl`     | 从一份文案得到 `intl(key, 变量)` 和 `intlNode(key, 变量)`。`intlNode` 返回元素，语言变化时自动更新 |
| `intl`           | 从 `{ type: 'i18n', 'zh-CN': …, 'en-US': … }` 里取当前语言的文字，传入其他内容时原样返回           |

<<< @/snippets/api/engine.tsx#intl{tsx}

### 界面

| 成员                     | 说明                                                                                               |
| ------------------------ | -------------------------------------------------------------------------------------------------- |
| `Title`                  | 标题。`title` 可以是文字、多语言文案、元素，或者 `{ label, icon, tip }`；`ellipsis` 让它显示成一行 |
| `HelpTip`                | 问号图标，鼠标移上去显示 `help`。`help` 写成 `{ content, url }` 时，点击打开链接                   |
| `ContextMenu`            | 给子元素加右键菜单，`menus` 的写法见[右键菜单](./material#右键菜单)                                |
| `openContextMenu`        | 在鼠标的位置打开菜单，返回关闭它的函数                                                             |
| `createSettingFieldView` | 渲染一个[字段](./setters#字段)，写嵌套其他字段的设置器时使用                                       |
| `PopupContext`           | 在属性面板旁边打开浮层，见下                                                                       |

<<< @/snippets/api/engine.tsx#menu{tsx}

## 属性面板旁的浮层

设置器的组件用 `useContext(PopupContext)` 取到它，类型是 `SettingsPopup`：

<<< @/snippets/api/engine.tsx#popup{tsx}

<!-- members: SettingsPopup -->

| 成员     | 说明                                                                        |
| -------- | --------------------------------------------------------------------------- |
| `create` | 准备一个浮层。`width` 是宽度，`canCloseByOutSideClick` 是点击外部能不能关闭 |

返回的对象上，`send(内容, 标题)` 设置内容，`show(元素)` 在这个元素旁边打开，`close()` 关闭。打开之后再次 `send` 会更新内容。
