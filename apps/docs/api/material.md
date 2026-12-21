# 物料

<<< @/snippets/api/material.ts#load{ts}

## Material

### 资产包

<!-- members: Material -->

| 成员                    | 说明                                                                              |
| ----------------------- | --------------------------------------------------------------------------------- |
| `setAssets`             | 设置[资产包](/materials/assets)，替换原来的。组件描述是远程文件时，等它们加载完成 |
| `loadIncrementalAssets` | 在原来的基础上再加一份。这个方法不能等待，要用 `onChangeAssets` 得知加载完成      |
| `getAssets`             | 当前的资产包，还没有时是 `undefined`                                              |
| `onChangeAssets`        | 资产包加载完成时调用                                                              |
| `componentsMap`         | 组件名和它的包信息或实现                                                          |

### 组件描述

| 成员                         | 说明                                                                                                               |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `getComponentMeta`           | 一个组件的[描述](#componentmeta)。物料里没有这个组件时，返回只有名字的描述，不是 `null`                            |
| `getComponentMetasMap`       | 所有组件的描述，键是组件名                                                                                         |
| `registerMetadataTransducer` | 修改组件描述，比如给每个组件加一个字段。`level` 默认 `100`，小的先执行。只影响之后加载的物料，所以要在加载之前注册 |
| `refreshComponentMetasMap`   | 通知画布重新读取组件                                                                                               |

<<< @/snippets/api/material.ts#transducer{ts}

### 工具条和菜单

| 成员                           | 说明                                                                                                            |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| `addBuiltinComponentAction`    | 在选中框的工具条上加一个[操作](#节点的操作)                                                                     |
| `removeBuiltinComponentAction` | 去掉一个操作。自带的有 `remove`、`hide`、`copy`、`lock` 和 `unlock`                                             |
| `modifyBuiltinComponentAction` | 修改一个操作，直接改参数上的字段                                                                                |
| `addContextMenuOption`         | 加一个[菜单项](#右键菜单)                                                                                       |
| `removeContextMenuOption`      | 去掉一个菜单项，自带的有 `selectComponent`、`copyAndPaste`、`copy`、`pasteToBottom`、`pasteToInner` 和 `delete` |
| `adjustContextMenuLayout`      | 打开菜单时调整所有菜单项，参数是数组，返回新的数组                                                              |

这些方法都返回一个函数，调用后恢复原样。

## 节点的操作

<<< @/snippets/api/material.ts#action{ts}

<!-- members: ComponentAction -->

| 成员        | 说明                                                                                     |
| ----------- | ---------------------------------------------------------------------------------------- |
| `name`      | 必填。组件描述的 `disableBehaviors` 用这个名字禁用它                                     |
| `content`   | 必填。`{ icon, title, action }`，或者一个 React 元素                                     |
| `condition` | 什么时候显示，函数的参数是节点。写 `'always'` 时，`disableBehaviors: ['*']` 也不能去掉它 |
| `important` | 默认 `true`。`false` 时不显示在工具条上                                                  |
| `items`     | 只有类型，还没有实现                                                                     |

`content` 写成对象时：

<!-- members: ActionContentObject -->

| 成员     | 说明                       |
| -------- | -------------------------- |
| `icon`   | 图标，没有时看不到这个操作 |
| `title`  | 鼠标移上去的提示           |
| `action` | 点击时调用，参数是节点     |

## 右键菜单

`enableContextMenu` 打开时才有。

<<< @/snippets/api/material.ts#menu{ts}

<!-- members: ContextMenuAction -->

| 成员        | 说明                                                                                     |
| ----------- | ---------------------------------------------------------------------------------------- |
| `name`      | 必填。重复时，只显示前面的一个                                                           |
| `title`     | 显示的文字                                                                               |
| `action`    | 点击时调用，参数是选中的节点和鼠标事件                                                   |
| `condition` | 返回 `false` 时不显示                                                                    |
| `disabled`  | 返回 `true` 时变灰                                                                       |
| `items`     | 子菜单，可以是函数                                                                       |
| `type`      | `ContextMenuType.MENU_ITEM` 是默认的，`SEPARATOR` 是分隔线，`NODE_TREE` 是节点的上级列表 |
| `help`      | 文字旁的提示                                                                             |

在画布以外打开菜单时，节点的数组是空的，要用 `condition` 排除。

## ComponentMeta

一个组件在引擎里的描述，从物料的[组件描述](/materials/meta)处理得到。

<!-- members: ComponentMeta -->

| 成员               | 说明                                                             |
| ------------------ | ---------------------------------------------------------------- |
| `componentName`    | 组件名                                                           |
| `title`            | 显示的名字                                                       |
| `icon`             | 图标                                                             |
| `npm`              | 包信息                                                           |
| `isContainer`      | 能放子节点。页面、低代码组件和区块的根总是可以                   |
| `isModal`          | 是弹窗                                                           |
| `configure`        | 属性面板的字段，已经分好标签页                                   |
| `advanced`         | 描述里的 `configure.advanced`                                    |
| `availableActions` | 可以使用的[操作](#节点的操作)，已经去掉禁用的                    |
| `getMetadata`      | 处理之后的完整描述                                               |
| `refreshMetadata`  | 重新处理描述，加了新的 `registerMetadataTransducer` 之后可以调用 |
| `checkNestingUp`   | 按 `parentWhitelist` 判断能不能放进父节点                        |
| `checkNestingDown` | 按 `childWhitelist` 判断子节点能不能放进来，可以传多个           |

判断能不能放置，用 [`document.checkNesting()`](./document#修改) 更方便，它同时检查两边。
