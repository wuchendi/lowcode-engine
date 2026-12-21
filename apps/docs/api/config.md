# 配置

## 引擎的选项

创建引擎时通过 `config` 传入：

<<< @/snippets/api/config.ts#options{ts}

写了不认识的选项，控制台会有警告，这个选项不生效。

### 画布

<!-- members: EngineOptions -->

| 成员                       | 默认         | 说明                                                                                                     |
| -------------------------- | ------------ | -------------------------------------------------------------------------------------------------------- |
| `simulatorUrl`             |              | 必填。画布里渲染器的文件地址，决定页面用 React、Vue 3 还是 Vue 2.7                                       |
| `device`                   | `'default'`  | 画布的设备。`'default'` 占满，`'mobile'` 是手机宽度                                                      |
| `deviceClassName`          |              | 加在画布最外层的 class                                                                                   |
| `deviceMapper`             |              | 把设备名转成画布使用的设备名                                                                             |
| `locale`                   | 设计器的语言 | 画布里页面的语言                                                                                         |
| `designMode`               | `'design'`   | `'design'` 是编辑；`'live'` 时画布里的组件可以直接操作，不显示选中框。实验性的选项                       |
| `enableCondition`          | `false`      | 画布按“是否渲染”的条件显示组件。关闭时总是显示，方便编辑                                                 |
| `disableAutoRender`        | `false`      | 画布准备好之后先不渲染，等到调用 `canvas.rerender()`                                                     |
| `disableDetecting`         | `false`      | 鼠标移到组件上时不显示虚线框                                                                             |
| `enableReactiveContainer`  | `false`      | 拖动时，突出显示要放入的容器                                                                             |
| `customizeIgnoreSelectors` |              | 点击这些选择器匹配的元素时，组件自己不响应，比如不会展开下拉框。参数是默认的列表和鼠标事件，返回新的列表 |
| `focusNodeSelector`        |              | 指定页面里的一个节点作为编辑的根，它外面的节点不能选中                                                   |
| `loadingComponent`         |              | 画布加载时显示的 React 组件                                                                              |

### 页面运行

| 成员                 | 默认 | 说明                                                             |
| -------------------- | ---- | ---------------------------------------------------------------- |
| `appHelper`          |      | 画布里页面能用的 `utils` 和 `constants`，与渲染器的同名选项一致  |
| `requestHandlersMap` |      | 数据源的请求方法，按类型区分。见[数据源](/page-code/data-source) |

### 操作

| 成员                  | 默认    | 说明                                                           |
| --------------------- | ------- | -------------------------------------------------------------- |
| `enableContextMenu`   | `false` | 开启右键菜单                                                   |
| `enableCanvasLock`    | `false` | 可以锁定容器。锁定之后点里面的组件，选中的是容器，也不能往里放 |
| `hideComponentAction` | `false` | 不显示选中框上的工具条                                         |

### 属性面板

| 成员                              | 默认    | 说明                                                 |
| --------------------------------- | ------- | ---------------------------------------------------- |
| `supportVariableGlobally`         | `false` | 所有属性都可以绑定变量，不用逐个写 `supportVariable` |
| `enableLockedNodeSetting`         | `false` | 锁定的组件也能修改属性                               |
| `stayOnTheSameSettingTab`         | `false` | 选中另一个组件时，留在原来的标签页                   |
| `hideSettingsTabsWhenOnlyOneItem` | `false` | 只有一个标签页时，不显示标签                         |
| `disableDefaultSettingPanel`      | `false` | 不加自带的属性面板                                   |

## 读写配置

`engine.config` 和 `ctx.config` 除了上面的选项，也可以存放你自己的内容，给插件之间共用：

<<< @/snippets/api/config.ts#config{ts}

<!-- members: EngineConfig -->

| 成员            | 说明                                                             |
| --------------- | ---------------------------------------------------------------- |
| `get`           | 读取，`key` 可以是路径，如 `'appHelper.utils'`。没有时返回默认值 |
| `set`           | 写入，并通知在等它的监听                                         |
| `setConfig`     | 一次写入多项                                                     |
| `has`           | 有没有值                                                         |
| `onGot`         | 已经有值时马上调用一次，以后每次写入都会调用                     |
| `onceGot`       | 返回 Promise，等到第一次有值                                     |
| `getPreference` | 用户的偏好，见下                                                 |

启动之后修改选项，不一定马上生效：`enableContextMenu`、`appHelper`、`device`、`locale` 和 `requestHandlersMap` 会，其余的在下一次用到时读取，或者只在启动时读取。

## 偏好

保存在浏览器的 `localStorage` 里，刷新之后还在。引擎用它记住固定的面板。

<!-- members: Preference -->

| 成员       | 说明                                           |
| ---------- | ---------------------------------------------- |
| `get`      | 读取，没有时是 `undefined`                     |
| `set`      | 写入，值要能转成 JSON。写 `undefined` 等于删除 |
| `contains` | 有没有保存过                                   |

`module` 用来避免重名，建议写插件的名字。
