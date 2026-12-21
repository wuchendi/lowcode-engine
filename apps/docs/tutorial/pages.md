# 列表到详情：循环和页面跳转

做两个页面：列表页循环显示文章，点其中一篇，跳到详情页并带上它的 id。

![列表页](/guide/pages-preview.png)

会用到：循环渲染、事件的扩展参数、页面加载时执行代码。下面以 React 画布为例。

## 先了解：跳转由谁负责

引擎只负责渲染一个页面，不带路由。地址长什么样，由页面运行的环境决定：

| 环境         | 地址                                   |
| ------------ | -------------------------------------- |
| 设计器的预览 | `preview.html?page=/detail&id=2`       |
| 出码的项目   | `#/detail?id=2`                        |
| 自己渲染     | 由你的路由决定，跳转后调用 `setPage()` |

所以跳转写在页面代码里。下面的代码同时支持前两种。

## 1. 详情页

新建页面 `/detail`，拖入“排版 Title”和一个按钮。源码面板里写：

<<< @/snippets/page-code/react-detail.js

`useEffect` 在页面显示后执行，从地址里取出 `id`。

把按钮的 `onClick` 绑定到 `back`。然后打开 Schema 面板，改两处文字：

- 按钮的 `"按钮"` 改成 `"返回"`；
- 标题的 `"标题"` 换成一个表达式，让它显示取到的 id：

```json
{ "type": "JSExpression", "value": "'文章 ' + this.state.id" }
```

![在 Schema 面板里写表达式](/guide/pages-schema.png)

点“保存 Schema”并确认。

## 2. 列表页的数据

新建页面 `/list`，拖入一个“卡片”。源码面板里写：

<<< @/snippets/page-code/react-list.js

真实的项目里，`articles` 通常来自[数据源](/guide/data-source)，后面的步骤不变。

## 3. 循环卡片

选中卡片，打开“高级”，点“循环数据”右边的 `⇌`，选“变量输入”，填入：

```js
this.state.articles
```

一张卡片变成了三张。回到“属性”，把“卡片标题”用同样的方式绑定到当前项的标题：

```js
this.item.title
```

![循环的卡片](/guide/pages-loop.png)

`this.item` 是当前这一项，`this.index` 是序号。画布上有三张卡片，但节点只有一个，改其中一张，三张都会变。

## 4. 点击时带上 id

在第一张卡片里拖入一个按钮，三张卡片里都会出现。

给它绑定 `onClick`，选择 `openDetail`，打开“扩展参数设置”，填入：

```js
{
  "id": this.item.id
}
```

![设置扩展参数](/guide/pages-params.png)

扩展参数加在原有参数的后面，所以 `openDetail(event, params)` 的第二个参数就是这个对象。

## 5. 预览

点“预览”，再点第二张卡片里的按钮，跳到详情页，标题显示“文章 2”：

![详情页](/guide/pages-preview-detail.png)

点“返回”回到列表。

## 出码之后

点“出码”，两个页面分别是 `src/pages/list.jsx` 和 `src/pages/detail.jsx`。列表页生成的代码是：

```jsx
export default function List(props) {
  // 状态和方法
  return (
    <div className="lce-page lce-/list">
      {(Array.isArray(state.articles) ? state.articles : []).map(
        (item, index) => (
          <Card key={index} title={item.title}>
            <Button
              type="primary"
              onClick={(...args) => openDetail(...args, { id: item.id })}
            >
              按钮
            </Button>
          </Card>
        ),
      )}
    </div>
  )
}
```

循环变成了 `map`，扩展参数变成了多传的一个参数。多页面的项目带 hash 路由，点击后跳到 `#/detail?id=2`。

`key` 用的是序号。列表会增删或重新排序时，在“高级”的“循环 Key”里绑定 `this.item.id`。

## 用自己的路由

在自己的应用里渲染这些页面时，路由变化后告诉渲染器：

```ts
router.afterEach((to) => app.setPage(to.path))
```

见[预览和渲染](/run/render)。
