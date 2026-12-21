# 画布和节点

## 画布

<<< @/snippets/extend/canvas.ts#canvas{ts}

`setOptions()` 在画布出现之前也能调用。`onReady()` 在每次重新加载后都会再调用。

常用的还有 `canvas.rerender()`、`canvas.scrollToNode(node)`、`canvas.window` 和 `canvas.document`。

## 页面和节点

`project.currentDocument` 是当前页面。页面上每个组件对应一个节点：

```ts
const doc = project.currentDocument
const node = doc?.selection.getNodes()[0]

node?.componentName
node?.getPropValue('size')
node?.setPropValue('size', 'large')
node?.setPropValue('items.0.label', '第一项') // 路径
node?.remove()

const child = doc?.createNode({ componentName: 'Button' })
if (child) node?.children?.insert(child, 0)
```

改节点会自动记进撤销历史，画布也会跟着更新。

监听页面的变化：

```ts
doc?.onChangeSelection((ids) => {}) // 选中的节点变了
doc?.onChangeNodeProp(({ node, key, newValue }) => {}) // 属性变了
doc?.onAddNode((node) => {})
doc?.onRemoveNode((node) => {})
project.onChangeDocument((doc) => {}) // 切换了页面
```

它们都返回取消监听的函数。只是为了显示时，用 [`observer`](/extend/plugins#读取模型) 更简单。

读写 schema：

```ts
project.exportSchema(TransformStage.Save) // 整个项目
project.importSchema(schema)
doc?.exportSchema(TransformStage.Save) // 一个页面
```

`TransformStage` 从 `@cdlab996/lowcode-types` 导入。要保存的内容用 `Save`。

## 批量修改

<<< @/snippets/extend/canvas.ts#nodes{ts}

## 节点的操作和右键菜单

选中节点时，工具条上有复制、删除等操作；开启 `enableContextMenu` 后，右键有菜单。两者都能改：

<<< @/snippets/extend/canvas.ts#menu{ts}

自带的操作有 `copy`、`remove`、`hide`（弹窗）、`lock` 和 `unlock`。

只想限制某个组件，不用写插件，在它的描述里写 [`disableBehaviors`](/materials/meta#放置规则)。

`remove…` 和 `modify…` 也返回一个函数，调用后恢复原样。

全部成员见 [DocumentModel](/api/document) 和 [DocumentNode](/api/node)。
