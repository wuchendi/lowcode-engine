# 列表和对象

## ArraySetter

编辑一个列表：添加、删除、拖动右边的把手排序。

![标签列表](/setters/array.png){width=308}

<<< @/snippets/setters/list.ts#array

存 `['热门', '推荐', '新标签']`。

| 选项              | 说明                                                 |
| ----------------- | ---------------------------------------------------- |
| `itemSetter`      | 每一项用什么设置器，它的 `initialValue` 是新增项的值 |
| `mode`            | `'popup'` 显示成一个按钮，点开后在弹层里编辑         |
| `childrenKey`     | 树形数据里，子项放在哪个字段                         |
| `hideDescription` | 隐藏列表上方的列名                                   |

没有写 `initialValue` 时，新增的是 `undefined`，建议总是写上。

### 每一项是对象

表格的列、下拉的选项都是这种。`itemSetter` 用 `ObjectSetter`：

<<< @/snippets/setters/list.ts#records

![对象的列表](/setters/records.png){width=620}

标了 `isRequired` 的字段直接显示在行里，最多四个；其他的点铅笔，在弹层里编辑。`isRequired` 只影响显示，不会检查是否填写。

弹层的标题依次取这一项的 `title`、`label`、`name`、`key`。

### 树

菜单、级联选项这样的树形数据，加上 `childrenKey`：

<<< @/snippets/setters/list.ts#tree

![菜单树](/setters/tree.png){width=620}

弹层里多一个“子项”，可以一层一层编辑下去：

```js
;[{ label: '系统', children: [{ label: '用户' }] }]
```

## ObjectSetter

把一个对象的几个字段放在一起编辑。

![分页配置](/setters/object.png){width=308}

<<< @/snippets/setters/list.ts#object

存 `{ pageSize: 20, showTotal: true }`。

| 选项           | 说明                                            |
| -------------- | ----------------------------------------------- |
| `config.items` | 字段，写法和 `configure.props` 相同，可以再嵌套 |
| `mode`         | `'popup'` 显示成一行，点铅笔后编辑              |
| `descriptor`   | 用哪个字段作为这一项的标题，也可以是函数        |

`config` 里没有写的字段会保留，不会因为编辑别的字段丢掉。

只是想把几个字段放在一起显示，而它们仍是组件的不同属性，用[分组](/materials/meta#分组)，不用 `ObjectSetter`。

## JsonSetter

用代码编辑器直接改 JSON。

![按钮](/setters/json.png){width=300}

![编辑 JSON](/setters/json-dialog.png){width=922}

<<< @/snippets/setters/list.ts#json

没有选项。格式不对时会提示错误，不会保存。

适合结构不固定的数据，例如图表的配置。能用 `ArraySetter` 和 `ObjectSetter` 表示的，用它们更不容易出错。

它也常作为备用的方式，排在 `ArraySetter` 后面：

```ts
setter: [
  { componentName: 'ArraySetter', props: { itemSetter } },
  { componentName: 'JsonSetter' },
]
```

需要代码编辑器，见[插件](/extend/plugins#现成的插件)里的 `setMonacoLoader`。

## 编辑不了的值

`ArraySetter` 遇到不是数组的值，或 `ObjectSetter` 遇到不是对象的值，会改用 JSON 编辑，原来的值不变。列表里混有变量、函数时，只有那一项用 JSON 编辑。
