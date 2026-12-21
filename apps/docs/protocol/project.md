# 项目

schema 的最外层。用 `project.exportSchema()` 导出，用 `project.importSchema()` 导入，单个字段用 `project.get()` 和 `project.set()` 读写。

## ProjectSchema

<!-- members: ProjectSchema -->

| 成员             | 说明                                                                        |
| ---------------- | --------------------------------------------------------------------------- |
| `version`        | 格式的版本，写 `1.0.0`                                                      |
| `componentsTree` | [页面和低代码组件](./root)，至少要有一个页面                                |
| `componentsMap`  | 用到的组件从哪个包来，见[下面](#componentsmap)。导出时自动生成              |
| `i18n`           | 页面的文案，按语言分组，见[多语言](/page-code/i18n)                         |
| `constants`      | 常量，页面里用 `this.constants` 读取。只能是 JSON，不能写表达式             |
| `utils`          | 工具函数，页面里用 `this.utils` 读取，见[下面](#utils)                      |
| `config`         | 项目配置。引擎只读取 `layout`，它让画布在页面外面套一个组件。其他内容只保存 |
| `id`             | 项目的 id，只保存                                                           |
| `meta`           | 项目的其他信息，只保存                                                      |
| `css`            | 只保存，不会生效。样式写在[页面](./root)的 `css` 里                         |
| `dataSource`     | 只保存，不会请求。数据源写在页面的 `dataSource` 里                          |

“只保存”的字段，导入导出时会保留，但画布、渲染和出码都不读取。可以在自己的平台里使用它们。

## componentsMap

渲染和出码靠它找到组件。每一项是下面两种之一：

- 物料里的组件，写它从哪个包导出；
- `{ "componentName": "UserName", "devMode": "lowCode" }`，不来自物料的，例如低代码组件和原生标签。

引擎导出时，会按页面里实际用到的组件重新生成它。自己手写的 schema 交给渲染器之前，要把它写全。

<!-- members: NpmInfo -->

| 成员            | 说明                                                   |
| --------------- | ------------------------------------------------------ |
| `componentName` | schema 里用的组件名                                    |
| `package`       | 包名，和[资产包](/materials/assets)里的 `package` 一致 |
| `version`       | 版本                                                   |
| `destructuring` | `true` 表示具名导出，`false` 表示默认导出              |
| `exportName`    | 导出的名字，不写时和 `componentName` 相同              |
| `subName`       | 导出里的下一级，如 `Select.Option` 的 `Option`         |
| `main`          | 组件在包里的路径，不读取                               |

## utils

`type` 是 `function` 时，内容是一个函数：

```json
{
  "name": "formatPrice",
  "type": "function",
  "content": {
    "type": "JSFunction",
    "value": "function (value) { return (value / 100).toFixed(2) }"
  }
}
```

`type` 是 `npm` 时，从包里取：

```json
{
  "name": "debounce",
  "type": "npm",
  "content": {
    "package": "lodash",
    "version": "4.17.21",
    "exportName": "debounce",
    "destructuring": true
  }
}
```

渲染时，这个包要在资产包的 `packages` 里，否则 `this.utils.debounce` 是 `undefined`。出码时会写成 `import`，并加进 `package.json` 的依赖。

工具函数里没有页面的 `this`，要用的内容从参数传进去。
