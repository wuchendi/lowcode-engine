# 表达式、函数和插槽

属性的值可以是普通的 JSON，也可以是下面几种带 `type` 的对象。它们能放在对象和数组里的任何一层。

## JSExpression

一个表达式，用计算的结果作为属性的值：

```json
{ "type": "JSExpression", "value": "this.state.count > 9" }
```

<!-- members: JSExpression -->

| 成员       | 说明                                                   |
| ---------- | ------------------------------------------------------ |
| `type`     | 固定是 `JSExpression`                                  |
| `value`    | 代码，必须是一个表达式，不能是语句                     |
| `mock`     | 绑定变量之前的值，解除绑定时用它恢复。渲染和出码不读取 |
| `compiled` | 不读取                                                 |

- 用 `this` 访问页面，见[绑定里的 this](/page-code/this)。循环的当前项和插槽的参数，写 `item` 或 `this.item` 都可以。
- 用到的状态变了，表达式会重新计算。
- 计算时出错，结果是 `undefined`，控制台会有警告，页面不会崩溃。

## JSFunction

一个函数，用在事件、方法、生命周期和数据源的处理函数上：

```json
{ "type": "JSFunction", "value": "function (event) { this.select(event) }" }
```

<!-- members: JSFunction -->

| 成员       | 说明                                                   |
| ---------- | ------------------------------------------------------ |
| `type`     | 固定是 `JSFunction`                                    |
| `value`    | 函数的代码，普通函数和箭头函数都可以，也可以是 `async` |
| `mock`     | 不读取                                                 |
| `compiled` | 不读取                                                 |

::: warning 里面再写函数时，用箭头函数

```js
function () {
  this.state.list.forEach((item) => this.add(item)) // 可以
  this.state.list.forEach(function (item) { this.add(item) }) // 出码成 React 后报错
}
```

渲染器让所有层的 `this` 都指向页面。出码成 React 时，内层普通函数的 `this` 不会转换，也没有警告。
:::

## JSSlot

属性的值是一段界面，例如卡片的 `extra`：

```json
{
  "extra": {
    "type": "JSSlot",
    "value": [{ "componentName": "Button", "children": "更多" }]
  }
}
```

<!-- members: JSSlot -->

| 成员      | 说明                                         |
| --------- | -------------------------------------------- |
| `type`    | 固定是 `JSSlot`                              |
| `value`   | 插槽里的节点。没有内容时，组件收不到这个属性 |
| `params`  | 参数的名字，见下                             |
| `title`   | 插槽节点的名字                               |
| `name`    | 插槽的名字，导入导出时保留                   |
| `id`      | 插槽的 id，自动生成                          |
| `visible` | 不读取。要去掉插槽，就删除这个属性           |

React 里它变成元素，Vue 里它变成同名的插槽。

组件会传参数的，写上 `params`。例如表格的一列，`render` 的参数是单元格的值、这一行和序号：

```json
{
  "render": {
    "type": "JSSlot",
    "params": ["text", "record", "index"],
    "value": [
      {
        "componentName": "Button",
        "children": { "type": "JSExpression", "value": "record.name" }
      }
    ]
  }
}
```

按位置对应，名字可以自己取。有 `params` 时，React 组件收到的是函数；没有时，收到的是元素。

## 多语言文案

直接引用项目里 `i18n` 的一条文案：

```json
{ "type": "i18n", "key": "hello", "params": { "name": "小明" } }
```

和表达式 `this.i18n('hello', { name: '小明' })` 的结果一样。

[组件描述](/materials/meta)里也有 `type: 'i18n'`，写法不同：文案直接写在里面，如 `{ type: 'i18n', 'zh-CN': '按钮', 'en-US': 'Button' }`。它给设计器界面用，不能写进页面。
