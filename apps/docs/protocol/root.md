# 页面和低代码组件

`componentsTree` 里的每一项是一个根节点。它本身也是[节点](./node)，另外带着状态、方法、数据源和样式。

`componentName` 决定它是什么：

| `componentName` | 是什么                     | `fileName` 的作用                               |
| --------------- | -------------------------- | ----------------------------------------------- |
| `Page`          | 页面                       | 路由，如 `/users`。预览和出码按它找到页面       |
| `Component`     | 低代码组件，可以放进页面里 | 组件名，如 `UserName`。其他页面用这个名字引用它 |
| `Block`         | 区块，和页面一样显示       | 文件名                                          |

## ContainerSchema

节点已有的字段见[节点](./node)，这里是根节点另外的：

<!-- members: ContainerSchema -->

| 成员           | 说明                                               |
| -------------- | -------------------------------------------------- |
| `fileName`     | 路由或组件名，见上表。不能和其他根节点重复         |
| `state`        | 状态的初始值，用 `this.state` 读取。可以写表达式   |
| `methods`      | 方法，用 `this.方法名()` 调用                      |
| `computed`     | 由状态算出来的值，用 `this.名字` 读取，不加括号    |
| `watch`        | 监听，见[下面](#watch)                             |
| `lifeCycles`   | [生命周期](#生命周期)                              |
| `dataSource`   | [数据源](./data-source)                            |
| `css`          | 样式，页面显示时加进文档，离开时移除               |
| `meta`         | 其他信息，见[下面](#meta)                          |
| `defaultProps` | 低代码组件属性的默认值。只保存，渲染和出码都不读取 |

`methods`、`computed` 的名字不要和 [`this` 上已有的](/page-code/this)相同，例如 `state`、`props`、`utils`。

## 创建的顺序

显示一个页面时，依次是：

1. 准备 `methods`；
2. 计算 `state` 的初始值，这时已经可以调用方法；
3. 准备 `computed` 和数据源；
4. 加入 `css`；
5. 执行 `constructor`；
6. 开始 `watch`；
7. 请求设置了 `isInit` 的数据源；
8. 界面显示之后，执行 `componentDidMount`。

所以 `constructor` 里可以修改状态和调用方法，但还没有界面，`this.$()` 取不到组件。

## 生命周期

`lifeCycles` 只认这五个名字，三种画布都一样：

| 名字                   | 什么时候执行                 |
| ---------------------- | ---------------------------- |
| `constructor`          | 界面显示之前                 |
| `componentDidMount`    | 第一次显示之后               |
| `componentDidUpdate`   | 重新渲染之后                 |
| `componentWillUnmount` | 离开页面之前                 |
| `componentDidCatch`    | 某个组件出错之后，参数是错误 |

在 `componentDidUpdate` 里修改状态要加条件，否则会一直循环。

## watch

```json
{
  "watch": [
    {
      "source": {
        "type": "JSFunction",
        "value": "function () { return this.state.keyword }"
      },
      "handler": {
        "type": "JSFunction",
        "value": "function (value, oldValue) { this.search(value) }"
      },
      "immediate": false,
      "deep": false
    }
  ]
}
```

`source` 返回要监听的值，变化之后执行 `handler`。`immediate` 是一开始就执行一次，`deep` 是对象内部变化时也执行。

::: warning 出码成 React 时没有 computed 和 watch
三种画布和渲染器都支持它们，Vue 出码也支持。React 出码会跳过，并在警告里列出来。
:::

## meta

引擎和插件往 `meta` 里写两个字段：

**`originCode`** 是源码面板里的代码。面板保存时，会从它解析出 `state`、`methods`、`computed`、`watch` 和 `lifeCycles`。画布和渲染器只读解析的结果，出码则优先用 `originCode`。

::: warning 自己修改 state 或 methods 时
`originCode` 还在的话，源码面板显示的仍然是旧代码，出码的结果也是旧的，再点一次保存就会覆盖你的修改。用程序改这些字段时，同时删掉 `meta.originCode`，面板会按新的内容重新生成代码。
:::

**`props`** 是低代码组件接收的属性名：

```json
{ "meta": { "props": ["name", "avatar"] } }
```

Vue 只会接收写在这里的属性。
