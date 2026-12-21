# 第一个物料

**物料**是一个组件库，加上每个组件的一份描述。设计器靠描述知道组件叫什么、有哪些属性、能放在哪里。

## 创建

```bash
pnpm create @cdlab996/lowcode my-materials --vue 3   # 或 --vue 2
cd my-materials
pnpm install
pnpm dev
```

`pnpm dev` 监听改动并重新构建，在 `http://127.0.0.1:9000` 提供构建结果。

## 在设计器里使用

打开[设计器](https://lowcode-engine.pages.dev/?runtime=vue3)，在“物料”面板里填 `http://127.0.0.1:9000/assets.json`。示例组件会出现在组件库里，可以拖进画布。

线上的设计器访问本机地址，Chrome 会先询问是否允许访问本地网络，要选允许。拒绝过的话，在地址栏左边的网站设置里改回来。

改了代码之后刷新设计器，就能看到新的版本。

## 项目里有什么

```text
src/
├─ index.ts              导出所有组件
└─ x-button/
   ├─ x-button.vue       组件
   └─ meta.ts            组件描述
vite.config.ts
```

`src` 下所有的 `meta.*` 和 `*.meta.*` 都会被收集，不用登记。加一个组件要做两件事：在 `index.ts` 里导出它，在旁边写一份 [`meta.ts`](/materials/meta)。

导出的名字要和描述里的 `componentName` 一致。

## React 物料

脚手架只有 Vue 模板，构建器同样支持 React。新建一个 Vite 项目，安装 `@cdlab996/lowcode-material-builder`，写法相同：

```ts
// vite.config.ts
import { lowcodeMaterial } from '@cdlab996/lowcode-material-builder'
import { defineConfig } from 'vite'

export default defineConfig({ plugins: [lowcodeMaterial()] })
```

然后用 `lowcode-material dev` 和 `lowcode-material build`。仓库里的 [antd 物料](https://github.com/wuchendi/lowcode-engine/tree/main/packages/materials/antd)是一个完整的例子。

## 发布

`pnpm build` 之后，把 `dist` 放到任意静态服务上，填它的 `assets.json` 地址。设计器和物料不在同一个域名时，服务要允许跨域。放到 CDN 上的做法见[构建器](/materials/builder)。
