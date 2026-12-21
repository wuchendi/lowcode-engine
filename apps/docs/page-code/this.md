# 绑定里的 this

属性绑定、事件和数据源的处理函数里，用 `this` 访问页面。三种画布的写法一样：

| 写法                           | 内容                                             |
| ------------------------------ | ------------------------------------------------ |
| `this.state.count`             | 状态。Vue 的 `ref` 也在这里，不写 `.value`       |
| `this.setState({ count: 1 })`  | 修改状态，和原来的合并；第二个参数是渲染后的回调 |
| `this.add()`                   | 页面的方法                                       |
| `this.double`                  | `computed` 的值                                  |
| `this.props.name`              | 低代码组件收到的属性                             |
| `this.$('ref')`、`this.$refs`  | 组件实例，ref 名在“高级”里设置                   |
| `this.dataSourceMap.users`     | 数据源，见[数据源](/page-code/data-source)       |
| `this.reloadDataSource()`      | 重新加载自动请求的数据源                         |
| `this.i18n('key')`             | 文案，见[多语言](/page-code/i18n)                |
| `this.currentLocale`           | 当前语言                                         |
| `this.utils`、`this.constants` | 项目的工具函数和常量                             |

源码面板里用 `usePage()` 取其中的数据源、多语言、工具函数和常量，保存时会转换成 `this.xxx`。

## 在 schema 里

绑定存成表达式，事件存成函数：

```json
{
  "componentName": "Button",
  "props": {
    "disabled": { "type": "JSExpression", "value": "this.state.count > 9" },
    "onClick": { "type": "JSFunction", "value": "function () { this.add() }" }
  }
}
```

循环里还可以用 `item` 和 `index`，写成 `this.item` 也一样，名字由 `loopArgs` 决定：

```json
{
  "componentName": "Tag",
  "loop": { "type": "JSExpression", "value": "this.state.list" },
  "loopArgs": ["item", "index"],
  "children": { "type": "JSExpression", "value": "item.name" }
}
```

::: warning
表达式用 `new Function` 执行。内容安全策略禁止 `unsafe-eval` 的网站不能用渲染器，可以改用[出码](/run/codegen)。
:::

## 工具函数和常量

放在项目 schema 的 `utils` 和 `constants` 里，在插件里用 `project.set()` 写入：

```ts
project.set('constants', { pageSize: 20 })
project.set('utils', [
  {
    name: 'track',
    type: 'function',
    content: {
      type: 'JSFunction',
      value: 'function (name) { console.log(name) }',
    },
  },
])
```

之后页面里可以用 `this.constants.pageSize` 和 `this.utils.track('home')`。
