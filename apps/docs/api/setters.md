# 设置器和字段

怎么写设置器见[扩展设计器](/extend/setters)，自带的设置器见[设置器](/setters/)。

## Setters

`engine.setters` 或 `ctx.setters`：

<<< @/snippets/api/setters.tsx#register{tsx}

<!-- members: Setters -->

| 成员       | 说明                                                                                      |
| ---------- | ----------------------------------------------------------------------------------------- |
| `register` | 注册一个或多个设置器。和已有的重名时，用后注册的，取消之后恢复原来的                      |
| `get`      | 按名字取                                                                                  |
| `getAll`   | 所有设置器                                                                                |
| `render`   | 渲染一个设置器，第二个参数是它的属性，会和 `defaultProps` 合并。没有这个名字时返回 `null` |

## Setter

`defineSetter()` 的参数。

<!-- members: Setter -->

| 成员           | 说明                                                                                                                                                            |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`         | 必填。组件描述里写的名字                                                                                                                                        |
| `component`    | 必填。React 组件，属性见 [SetterProps](#setterprops)，再加上描述里的 `props`                                                                                    |
| `title`        | 切换设置器的菜单里的名字，不写时用 `name`                                                                                                                       |
| `defaultProps` | 组件描述没有写的属性的默认值                                                                                                                                    |
| `valueTypes`   | 能显示和写入的值的类型，不写时是除表达式以外的所有类型。可以写 `string`、`number`、`boolean`、`array`、`object`、`i18n`、`JSExpression`、`JSFunction`、`JSSlot` |
| `accepts`      | 描述里写了几个设置器时，判断这个值该不该用它                                                                                                                    |
| `initialValue` | 切换到它而还没有值时，写入的值，可以是函数                                                                                                                      |
| `recommend`    | 属性没有写设置器时，也可以选择它                                                                                                                                |
| `open`         | 切换到它时打开一个弹窗，不显示 `component`                                                                                                                      |

## SetterProps

设置器的组件收到的属性。

<!-- members: SetterProps -->

| 成员              | 说明                                                                             |
| ----------------- | -------------------------------------------------------------------------------- |
| `value`           | 当前的值，没有时是字段的默认值。`mixed` 时，或者值的类型不合适时，是 `undefined` |
| `defaultValue`    | 字段的默认值                                                                     |
| `onChange`        | 写入值，传 `undefined` 会删除属性                                                |
| `field`           | 所在的[字段](#字段)                                                              |
| `mixed`           | 选中了几个节点，它们的值不一样                                                   |
| `compact`         | 空间很小：`'row'` 是列表的一行，`'cell'` 是一行里的一格                          |
| `placeholder`     | 占位文字                                                                         |
| `getInitialValue` | 取得一份 `initialValue`，先看组件描述里的，再看设置器的                          |

## 字段

`SettingField` 是属性面板里的一项。组件描述里的函数，如 `condition`、`getValue`、`setValue`，第一个参数就是它。

<<< @/snippets/api/setters.tsx#field{tsx}

选中几个节点时，读取的是第一个的值，写入时全部修改。

### 值

<!-- members: SettingField -->

| 成员                | 说明                                                                                  |
| ------------------- | ------------------------------------------------------------------------------------- |
| `getValue`          | 当前的值，经过描述里的 `getValue`                                                     |
| `setValue`          | 写入值，然后执行描述里的 `setValue`。第二个参数传 `{ disableMutator: true }` 时不执行 |
| `getDefaultValue`   | 默认值，来自描述的 `defaultValue`，或者上级字段的默认值里对应的部分                   |
| `getPropValue`      | 读取下一级属性，参数是相对的名字或路径                                                |
| `setPropValue`      | 写入下一级属性                                                                        |
| `clearPropValue`    | 清除下一级属性                                                                        |
| `getExtraPropValue` | 读取节点上 `props` 以外的字段，如 `condition`、`loop`                                 |
| `setExtraPropValue` | 写入 `props` 以外的字段                                                               |
| `remove`            | 从节点上删除这个属性                                                                  |
| `setKey`            | 修改属性的名字，值保留                                                                |

### 变量

| 成员             | 说明                                                 |
| ---------------- | ---------------------------------------------------- |
| `isUseVariable`  | 是否绑定了变量                                       |
| `setUseVariable` | 绑定或取消绑定。原来的值保存在 `mock` 里，取消时恢复 |
| `getMockOrValue` | 绑定了变量时是 `mock`，否则是值                      |

### 位置

| 成员            | 说明                                                                           |
| --------------- | ------------------------------------------------------------------------------ |
| `node`          | 节点，选中几个时是第一个                                                       |
| `componentMeta` | [组件描述](./material#componentmeta)，选中不同的组件时是 `null`                |
| `parent`        | 上级，是字段或者 [SettingTopEntry](#settingtopentry)                           |
| `top`           | 最上级的 [SettingTopEntry](#settingtopentry)，从它可以取到同一个组件的其他字段 |
| `path`          | 从第一层属性开始的路径，不包括分组                                             |
| `name`          | 名字                                                                           |
| `key`           | 和 `name` 一样                                                                 |
| `id`            | 字段的 id                                                                      |

### 显示

| 成员          | 说明                                                                                         |
| ------------- | -------------------------------------------------------------------------------------------- |
| `title`       | 标题，没有写时用名字                                                                         |
| `setter`      | 使用的设置器，描述里写的是函数时，是函数的返回值                                             |
| `extraProps`  | 描述里的其他内容，如 `condition`、`supportVariable`、`display`                               |
| `isGroup`     | 是分组，不对应属性                                                                           |
| `items`       | 分组里的字段                                                                                 |
| `expanded`    | 是否展开                                                                                     |
| `createField` | 从一份描述创建下一级字段，写列表和对象这类设置器时使用，配合 `createSettingFieldView()` 渲染 |
| `onEffect`    | 立即执行函数，它读到的内容变化时再次执行。返回取消的函数                                     |
| `purge`       | 释放下级字段，自己创建的字段不再使用时调用                                                   |

## SettingTopEntry

选中的节点在属性面板里的入口，从 `field.top` 或 `node.settingEntry` 取得。

<!-- members: SettingTopEntry -->

| 成员             | 说明                             |
| ---------------- | -------------------------------- |
| `get`            | 按名字或路径取得字段             |
| `getPropValue`   | 读取属性                         |
| `setPropValue`   | 写入属性，选中几个节点时全部修改 |
| `clearPropValue` | 清除属性                         |
| `node`           | 节点，选中几个时是第一个         |
