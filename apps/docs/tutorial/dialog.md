# 新增成员：弹窗、表单和校验

做一个成员列表，点“新增成员”打开弹窗，填写表单，校验通过后加进列表。

![校验没有通过的弹窗](/guide/dialog-validate.png)

会用到：弹窗的显示和隐藏、表单校验、用 `refId` 调用组件的方法。下面以 React 画布的 Ant Design 组件为例。

## 1. 准备页面

新建页面 `/members`，拖入一个按钮，再在它下面拖入一个表格。

按钮的文字要在 Schema 面板里改：点左侧栏底部的 `⋯`，找到 `"按钮"`，改成 `"新增成员"`，点“保存 Schema”并确认。

![修改按钮的文字](/guide/dialog-schema.png)

## 2. 写页面代码

打开源码面板，换成下面的代码并保存：

<<< @/snippets/page-code/react-dialog.js

- `open` 决定弹窗是否显示，`users` 是成员列表。
- `$('userForm')` 取到名为 `userForm` 的组件实例，名字在第 5 步设置。`submit()` 和 `resetFields()` 是 antd 表单自己的方法。
- `onFinish(values)` 由表单在校验通过之后调用，`values` 是填写的内容，如 `{ name, email }`。

## 3. 连接按钮和表格

- 选中按钮，“事件”里把 `onClick` 绑定到 `openDialog`。
- 选中表格，“数据数组”绑定到 `this.state.users`。第二列的标题改成“邮箱”，数据字段改成 `email`。

## 4. 放入弹窗

从组件库拖一个“对话框”到画布的**空白处**。

::: warning 不要放到表格上
表格是容器，松开时鼠标在表格上，弹窗就会成为表格的子节点，不会显示。放错了按 `Ctrl+Z` 撤销。
:::

弹窗默认是关闭的，画布上看不到它，但在大纲树的“模态视图层”里可以选中：

![大纲树里的对话框](/guide/dialog-outline.png)

选中它之后：

1. “标题”改成“新增成员”。
2. 打开“对话框是否可见”。弹窗会显示在画布上，方便编辑。

![打开的弹窗](/guide/dialog-visible.png)

## 5. 搭表单

把“表单”拖进弹窗里灰色的区域。它自带一个表单项和一个输入框。

选中**表单**（点不到时，用设置面板顶部的路径，或者大纲树）：

- “高级”里的 `refId` 填 `userForm`。
- “事件”里把 `onFinish` 绑定到同名的方法 `onFinish`。

![设置 refId](/guide/dialog-ref.png)

选中**表单项**，设置三个属性：

- “label 标签的文本”：`姓名`
- “字段名”：`name`。提交时 `values` 里就用这个名字。
- “校验规则”：点“添加一项”，打开“是否必填”，错误信息填“请输入姓名”。

![校验规则](/guide/dialog-rules.png)

第二个字段不用重新设置：点选中框工具栏上的“复制”，把复制出来的那一项改成标签 `邮箱`、字段名 `email`、错误信息“请输入邮箱”。点规则左边的铅笔，还可以把类型设为 `email`，检查格式。

![两个表单项](/guide/dialog-items.png)

## 6. 连接弹窗

选中对话框：

1. “对话框是否可见”点 `fx`，绑定到 `this.state.open`。弹窗会从画布上消失，因为 `open` 的初始值是 `false`。
2. “事件”里把 `onOk` 绑定到 `submit`，`onCancel` 绑定到 `closeDialog`。

![弹窗的事件](/guide/dialog-events.png)

::: tip 之后还想修改弹窗
在画布里点“新增成员”按钮，弹窗就会打开。或者在大纲树里选中它，直接改属性。
:::

## 7. 预览

点“预览”，再点“新增成员”：

- 什么都不填，点 OK，两个字段下面显示错误，弹窗不关闭；
- 填好再点 OK，弹窗关闭，新成员出现在列表里。

![添加成功](/guide/dialog-done.png)

## 数据是怎么走的

```text
点 OK ──▶ submit() ──▶ 表单校验 ──▶ 不通过：显示错误
                          │
                          └─ 通过：onFinish(values) ──▶ 更新 users，关闭弹窗
```

校验由表单组件负责，页面代码只处理通过之后的事。换成提交到接口时，也是修改 `onFinish`：

```js
async function onFinish(values) {
  await dataSourceMap.createUser.load(values)
  await dataSourceMap.users.load()
  setState({ open: false })
}
```

其中 `createUser` 是一个关闭了自动请求、方法为 `POST` 的[数据源](/guide/data-source)。
