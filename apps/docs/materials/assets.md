# 资产包 assets.json

资产包告诉设计器从哪里加载组件库和组件描述。用构建器时它是自动生成的，这一页说明里面是什么。

```json
{
  "version": "1.0.0",
  "packages": [
    {
      "package": "my-materials",
      "version": "1.0.0",
      "library": "MyMaterials",
      "urls": ["./index.js", "./index.css"]
    }
  ],
  "components": [
    {
      "exportName": "MyMaterialsMeta",
      "url": "./meta.js",
      "package": { "npm": "my-materials" }
    }
  ],
  "sort": {
    "groupList": ["我的组件"],
    "categoryList": ["基础", "表单"]
  }
}
```

## packages

| 字段      | 说明                                      |
| --------- | ----------------------------------------- |
| `package` | 包名，组件描述里的 `npm.package` 靠它对上 |
| `version` | 版本                                      |
| `library` | 脚本加载后，组件库在 `window` 上的名字    |
| `urls`    | 要加载的 js 和 css                        |
| `codegen` | 出码时怎么写 `import`，构建器生成         |

`library` 写错时，组件库面板看起来正常，拖进画布却什么都不显示。

## components

两种写法可以混用：

- 直接写[组件描述](/materials/meta)；
- 写 `{ exportName, url }`，加载脚本后从 `window[exportName]` 读取一批描述。

## sort

组件库面板的标签页和分类的顺序，对应描述里的 `group` 和 `category`。自己调用 `material.setAssets()` 时不能省，否则面板是空的。

## 相对地址

在“物料”面板里添加时，相对地址以 `assets.json` 的位置为准。自己调用 `material.setAssets()` 时没有这个位置，要写成完整的路径，例如 `/runtime/my-materials/index.js`。

## 完整的定义

[AssetsJson](/reference/type/interfaces/AssetsJson) 和 [Package](/reference/type/type-aliases/Package)。
