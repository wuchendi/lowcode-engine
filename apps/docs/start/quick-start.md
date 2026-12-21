# 快速开始

这一页从空目录开始，做出一个能拖 Ant Design 组件的设计器。

![做好的设计器：左侧组件库，右侧是选中按钮的属性](/quick-start.png)

只想试用的话，直接打开[线上设计器](https://lowcode-engine.pages.dev/)。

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

- `container` 要有高度，否则画布不可见。
- `simulatorUrl` 是画布的渲染器，必填。
- 物料在插件里加载，不要放在 `createEngine()` 和 `start()` 之间。

## 运行

```bash
node copy-runtime.mjs   # 依赖升级后重新执行
npm run dev             # 监听改动，重新构建
npm run preview         # 另开一个终端，提供页面
```

打开终端里显示的地址，点一下画布里的按钮，右侧会出现它的属性。

::: warning 不能用 Vite 的开发服务器
`globals()` 提供的是 CommonJS 模块，构建时会转换，直接运行 `vite` 时不会，页面会报“does not provide an export”。所以这里用的是监听构建。
:::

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
