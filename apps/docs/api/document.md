# 页面

`project.currentDocument` 是当前页面，类型是 `DocumentModel`。画布没有打开页面时是 `null`。

<<< @/snippets/api/document.ts#edit{ts}

## DocumentModel

### 内容

<!-- members: DocumentModel -->

| 成员           | 说明                                                                                                 |
| -------------- | ---------------------------------------------------------------------------------------------------- |
| `id`           | 页面的 id，可以修改                                                                                  |
| `project`      | 所在的[项目](./project)                                                                              |
| `root`         | 根[节点](./node)                                                                                     |
| `focusNode`    | 编辑的根，没有设置时就是 `root`                                                                      |
| `nodesMap`     | 所有节点，键是 id。每次读取都会新建一个 Map，不会触发 `observer`，要跟着页面更新时从 `root` 开始遍历 |
| `getNodeById`  | 按 id 查找节点                                                                                       |
| `importSchema` | 替换整个页面                                                                                         |
| `exportSchema` | 导出页面，参数是[阶段](./project#阶段)                                                               |

### 修改

| 成员           | 说明                                                                                                                                        |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `createNode`   | 从 schema 创建节点，还没有放进页面。id 已经被占用时换一个新的                                                                               |
| `insertNode`   | 放进 `parent` 的子节点，`thing` 是节点、schema 或文字，`at` 不写时放在最后。`copy` 为 `true` 时放入一份拷贝。返回放入的节点，不检查放置规则 |
| `removeNode`   | 删除节点，参数是节点或 id                                                                                                                   |
| `checkNesting` | 按组件描述里的[放置规则](/materials/meta#放置规则)，判断能不能放进去                                                                        |

### 状态

| 成员                | 说明                                                       |
| ------------------- | ---------------------------------------------------------- |
| `selection`         | [选区](./selection#选区)                                   |
| `detecting`         | [鼠标移到的节点](./selection#悬停)                         |
| `history`           | [撤销历史](./selection#撤销历史)                           |
| `modalNodesManager` | [弹窗](#弹窗)                                              |
| `isDetectingNode`   | 鼠标是不是在这个节点上                                     |
| `dropLocation`      | 拖动时要放入的[位置](./drag#droplocation)，没有时是 `null` |

### 监听

都返回取消监听的函数。

| 成员                    | 什么时候调用                                                                                   |
| ----------------------- | ---------------------------------------------------------------------------------------------- |
| `onAddNode`             | 创建了节点。这时还不一定在页面里                                                               |
| `onMountNode`           | 节点放进了页面，或者在页面里移动，参数是 `{ node }`                                            |
| `onRemoveNode`          | 删除了节点                                                                                     |
| `onChangeNodeProp`      | 属性变了，参数是 `{ node, key, prop, oldValue, newValue }`                                     |
| `onChangeNodeChildren`  | 子节点变了，参数是 `{ type, node }`，`node` 是父节点，`type` 是 `insert`、`delete` 或 `unlink` |
| `onChangeNodeVisible`   | 节点在画布里显示或隐藏                                                                         |
| `onChangeSelection`     | 选中的节点变了，参数是 id 的数组                                                               |
| `onChangeDetecting`     | 鼠标移到了另一个节点上                                                                         |
| `onImportSchema`        | 调用了 `importSchema()`                                                                        |
| `onFocusNodeChanged`    | 设置了 `focusNode`，任何一个页面的都会通知，用第一个参数区分                                   |
| `onDropLocationChanged` | 拖动时要放入的位置变了，任何一个页面的都会通知，用参数区分                                     |

::: tip 导入和撤销
`importSchema()`、撤销和重做时，不会逐个触发 `onAddNode`、`onRemoveNode`、`onChangeNodeChildren` 和 `onChangeNodeVisible`。需要的话，同时监听 `onImportSchema` 和 `history.onChangeCursor`。
:::

## 弹窗

页面里的弹窗组件一次显示一个，在大纲树里切换。`modalNodesManager` 的成员：

<!-- members: ModalNodesManager -->

| 成员                  | 说明                            |
| --------------------- | ------------------------------- |
| `getModalNodes`       | 页面里所有的弹窗                |
| `getVisibleModalNode` | 正在显示的弹窗，没有时是 `null` |
| `setVisible`          | 显示这个弹窗，隐藏其他的        |
| `setInvisible`        | 隐藏这个弹窗                    |
| `hideModalNodes`      | 隐藏所有弹窗                    |

这只影响画布，不改变页面运行时弹窗打不打开。
