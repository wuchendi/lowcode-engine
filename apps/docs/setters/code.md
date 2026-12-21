# 插槽、函数和变量

## SlotSetter

打开之后，画布上组件的对应位置出现一个可以拖入组件的区域。

![插槽开关](/setters/slot.png){width=300}

<<< @/snippets/setters/code.ts#slot

`initialValue` 是打开时放进去的内容。不写时插槽是空的。

存成 `JSSlot`，`value` 里是节点：

```json
{
  "type": "JSSlot",
  "value": [{ "componentName": "Button", "children": "确定" }]
}
```

关闭时删除这个属性，里面的内容也会丢。

渲染时，React 组件收到一个元素。Vue 组件收到同名的插槽，所以字段的 `name` 要和 `<slot name="footer">` 一致。

| 选项                           | 说明                                 |
| ------------------------------ | ------------------------------------ |
| `templates`                    | 几套预设的内容，开关变成下拉框，见下 |
| `supportParams`                | 显示“添加入参”按钮                   |
| `hideParams`                   | 不显示入参的输入框                   |
| `checkedText`、`unCheckedText` | 开关上的文字                         |

### 带参数的插槽

列表项、表格单元格这样的内容，渲染时会收到参数。在 `initialValue` 里写上参数名：

<<< @/snippets/setters/code.ts#slot-params

![带参数的插槽](/setters/slot-params.png){width=308}

插槽里的组件用 `this.item`、`this.index` 读取。React 组件收到的是函数 `(item, index) => 元素`。

### 预设内容

```ts
props: {
  templates: [
    { label: '不显示', value: 'disable' },
    { label: '自定义', value: 'jsslot' },
    {
      label: '确定和取消',
      value: 'okCancel',
      content: {
        value: [
          { componentName: 'Button', children: '取消' },
          { componentName: 'Button', children: '确定' },
        ],
      },
    },
  ],
}
```

`disable` 和 `jsslot` 是固定的名字，分别表示关闭和使用 `initialValue`。

## FunctionSetter

把一个属性绑定到页面的函数，适合不是事件的函数，如 `rowKey`、`formatter`。

![绑定的函数](/setters/function.png){width=300}

<<< @/snippets/setters/code.ts#function

| 选项       | 说明                                 |
| ---------- | ------------------------------------ |
| `template` | 新建函数时的代码，写成方法的简写形式 |

点“绑定函数”，选择已有的函数，或者新建一个，它会出现在源码面板里。点函数名可以跳到源码。

存成 `JSFunction`，函数体调用页面的方法：

```json
{
  "type": "JSFunction",
  "value": "function(){ return this.getRowKey.apply(this,Array.prototype.slice.call(arguments).concat([])) }"
}
```

组件的事件不要用它，写在 `supports.events` 里。

## EventsSetter

右侧的“事件”标签页就是它。

![事件](/setters/events.png){width=300}

不用自己写字段，在描述里列出事件，引擎会加上：

```ts
configure: {
  supports: {
    events: [
      { name: 'onClick', description: '点击时触发' },
      {
        name: 'onSelect',
        description: '选中一行时触发',
        template: 'onSelect(row) { console.log(row) }',
      },
    ],
  },
}
```

| 字段          | 说明                         |
| ------------- | ---------------------------- |
| `name`        | 事件属性名，`onXxx`          |
| `description` | 显示在名字旁边               |
| `template`    | 新建函数时的代码，可以带参数 |

每个事件存在组件自己的属性上，内容和 `FunctionSetter` 一样。

## VariableSetter

显示绑定的变量，点击后打开绑定弹窗。

![绑定的变量](/setters/variable.png){width=300}

<<< @/snippets/setters/code.ts#variable

存成 `JSExpression`。已经有值时绑定变量，原来的值保存在 `mock` 里，取消绑定后恢复：

```json
{ "type": "JSExpression", "value": "this.state.users", "mock": [] }
```

通常不用写它，用 `supportVariable: true`：

```ts
{ name: 'dataSource', setter: 'JsonSetter', supportVariable: true }
```

## ExpressionSetter

在面板里直接写表达式，不打开弹窗。

![表达式](/setters/expression.png){width=300}

<<< @/snippets/setters/code.ts#expression

存 `{ type: 'JSExpression', value: 'this.state.count * 2' }`。

输入时会列出页面的状态和数据源，例如 `this.state.count`。

## MixedSetter

`setter` 写成数组时，引擎使用它。用户点 `⇌` 切换。

![切换设置器](/setters/mixed.png){width=300}

<<< @/snippets/setters/code.ts#mixed

数组里每一项的字段：

| 字段            | 说明                                     |
| --------------- | ---------------------------------------- |
| `componentName` | 设置器的名字                             |
| `title`         | 菜单里的名字，默认用设置器自己的         |
| `props`         | 设置器的选项                             |
| `initialValue`  | 切换过来而还没有值时，写入的值           |
| `condition`     | 返回 `true` 表示当前的值应该用这个设置器 |

### 先显示哪一个

按顺序找第一个合适的：

1. 有 `condition` 的，看它的返回值；
2. 没有的，看设置器自己的 `accepts`，例如 `ArraySetter` 接受数组和空值；
3. 都没有找到，看值的类型是否在设置器的 `valueTypes` 里，数字对应 `NumberSetter`，字符串对应 `StringSetter`。

所以上面的例子里，值是 `'50%'` 时显示“百分比等”。

### 切换时值怎么变

- 已经有值：不变，直到用户在新的设置器里修改；
- 没有值：写入 `initialValue`。

<<< @/snippets/setters/code.ts#mixed-condition

没有值时先显示“固定”。切换到“响应式”，写入 `{ xs: 24, md: 12 }`：

![响应式](/setters/mixed-object.png){width=308}
