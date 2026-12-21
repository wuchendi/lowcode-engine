# 节点

页面上每个组件是一个节点，类型是 `DocumentNode`。文字和表达式也是节点，`componentName` 是 `Leaf`；插槽的 `componentName` 是 `Slot`。

<<< @/snippets/api/node.ts#read{ts}

## DocumentNode

### 位置

<!-- members: DocumentNode -->

| 成员          | 说明                                                  |
| ------------- | ----------------------------------------------------- |
| `document`    | 所在的[页面](./document)                              |
| `parent`      | 父节点，根节点的是 `null`。插槽的父节点是它所在的组件 |
| `children`    | [子节点](#nodechildren)，文字节点没有                 |
| `slots`       | 属性里的插槽，不在 `children` 里                      |
| `slotFor`     | 节点是插槽时，它所在的[属性](./props#prop)            |
| `prevSibling` | 前一个节点                                            |
| `nextSibling` | 后一个节点                                            |
| `index`       | 在父节点里的序号，根节点是 `-1`                       |
| `zLevel`      | 层级，根节点是 `0`                                    |
| `contains`    | 是不是另一个节点的上级，和自己比较也是 `true`         |

### 是什么

| 成员                 | 说明                                              |
| -------------------- | ------------------------------------------------- |
| `id`                 | 节点的 id                                         |
| `componentName`      | 组件名                                            |
| `componentMeta`      | [组件描述](./material#componentmeta)              |
| `title`              | 显示的名字：节点自己的，没有时用组件的            |
| `icon`               | 组件的图标                                        |
| `isRootNode`         | 是根节点                                          |
| `isPageNode`         | 是根节点，并且是页面                              |
| `isComponentNode`    | 是根节点，并且是低代码组件                        |
| `isContainerNode`    | 能放子节点                                        |
| `isModalNode`        | 是弹窗                                            |
| `isSlotNode`         | 是插槽                                            |
| `isLeafNode`         | 是文字或表达式                                    |
| `isParentalNode`     | 和 `isLeafNode` 相反                              |
| `isEmptyNode`        | 没有子节点                                        |
| `isRGLContainerNode` | 子节点按 `react-grid-layout` 的网格排列，可以设置 |

### 属性

`path` 可以是一层属性，也可以是路径，如 `'items.0.label'`。

| 成员                | 说明                                                                                               |
| ------------------- | -------------------------------------------------------------------------------------------------- |
| `getPropValue`      | 读取属性的值，没有时是 `undefined`                                                                 |
| `setPropValue`      | 写入属性的值，路径中间没有的部分会补上                                                             |
| `getProp`           | 取得[属性对象](./props#prop)。`createIfNone` 默认是 `true`，没有时会创建；只想看有没有，传 `false` |
| `props`             | 所有[属性](./props)                                                                                |
| `getExtraPropValue` | 读取 `props` 以外的字段，如 `condition`、`loop`、`loopArgs`、`title`                               |
| `setExtraPropValue` | 写入 `props` 以外的字段                                                                            |
| `getExtraProp`      | 取得 `props` 以外的字段的属性对象                                                                  |
| `settingEntry`      | 属性面板里对应的[字段](./setters#settingtopentry)                                                  |
| `hasCondition`      | 设置了“是否渲染”                                                                                   |
| `hasLoop`           | 设置了循环                                                                                         |
| `hasSlots`          | 属性里有插槽                                                                                       |

### 修改

| 成员           | 说明                                                                 |
| -------------- | -------------------------------------------------------------------- |
| `remove`       | 从页面里删除自己                                                     |
| `replaceWith`  | 用一份 schema 替换自己，新节点的 id 不同                             |
| `replaceChild` | 替换一个子节点，返回新节点。原来是选中的，新节点也会选中             |
| `insertBefore` | 把 `node` 放进自己的子节点，位置在 `ref` 前面。没有 `ref` 时放在最后 |
| `insertAfter`  | 把 `node` 放进自己的子节点，位置在 `ref` 后面。没有 `ref` 时放在最后 |
| `importSchema` | 用一份 schema 覆盖自己的属性和子节点，id 不变                        |
| `exportSchema` | 导出节点，参数是[阶段](./project#阶段)                               |
| `schema`       | 相当于 `exportSchema(TransformStage.Save)`                           |

::: tip insertBefore 和 DOM 的不同
要把节点放在 `target` 前面，调用的是父节点：`target.parent.insertBefore(node, target)`。
:::

`insertBefore` 和 `insertAfter` 的 `useMutator` 默认是 `true`，会执行组件描述里的 `onNodeAdd` 这类回调。

### 画布

| 成员               | 说明                                                                 |
| ------------------ | -------------------------------------------------------------------- |
| `select`           | 选中自己                                                             |
| `hover`            | 显示或取消虚线框                                                     |
| `visible`          | 在画布里是否显示，可以设置。只影响设计时，弹窗的显示和隐藏用的就是它 |
| `lock`             | 锁定，传 `false` 解锁                                                |
| `isLocked`         | 自己是否锁定，不看上级                                               |
| `canPerformAction` | 能不能执行某个[操作](./material#节点的操作)，如 `'copy'`、`'remove'` |
| `getRect`          | 在画布里的位置和大小，没有渲染时是 `null`                            |
| `getDOMNode`       | 对应的 DOM 元素，循环渲染时是第一个。没有渲染时是 `undefined`        |

### 条件分组

几个相邻的节点只显示其中一个，它们的 `conditionGroup` 相同。

| 成员                    | 说明                                             |
| ----------------------- | ------------------------------------------------ |
| `conditionGroup`        | 所在的分组，没有时是 `null`                      |
| `isConditionalVisible`  | 是不是组里显示的那一个，不在组里时是 `undefined` |
| `setConditionalVisible` | 改为显示自己                                     |

分组的成员：

<!-- members: ExclusiveGroup -->

| 成员         | 说明             |
| ------------ | ---------------- |
| `id`         | 分组的 id        |
| `title`      | 显示的名字       |
| `firstNode`  | 组里的第一个节点 |
| `setVisible` | 改为显示其中一个 |

## NodeChildren

`node.children` 是子节点的列表，用法接近数组，但不是数组。

<<< @/snippets/api/node.ts#children{ts}

### 遍历

<!-- members: NodeChildren -->

| 成员           | 说明                          |
| -------------- | ----------------------------- |
| `size`         | 个数                          |
| `isEmptyNode`  | 一个也没有                    |
| `notEmptyNode` | 至少有一个                    |
| `get`          | 按序号取，超出范围时是 `null` |
| `indexOf`      | 序号，没有时是 `-1`           |
| `has`          | 有没有这个节点                |
| `forEach`      | 和数组的同名方法一样          |
| `map`          | 同上，返回数组                |
| `filter`       | 同上，返回节点的数组          |
| `find`         | 同上，没有时是 `null`         |
| `every`        | 同上                          |
| `some`         | 同上                          |
| `reduce`       | 同上，返回最后的结果          |
| `owner`        | 这些子节点的父节点            |

### 修改

| 成员           | 说明                                                                             |
| -------------- | -------------------------------------------------------------------------------- |
| `insert`       | 放入节点，不写位置时放在最后。节点原来在别处时会移过来                           |
| `delete`       | 删除节点。返回值总是 `false`，不要用它判断；一般用 `node.remove()`               |
| `splice`       | 从 `start` 开始删除几个，再放入一个。删掉的节点不能再用，要移动节点时用 `insert` |
| `reverse`      | 把顺序倒过来，会改变页面                                                         |
| `importSchema` | 替换所有子节点                                                                   |
| `exportSchema` | 导出子节点                                                                       |
