# 搭建自己的设计器

把引擎放进自己的页面：从空目录开始，做出一个能拖 Ant Design 组件的设计器。

![做好的设计器：左侧组件库，右侧是选中按钮的属性](/quick-start.png)

还没用过设计器的话，先[做第一个页面](/start/first-page)。

## 设计器由什么组成

| 部分   | 作用                                   | 这一页用的                                                    |
| ------ | -------------------------------------- | ------------------------------------------------------------- |
| 引擎   | 管理页面数据、历史记录、工作台和插件   | `@cdlab996/lowcode-engine`                                    |
| 画布   | 在 iframe 里用真实组件渲染页面         | `@cdlab996/lowcode-react`                                     |
| 物料   | 可以拖的组件，以及它们有哪些属性       | `@cdlab996/lowcode-materials-antd`                            |
| 设置器 | 属性的编辑控件：输入框、开关、颜色选择 | `@cdlab996/lowcode-setters`                                   |
| 插件   | 面板和按钮                             | 组件库 `plugin-components-pane`、撤销重做 `plugin-essentials` |

引擎自己没有组件库面板，也不认识任何组件，这些都要装进去。

![各部分的关系](/architecture.svg)

## 创建项目

需要 Node 24.15 或更新的版本。新建一个目录，放入 `package.json`，然后执行 `npm install`：

<<< @/snippets/quick-start/package.json

## 准备运行时文件

引擎、React、antd 和画布的脚本由页面直接加载，不打进你的包：画布在 iframe 里，要和设计器用同一批文件；React 19 也不再提供浏览器脚本，由引擎包构建。

下面的脚本把它们复制到 `public/runtime`：

::: code-group

<<< @/snippets/quick-start/copy-runtime.mjs

<<< @/snippets/quick-start/index.html

<<< @/snippets/quick-start/vite.config.ts

:::

`vite.config.ts` 里的 `globals()` 让 `import React from 'react'` 这样的导入读取页面上的全局变量。没有它，插件会用到第二份 React，报 hook 错误。

## 创建引擎

::: code-group

<<< @/snippets/quick-start/src/main.ts

<<< @/snippets/quick-start/src/assets.ts

<<< @/snippets/quick-start/src/page.ts

:::

`main.ts` 创建引擎，`assets.ts` 说明有哪些组件、从哪里加载，`page.ts` 是打开时显示的页面。

- `container` 要有高度，否则画布不可见。
- `simulatorUrl` 是画布的渲染器，必填。
- 物料在插件里加载，不要放在 `createEngine()` 和 `start()` 之间。

## 运行

```bash
node copy-runtime.mjs   # 依赖升级后重新执行
npm run dev             # 监听改动，重新构建
npm run preview         # 另开一个终端，提供页面
```

打开终端里显示的地址，检查三件事：

1. 画布里有一个按钮，点击后计数加一；
2. 选中按钮，右侧出现它的属性；
3. 打开左侧的组件库，能把组件拖进画布。

::: warning 不能用 Vite 的开发服务器
`globals()` 提供的是 CommonJS 模块，构建时会转换，直接运行 `vite` 时不会，页面会报“does not provide an export”。所以这里用的是监听构建。
:::

## 没有按预期显示

| 现象                             | 原因                                                |
| -------------------------------- | --------------------------------------------------- |
| 页面是空白的，没有报错           | `container` 没有高度                                |
| 画布一直空着                     | `simulatorUrl` 的文件没有加载到，在网络面板里看 404 |
| `Invalid hook call`              | 构建配置里没有 `globals()`，页面上有两份 React      |
| `does not provide an export`     | 直接运行了 `vite`，要用监听构建                     |
| 组件库面板是空的                 | 资产包里没有写 `sort`                               |
| 选中组件后，属性没有可编辑的控件 | 没有注册 `SettersPlugin`                            |

## 接下来

- 加上页面管理、保存、预览这些功能：[项目存储](/run/project)。
- 加自己的面板和按钮：[插件](/extend/plugins)。
- 接入自己的组件：[第一个物料](/materials/first-material)。
- 完整的例子：仓库里的 [`apps/designer`](https://github.com/wuchendi/lowcode-engine/tree/main/apps/designer)，线上设计器就是它。

## 换成 Vue 画布

以 Vue 3 为例：

1. 依赖里把 `@cdlab996/lowcode-react` 和 antd 物料换成 `@cdlab996/lowcode-vue3`、`vue` 和 Vue 3 的物料，例如 `@cdlab996/lowcode-materials-element-plus`。
2. 复制 `vue/dist/vue.runtime.global.js`、`lowcode-vue3/dist/simulator.umd.js` 和 `lowcode-vue3/dist/simulator.css`，`simulatorUrl` 指向后两个。
3. 在 `start()` 之前告诉画布 Vue 在哪里：

```ts
import { setupDesignerEnvironment } from '@cdlab996/lowcode-vue3/designer'

setupDesignerEnvironment(engine.canvas, { vue: '/runtime/vue.js' })
await engine.start()
```

设计器本身仍然是 React 写的，所以 React 和 antd 的脚本还要留着。Vue 2.7 换成 `@cdlab996/lowcode-vue2` 和 `vue@2.7` 的 `dist/vue.runtime.js`，步骤相同。
