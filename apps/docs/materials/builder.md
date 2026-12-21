# 构建器

`@cdlab996/lowcode-material-builder` 用 Vite 构建物料，Vue 2.7、Vue 3 和 React 都支持。

```bash
lowcode-material build [--clean] [--mode <mode>]
lowcode-material dev [--host <host>] [--port <port>]
```

`dev` 默认在 `127.0.0.1:9000`，并允许跨域。

## 配置

写在 `vite.config.ts` 里，其他 Vite 插件照常使用：

<<< @/snippets/materials/vite.config.ts

| 选项                   | 说明                                              |
| ---------------------- | ------------------------------------------------- |
| `entry`                | 入口，默认 `src/index.ts`                         |
| `metaDir`              | 在哪里找组件描述，默认是入口所在的目录            |
| `library`              | 在 `window` 上的名字，默认由包名转成大驼峰        |
| `externals`            | 从页面全局变量读取的模块，如 `{ dayjs: 'dayjs' }` |
| `assetsConfig.baseUrl` | `assets.json` 里地址的前缀                        |

`vue`、`react`、`react-dom` 已经是外部模块，不会打进去。

不写 `baseUrl` 时，`assets.json` 里是相对地址，`dist` 放到哪里都能用。写了就指向发布后的包，`{name}` 和 `{version}` 会被替换。

## 产物

| 文件           | 内容                                          |
| -------------- | --------------------------------------------- |
| `index.js`     | 组件库，挂在 `window[library]`                |
| `index.css`    | 样式                                          |
| `meta.js`      | 所有组件描述，挂在 `window[library + 'Meta']` |
| `assets.json`  | [资产包](/materials/assets)                   |
| `screenshots/` | 组件缩略图                                    |

每个 js 和 json 还有一份压缩过的 `.min` 版本。

## 缩略图

放在 `screenshots/` 目录里，在描述中用相对地址：

```ts
snippets: [{ title: '按钮', screenshot: './screenshots/button.webp', schema }]
```

## 重新导出第三方组件库

入口直接重新导出时，构建器会记下每个组件的来源，出码时就会从原来的包导入：

```ts
export { Button as VanButton } from 'vant'
import 'vant/lib/index.css'
```

生成的代码是 `import { Button } from 'vant'`，而不是依赖你的物料包。

自己写的一个组件代表很多导出时，例如用 `type` 选图标的 `Icon`，在入口旁边放一个 `codegen.json`：

```json
{
  "Icon": {
    "package": "some-icons",
    "exportProp": "type",
    "exportNames": ["Moon", "Star"]
  }
}
```

`<Icon type="Star" />` 出码后就是从 `some-icons` 导入的 `<Star />`。

## 指令

组件库带的 Vue 指令从入口导出，画布和预览会注册：

```ts
import { vLoading } from 'element-plus'

export const directives = { loading: vLoading } // v-loading
```
