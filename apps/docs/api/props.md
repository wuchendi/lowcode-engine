# 属性

读写属性通常用节点的 [`getPropValue()` 和 `setPropValue()`](./node#属性) 就够了。要删除属性、处理插槽时，才需要属性对象。

<<< @/snippets/api/props.ts#prop{ts}

## Props

`node.props`，一个节点的全部属性。

<!-- members: Props -->

| 成员                | 说明                                                 |
| ------------------- | ---------------------------------------------------- |
| `getPropValue`      | 读取，`path` 可以是路径                              |
| `setPropValue`      | 写入，没有时会创建                                   |
| `getProp`           | 取得属性对象，没有时会创建。只想看有没有，用 `has()` |
| `has`               | 有没有这个属性，只看第一层                           |
| `add`               | 加一个属性，注意值在前、名字在后。不检查重名         |
| `getExtraPropValue` | 读取 `props` 以外的字段，如 `condition`、`loop`      |
| `setExtraPropValue` | 写入 `props` 以外的字段                              |
| `getExtraProp`      | 取得 `props` 以外的字段的属性对象                    |
| `node`              | 所在的节点                                           |
| `id`                | 这组属性的 id                                        |
| `path`              | 总是空数组，属性的路径从这里开始                     |

## Prop

`node.getProp(path)`，一个属性，也可以是对象或数组里的一项。

<!-- members: Prop -->

| 成员           | 说明                                                                                  |
| -------------- | ------------------------------------------------------------------------------------- |
| `getValue`     | 读取值                                                                                |
| `setValue`     | 写入值。绑定变量写 `{ type: 'JSExpression', value: 'this.state.x' }`，插槽写 `JSSlot` |
| `remove`       | 删除这个属性，之后组件使用默认值                                                      |
| `slotNode`     | 值是插槽时，插槽的[节点](./node)，从它的 `children` 修改内容                          |
| `node`         | 所在的节点                                                                            |
| `key`          | 名字，数组里的一项是序号                                                              |
| `path`         | 从第一层开始的路径，如 `['items', '0', 'label']`                                      |
| `id`           | 属性对象的 id                                                                         |
| `exportSchema` | 导出值，参数是[阶段](./project#阶段)                                                  |
