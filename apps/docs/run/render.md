# 预览和渲染

渲染器把 schema 变成真正的页面，不需要引擎，也不需要设计器。

## 渲染整个项目

`createApp` 加载物料、准备工具函数和低代码组件，再显示一个页面：

<<< @/snippets/run/react.ts

Vue 换成 `@cdlab996/lowcode-vue3/runtime` 或 `@cdlab996/lowcode-vue2/runtime` 的 `appAdapter`，用法相同。

| 选项              | 说明                                                                        |
| ----------------- | --------------------------------------------------------------------------- |
| `schema`          | 项目 schema                                                                 |
| `packages`        | 物料包，就是[资产包](/materials/assets)里的 `packages`                      |
| `locale`          | 语言，默认 `zh-CN`                                                          |
| `requestHandlers` | 按数据源类型替换请求方式，见[数据源](/page-code/data-source#自己的请求方式) |

返回的 `app` 有 `pages`、`mount(el, { page })`、`setPage()`、`setLocale()` 和 `unmount()`。它不带路由，页面切换由你的路由调用 `setPage()`。

物料是浏览器脚本，从页面的全局变量读取框架。渲染前要保证 `window.React`、`window.ReactDOM` 和 `window._`（lodash）存在，Vue 则是 `window.Vue`，并且渲染器和物料用的是同一份。

## 只渲染一个页面

已经有自己的组件，或者要把一块 schema 放进现有页面里，直接用 `Renderer`：

::: code-group

```tsx [React]
import { Renderer } from '@cdlab996/lowcode-react'

const app = { locale: () => 'zh-CN', messages, utils, constants }

<Renderer schema={page} components={{ Button, Card }} app={app} />
```

<<< @/snippets/run/vue.ts [Vue]

:::

`components` 是组件名到组件的对应关系，可以用自己的组件，不一定来自物料。

## 限制

schema 里的表达式和函数用 `new Function` 执行：

- 内容安全策略禁止 `unsafe-eval` 的网站用不了；
- 能编辑 schema 的人就能在页面里执行代码。不要渲染来源不可信的 schema。

这两点不能接受时，用[出码](/run/codegen)。
