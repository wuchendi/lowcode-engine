# 数据源的配置

页面的 `dataSource`。怎样在设计器里新建见[数据源面板](/guide/data-source)，怎样在代码里调用见[数据源](/page-code/data-source)，这里是保存的格式。

```json
{
  "dataSource": {
    "list": [
      {
        "id": "users",
        "type": "fetch",
        "isInit": true,
        "options": { "uri": "/api/users", "method": "GET" },
        "dataHandler": {
          "type": "JSFunction",
          "value": "function (response) { return response.data.list }"
        }
      }
    ]
  }
}
```

## dataSource

<!-- members: InterpretDataSource -->

| 成员          | 说明                                         |
| ------------- | -------------------------------------------- |
| `list`        | 数据源的列表                                 |
| `dataHandler` | 默认的 `dataHandler`，给没有自己写的数据源用 |

## 列表里的一项

<!-- members: InterpretDataSourceConfig -->

| 成员             | 说明                                                                                                        |
| ---------------- | ----------------------------------------------------------------------------------------------------------- |
| `id`             | 名字。结果写进 `this.state` 的同名字段，页面里不能重复                                                      |
| `type`           | 请求方式，默认 `fetch`，另有 `jsonp`。其他名字要提供[自己的请求方式](/page-code/data-source#自己的请求方式) |
| `isInit`         | 页面显示时自动请求                                                                                          |
| `isSync`         | 自动请求时排队，见[下面](#请求的顺序)                                                                       |
| `options`        | [请求选项](#options)                                                                                        |
| `shouldFetch`    | 返回 `false` 就不请求                                                                                       |
| `willFetch`      | 请求之前修改选项，返回新的选项，可以是异步的                                                                |
| `requestHandler` | 只用于这个数据源的请求函数，优先于 `type`                                                                   |
| `dataHandler`    | 从响应里取出数据，可以是异步的。不写时取响应的 `data`                                                       |
| `errorHandler`   | 请求失败时调用，参数是错误。错误仍然会抛给调用者                                                            |

`dataHandler` 返回 `undefined` 时，`this.state` 里原来的数据不变。

## options

每一项都可以写表达式，每次请求时重新计算。

| 字段      | 说明                                                                     |
| --------- | ------------------------------------------------------------------------ |
| `uri`     | 地址                                                                     |
| `method`  | 默认 `GET`                                                               |
| `params`  | 参数。拼进地址时，空字符串、`null` 和 `undefined` 会去掉                 |
| `headers` | 请求头                                                                   |
| `timeout` | 毫秒                                                                     |
| `isCors`  | 面板里“是否支持跨域”的值，内置的请求不读取。能不能跨域由接口的响应头决定 |

写了其他字段，会原样传给请求函数。内置的 `fetch` 还认识 `credentials`、`mode`、`cache` 这些[标准选项](https://developer.mozilla.org/zh-CN/docs/Web/API/RequestInit)，以及 `responseType`（`json`、`text`、`blob`、`arrayBuffer`、`formData`）。

## 请求的顺序

页面显示时，设置了 `isInit` 的数据源会自动请求：

- 没有 `isSync` 的同时发出；
- 有 `isSync` 的按列表的顺序，前一个结束，后一个才开始。

第二个请求要用第一个的结果时，两个都设置 `isSync`，然后在第二个的 `params` 里写 `this.state.第一个的id`。

一个失败不影响其他的。
