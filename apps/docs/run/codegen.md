# 出码

把项目 schema 生成成一个 Vite 项目：Vue 2.7、Vue 3 或 React。生成的代码不依赖引擎和渲染器，可以当普通项目维护。

三种用法：设计器里的“出码”按钮、命令行、在代码里调用。

## 在设计器里

```ts
import CodeGenerator from '@cdlab996/lowcode-plugin-code-generator'

CodeGenerator.with({ framework: 'react' })
CodeGenerator.with({ framework: 'vue', vue: 3, name: 'my-app' })
```

## 命令行

```bash
npx -p @cdlab996/lowcode-code-generator lowcode-codegen schema.json \
  --framework vue --vue 3 \
  --assets https://example.com/materials/assets.json \
  --out my-app
```

| 参数             | 说明                                                     |
| ---------------- | -------------------------------------------------------- |
| `--framework`    | `vue` 或 `react`                                         |
| `--vue`          | `2` 或 `3`                                               |
| `--assets`       | 物料的 `assets.json`，文件或地址；组件的 `import` 从它来 |
| `--base`         | `assets.json` 是本地文件而里面是相对地址时，指定前缀     |
| `--out`、`--zip` | 输出目录，或一个 zip 文件                                |
| `--name`         | 包名，默认 `lowcode-app`                                 |
| `--no-format`    | 不用 prettier 格式化                                     |

输出目录必须是空的。

## 在代码里

<<< @/snippets/run/codegen.ts

浏览器和 Node 里都能用。

## 生成了什么

```text
src/
├─ pages/          每个页面一个文件
├─ components/     低代码组件
├─ lowcode/        数据源、多语言和工具函数，用到才有
├─ router.js       多个页面时
└─ main.js
```

源码面板里写的代码会原样带过去，Vue 是 `setup()`，React 是函数组件。组件从原来的组件库导入，如 `antd`、`element-plus`。

多个页面时用 hash 路由。

## 不能原样导出的

它们会出现在警告里，需要自己处理：

- 物料里没有来源信息的组件，不会生成 `import`；
- `v-loading` 以外的自定义指令，要在 `main.js` 里注册；
- 写成相对地址的数据源，出码后相对的是生成的应用；
- React 不生成 schema 里的 `computed` 和 `watch`；
- React 里，方法内层的普通函数中的 `this` 不转换，也没有警告，要写成箭头函数。

出码是单向的：改了生成的代码，不能再导回设计器。
