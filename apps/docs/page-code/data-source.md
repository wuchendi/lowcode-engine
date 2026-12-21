# 数据源

在“数据源”面板里新建。类型可以选 `fetch` 或 `jsonp`，ID 决定结果放在哪里：ID 是 `users`，结果就在 `this.state.users`。

开启“是否自动请求”的，页面加载时请求；其他的自己调用：

::: code-group

<<< @/snippets/page-code/vue-data-source.js [Vue]

<<< @/snippets/page-code/react-data-source.js [React]

:::

## load()

```js
const users = await this.dataSourceMap.users.load({ keyword: 'a' })
```

- 传入的参数和面板里配置的参数合并。
- 结果写进 `this.state.users`，同时作为返回值。
- 请求失败时会抛出错误，要自己 `catch`，或者配置 `errorHandler`。

加载状态也在数据源上：`this.dataSourceMap.users.loading`、`.data`、`.error`、`.status`。

`this.reloadDataSource()` 重新加载所有自动请求的数据源。

## 处理函数

一次请求按这个顺序经过它们，都是可选的：

| 函数                    | 作用                               |
| ----------------------- | ---------------------------------- |
| `shouldFetch`           | 返回 `false` 就不请求              |
| `willFetch(options)`    | 返回修改后的请求选项，例如加请求头 |
| `dataHandler(response)` | 从响应里取出要保存的数据           |
| `errorHandler(error)`   | 请求失败时调用                     |

内置的 `fetch` 返回 `{ code, data }`，`data` 是响应的 JSON。不写 `dataHandler` 时取的就是 `data`。如果接口自己又包了一层，要再取一次：

```js
function dataHandler(response) {
  return response.data.data // 接口返回 { success, data }
}
```

## 请求选项

| 选项      | 说明                                                      |
| --------- | --------------------------------------------------------- |
| `uri`     | 地址，可以绑定表达式                                      |
| `method`  | 默认 `GET`                                                |
| `params`  | `GET`、`DELETE`、`OPTIONS` 时拼进地址，其他方法时是请求体 |
| `headers` | 请求头，`Content-Type` 决定请求体的格式                   |
| `timeout` | 毫秒，默认不限制                                          |

JSONP 默认用 `callback` 作为回调参数名。Vue 画布的面板里可以改“回调参数名”，也可以用“回调函数名”指定固定的函数名，静态的 mock 文件需要后者。

## 自己的请求方式

想让所有请求走自己的封装，例如统一带上登录信息，就按类型提供处理函数。返回值会交给 `dataHandler`，所以也要放在 `data` 里：

```ts
const requestHandlers = {
  fetch: async (options) => ({ data: await myRequest(options) }),
}
```

渲染时传给 `createApp` 的 `requestHandlers`。设计器里传给 `createEngine` 的 `config.requestHandlersMap`，画布会用它。
