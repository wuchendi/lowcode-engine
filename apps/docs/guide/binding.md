# 绑定变量和事件

页面代码里有**状态**和**方法**。让组件显示状态、让事件调用方法，页面就有了交互。这一页讲怎么把它们连到组件上；代码怎么写，见[源码面板](/guide/code)。

## 绑定变量

以“加载时禁用按钮”为例。选中按钮，找到“按钮失效状态”，点右边的 `fx`：

![变量绑定](/guide/table-bind.png)

1. 左侧列出当前页面有的内容：State 属性、自定义处理函数、数据源。点分类，再点其中一项，会填进右边。
2. 右侧是表达式，可以直接修改，写法和 JavaScript 相同。
3. 点“确定”。画布会立刻用真实的值渲染。

表达式里用 `this` 访问页面：

```js
this.state.loading // 状态
!this.state.name // 任意表达式
this.state.users.length + ' 人'
this.visibleUsers() // 调用方法，用它的返回值
this.state.status === 'done' ? 'success' : 'default'
```

完整的列表见[绑定里的 this](/page-code/this)。

要取消，再点一次 `fx`，点左下角的“移除绑定”，属性恢复成绑定之前的样子。

::: tip 表达式太长怎么办
写成页面代码里的一个方法，绑定时只调用它。方法有代码提示，也能给几个组件共用。
:::

## 绑定事件

选中组件，打开“事件”，点“组件自带事件”，选一个事件：

![事件绑定](/guide/table-event.png)

- 左侧选已有的方法；
- 或者选“新建事件”，填一个名字。点“确定”后会打开源码面板，里面已经加好了这个函数，写完要点“保存”。

绑定之后，点方法名可以跳到它的代码，点齿轮重新选择，点垃圾桶解除绑定。

### 方法收到什么参数

组件触发事件时传的参数，会原样传给方法。例如 antd 输入框的 `onChange` 传入事件对象：

```js
function onKeywordChange(event) {
  setState({ keyword: event.target.value })
}
```

### 扩展参数

列表里每一行都绑定同一个方法时，方法要知道点的是哪一行。打开“扩展参数设置”，填一个对象：

![扩展参数](/guide/pages-params.png)

它会加在原有参数的**后面**：

```js
function openDetail(event, params) {
  console.log(params.id)
}
```

对象里的值可以用 `this`，例如 `this.item.id` 是循环的当前项。

## Vue 的双向绑定

Vue 组件的输入类属性用 `v-model`，在面板里和普通属性一样显示，例如“输入框内容”。绑定到 `this.state.keyword` 之后，输入会直接写回状态，不用再绑定 `onChange`。

React 没有双向绑定，要绑定两处：属性显示状态，事件更新状态。

## 常见问题

**画布上显示空白或报错**：表达式取值时数据可能还没有。请求返回之前 `this.state.users` 是 `undefined`，要写成 `(this.state.users || []).length`。

**绑定列表里没有刚写的方法**：源码面板里的代码要先点“保存”。

**改了状态，画布没有变**：状态要通过 `setState`（React）或 `.value`（Vue）修改，直接改对象里的字段不会触发 React 更新。
