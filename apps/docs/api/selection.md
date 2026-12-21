# 选区和历史

都从[页面](./document)上取，每个页面各有一份。

## 选区

`document.selection`：

<<< @/snippets/api/selection.ts#selection{ts}

<!-- members: NodeSelection -->

| 成员                | 说明                                                                                           |
| ------------------- | ---------------------------------------------------------------------------------------------- |
| `getNodes`          | 选中的节点                                                                                     |
| `getTopNodes`       | 选中的节点里，去掉上级也选中了的。默认不包括根节点。要删除或移动选中的内容时用它，避免处理两次 |
| `node`              | 第一个选中的节点，没有时是 `null`                                                              |
| `selected`          | 选中的节点的 id                                                                                |
| `select`            | 只选中这一个                                                                                   |
| `selectAll`         | 选中这几个，替换原来的                                                                         |
| `add`               | 再选中一个                                                                                     |
| `remove`            | 取消选中其中一个                                                                               |
| `clear`             | 全部取消                                                                                       |
| `has`               | 这个 id 是否选中                                                                               |
| `onSelectionChange` | 选区变化时调用，和 `document.onChangeSelection()` 一样                                         |

组件描述里的 `onSelectHook` 返回 `false` 时，`select()` 和 `selectAll()` 不会选中这个节点。

## 悬停

`document.detecting`，鼠标在画布或大纲树里移到的节点，显示虚线框：

<!-- members: Detecting -->

| 成员                | 说明                                               |
| ------------------- | -------------------------------------------------- |
| `current`           | 当前的节点，没有时是 `null`                        |
| `capture`           | 设为这个节点，参数是 id                            |
| `release`           | 当前是这个节点时取消，参数是 id                    |
| `leave`             | 取消，不管是哪个节点。不会触发 `onDetectingChange` |
| `enable`            | 是否开启                                           |
| `onDetectingChange` | 变化时调用，取消时参数是 `null`                    |

## 撤销历史

`document.history`：

<<< @/snippets/api/selection.ts#history{ts}

页面的修改自动记录，不用调用任何方法。间隔不到一秒的连续修改合并成一条，最多保留 100 条。

<!-- members: UndoHistory -->

| 成员             | 说明                                                  |
| ---------------- | ----------------------------------------------------- |
| `back`           | 撤销                                                  |
| `forward`        | 重做                                                  |
| `go`             | 跳到第几条记录，从 `0` 开始，超出范围时停在最前或最后 |
| `getState`       | 当前的状态，见下                                      |
| `savePoint`      | 把当前状态记为已保存                                  |
| `isSavePoint`    | 有没有未保存的修改。注意：`true` 表示**有**           |
| `onChangeState`  | 能否撤销、能否重做、是否已保存，其中有变化时调用      |
| `onChangeCursor` | 撤销、重做或跳转之后调用                              |

`getState()` 返回三个二进制位相加的数字：

| 位  | 含义           |
| --- | -------------- |
| `1` | 可以撤销       |
| `2` | 可以重做       |
| `4` | 有未保存的修改 |
