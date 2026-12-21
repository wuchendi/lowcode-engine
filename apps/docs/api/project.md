# 项目

一个引擎有一个项目，项目里有一个或多个页面。

<<< @/snippets/api/project.ts#load{ts}

## Project

### 页面

<!-- members: Project -->

| 成员                    | 说明                                                                                                                               |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `currentDocument`       | 当前打开的[页面](./document)，还没有时是 `null`                                                                                    |
| `documents`             | 所有页面                                                                                                                           |
| `openDocument`          | 打开页面。参数是 `fileName`、页面的 id，或者一份 schema，后者会新建一个页面。字符串找不到时返回 `null`；不传参数时打开一个空白页面 |
| `createDocument`        | 新建页面，不打开。要传 schema，否则内容取自导入时的第一个页面                                                                      |
| `removeDocument`        | 删除页面。删除当前页面之后，要自己打开另一个                                                                                       |
| `getDocumentById`       | 按 id 查找                                                                                                                         |
| `getDocumentByFileName` | 按 `fileName` 查找                                                                                                                 |
| `onChangeDocument`      | 切换页面时调用。已经有打开的页面时，马上先调用一次                                                                                 |
| `onRemoveDocument`      | 删除页面时调用，参数是 `{ id }`                                                                                                    |

### schema

| 成员                 | 说明                                                                                    |
| -------------------- | --------------------------------------------------------------------------------------- |
| `importSchema`       | 替换整个项目，并打开第一个页面。`componentsTree` 里至少要有一个页面                     |
| `exportSchema`       | 导出整个项目，空白页面不在里面。要保存的内容传 `TransformStage.Save`，不传时是 `Render` |
| `get`                | 读取项目的一个字段，如 `utils`、`constants`、`css`、`i18n`、`config`                    |
| `set`                | 写入一个字段，会出现在导出的 schema 里。不进撤销历史。页面和组件列表不能这样改          |
| `addPropsTransducer` | 在某个阶段处理节点的属性，参数是 `(props, node)`，返回新的 `props`                      |

### 批量修改

| 成员          | 说明                                                         |
| ------------- | ------------------------------------------------------------ |
| `transaction` | 执行一个函数，结束后画布重新渲染一次。一次修改很多节点时使用 |

## 阶段

`TransformStage` 从 `@cdlab996/lowcode-types` 导入，说明 schema 用在什么地方：

| 值         | 用途                                                                   |
| ---------- | ---------------------------------------------------------------------- |
| `Save`     | 保存、出码。内容最完整，格式和协议一致                                 |
| `Render`   | 给画布渲染。多了 `docId`，插槽的格式不同，条件也可能被忽略，不要保存它 |
| `Clone`    | 复制节点，没有 id                                                      |
| `Serilize` | 读取属性的值和记录历史时使用                                           |
| `Init`     | 创建节点时，只用于 `addPropsTransducer`                                |
| `Upgrade`  | 创建节点时，在 `Init` 之后，只用于 `addPropsTransducer`                |

例如，保存时去掉空字符串：

<<< @/snippets/api/project.ts#transducer{ts}
