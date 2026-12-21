# 项目存储

引擎只管一份 schema，页面管理、保存、导入导出和预览由 `@cdlab996/lowcode-plugin-project` 提供。

```ts
import { createProjectPlugins } from '@cdlab996/lowcode-plugin-project'

const project = createProjectPlugins({
  runtime: 'react', // 'vue2' | 'vue3'
  assets,
  sample: { roots: [page] },
  storage,
})

const engine = createEngine({
  container,
  config: { simulatorUrl },
  plugins: [
    project.init,
    project.pages,
    project.lowCodeComponents,
    project.blocks,
    project.materials,
    project.canvasLocale,
    project.actions,
  ],
})
```

`init` 要放在第一个，它加载物料和已保存的项目。其余的按需要选，顺序就是按钮出现的顺序。

`sample` 是没有保存过项目时显示的内容。

## 保存到自己的后端

默认存在 `localStorage`。换成接口，实现三个方法：

<<< @/snippets/run/storage.ts

保存的内容：

| 字段        | 说明                         |
| ----------- | ---------------------------- |
| `schema`    | 整个项目的 schema            |
| `packages`  | 用到的物料包，预览时按它加载 |
| `materials` | 在“物料”面板里添加的地址     |

代码里触发保存用 `project.save(engine)`。

## 预览

预览按钮打开 `preview.html?page=<页面>&locale=<语言>`，这个页面由你提供。它从同一个 `storage` 读取项目，再[渲染](/run/render)出来。

`@cdlab996/lowcode-plugin-project/runtime` 导出了预览页要用的函数，不会带上引擎和 antd：`createLocalProjectStorage`、`findPage`、`renderPreviewNav`。

完整的例子见 [`apps/designer/src/preview/react.ts`](https://github.com/wuchendi/lowcode-engine/blob/main/apps/designer/src/preview/react.ts)。

## 不用这个插件

自己处理也可以，只需要这几个接口：

```ts
await engine.material.setAssets(assets)
engine.project.importSchema(schema)
const saved = engine.project.exportSchema(TransformStage.Save)
```
