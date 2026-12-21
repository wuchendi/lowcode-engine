# 用户列表：请求、表格和搜索

从空页面做一个用户列表：打开时请求接口，用表格显示，输入姓名可以过滤。

![完成后的页面](/guide/table-preview.png)

会用到：数据源、页面代码、变量绑定、事件绑定。大约需要 10 分钟，在[线上设计器](https://lowcode-engine.pages.dev/?runtime=react)里就能完成。

## 1. 新建页面

打开左侧的“页面”面板，点“新建页面”，填 `/users`，点“确定”。

![新建页面](/guide/table-page.png)

## 2. 拖入组件

打开“组件库”，搜索“输入框”，拖到画布上。再搜索“表格”，拖到输入框的下面。

![输入框和表格](/guide/table-drag.png)

表格自带两列和两行示例数据，后面会换掉。

## 3. 请求数据

打开“数据源”面板，点“新建”，选 `fetch`，填写：

- 数据源 ID：`users`
- 请求地址：`https://jsonplaceholder.typicode.com/users`，一个公开的测试接口

其他保持默认，“是否自动请求”是打开的。点右上角的“创建”。

![配置数据源](/guide/table-data-source.png)

页面加载时会请求这个地址，结果放进 `this.state.users`。

## 4. 写页面代码

打开“源码面板”，把内容换成下面的代码，点“保存”：

::: code-group

<<< @/snippets/page-code/react-users.js [React]

<<< @/snippets/page-code/vue-users.js [Vue]

:::

![源码面板](/guide/table-code.png)

- `keyword` 保存输入的内容。
- `visibleUsers()` 返回表格要显示的行。请求返回之前 `state.users` 还不存在，所以写了 `|| []`。
- 过滤放在方法里，不修改 `state.users`，清空关键字就能恢复全部数据。

## 5. 把数据显示到表格里

选中表格，找到“数据数组”，点右边的 `fx`，填入：

```js
this.visibleUsers()
```

![绑定表格的数据](/guide/table-bind.png)

点“确定”，画布里的表格马上换成接口返回的用户。

再改列。在“表格列的配置描述”里：

1. 第二列的标题改成“邮箱”，数据字段改成 `email`。
2. 点“添加一项”，标题填“网站”，数据字段填 `website`。

![设置列](/guide/table-columns.png)

“数据字段”对应每一行数据里的字段名。

请求要花一点时间，这段时间里让表格显示加载状态：找到“页面是否加载中”，点 `fx`，填入：

```js
this.dataSourceMap.users.loading
```

## 6. 接上搜索

选中输入框，“输入框内容”绑定到：

```js
this.state.keyword
```

然后打开“事件”，点“组件自带事件”，选 `onChange`，在弹窗里选 `onKeywordChange`：

![绑定输入事件](/guide/table-event.png)

数据的走向是：输入 → `onKeywordChange` 更新 `keyword` → 表格重新调用 `visibleUsers()` → 显示过滤后的行。

::: tip Vue 画布
“输入框内容”是双向绑定的，绑定 `this.state.keyword` 之后不用再绑定 `onChange`。
:::

## 7. 预览

点“预览”，在输入框里输入 `cle`，只剩下姓名里有 “Cle” 的用户。

## 再进一步

**加一个刷新按钮。** 代码里已经有 `refresh`，拖一个按钮进来，把 `onClick` 绑定到它。

**每一行加上编辑和删除。** 表格的操作列、分页和编辑弹窗不用自己从头搭：在“区块”面板里点“增删改查表格”，插入后都能直接用，再[换成自己的数据](/guide/blocks#换成自己的数据)。

**搜索交给后端。** 数据量大时不适合在页面里过滤。给 `load()` 传参数，由接口返回结果：

```js
function search() {
  dataSourceMap.users.load({ keyword: state.keyword })
}
```
