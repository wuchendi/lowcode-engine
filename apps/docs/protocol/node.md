# 节点

页面里的每个组件是一个节点。节点嵌套起来，就是页面的结构。

```json
{
  "componentName": "Button",
  "id": "node_save",
  "props": { "type": "primary" },
  "children": "保存"
}
```

## NodeSchema

<!-- members: NodeSchema -->

| 成员             | 说明                                               |
| ---------------- | -------------------------------------------------- |
| `componentName`  | 组件名，必填。见[下面](#组件名)                    |
| `id`             | 节点的 id，不写会自动生成                          |
| `props`          | 组件的属性，值可以是[表达式、函数和插槽](./values) |
| `children`       | 子节点：文字、节点、表达式，或者它们的数组         |
| `condition`      | 是否渲染，不写就是渲染。通常是表达式               |
| `loop`           | 循环的数据，一个数组或表达式                       |
| `loopArgs`       | 循环里当前项和序号的名字，默认 `["item", "index"]` |
| `title`          | 在大纲树和选中框上显示的名字，不写时用组件的名字   |
| `hidden`         | 在画布里隐藏。**只影响画布**，渲染和出码仍然有它   |
| `isLocked`       | 在画布里锁定，里面的组件不能选中，也不能往里放     |
| `conditionGroup` | 同名的相邻节点，在大纲树里归为一组                 |
| `locked`         | 不读取，用 `isLocked`                              |
| `ignore`         | 不读取                                             |

设计器导出的节点总是带着 `hidden`、`title`、`isLocked`、`condition` 和 `conditionGroup`，手写时可以省略。

## 组件名

可以是：

- 物料里的组件，子组件写成 `Typography.Text`；
- 项目里的低代码组件，用它的 `fileName`；
- 小写开头的原生标签，如 `div`、`p`；
- 内置的 `Fragment`，只显示子节点；`HtmlContent`，在隔离的 iframe 里显示 `html` 属性。

找不到时，会在那个位置显示 `component not found: 组件名`，页面的其他部分不受影响。

## 子节点

文字可以直接写，也可以写成数组：

```json
{
  "children": [
    "共 ",
    { "type": "JSExpression", "value": "this.state.total" },
    " 条"
  ]
}
```

也可以写在 `props.children` 里。两处都有时，用 `props.children`。

## 条件和循环

```json
{
  "componentName": "Tag",
  "loop": { "type": "JSExpression", "value": "this.state.tags" },
  "loopArgs": ["tag", "i"],
  "condition": { "type": "JSExpression", "value": "tag.visible" },
  "children": { "type": "JSExpression", "value": "tag.name" }
}
```

- 循环和条件同时存在时，先循环，再对每一项判断条件。
- 当前项写 `tag` 或 `this.tag` 都可以。
- 循环的数据是 `undefined` 或 `null` 时什么都不显示，所以请求返回之前不会报错。是其他不是数组的值时，控制台会有警告。
- 循环可以嵌套，内层要换一组名字，否则会盖住外层的。

::: tip 画布里默认不判断条件
否则条件不成立的组件就选不中了。引擎的 [`enableCondition`](/api/config) 打开之后，画布才和线上一致。
:::

## 特殊的属性

| 属性        | 说明                                                                   |
| ----------- | ---------------------------------------------------------------------- |
| `ref`       | 一个名字，之后用 `this.$('名字')` 取得组件实例。在循环里，得到的是数组 |
| `key`       | 循环里每一项的标识，如 `item.id`。Vue 不读取，固定用序号               |
| `className` | 类名，Vue 里会变成 `class`                                             |
| `style`     | 样式对象，如 `{ "marginTop": 8 }`                                      |

## Vue 的属性

Vue 画布还可以用这些写法：

| 属性名                          | 相当于             |
| ------------------------------- | ------------------ |
| `v-model`                       | 组件默认的双向绑定 |
| `v-model:open`                  | `v-model:open`     |
| `onUpdate:open`、`onUpdateOpen` | `@update:open`     |
| `v-loading`                     | 物料提供的指令     |

```json
{ "v-model": { "type": "JSExpression", "value": "this.state.name" } }
```

`v-model` 的表达式要能赋值，`this.state.name` 可以，`this.getName()` 不行。
