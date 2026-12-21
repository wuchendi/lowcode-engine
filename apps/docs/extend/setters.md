# 写一个设置器

自带的 [26 个设置器](/setters/)不够用时，自己写一个。设置器就是一个 React 组件，收到 `value`，改变时调用 `onChange`。

下面用 antd 的评分组件编辑一个数字：

![评分设置器](/setters/own.png){width=300}

<<< @/snippets/extend/setter.tsx#setter{tsx}

把插件 `Setters` 交给引擎，在组件描述里就能用名字引用：

<<< @/snippets/extend/setter.tsx#meta{tsx}

`props` 里的内容会作为属性传给你的组件。点第四颗星，schema 里是 `{ score: 4 }`。

## 组件收到什么

| 属性                | 说明                                                              |
| ------------------- | ----------------------------------------------------------------- |
| `value`             | 当前值；没有设置时是默认值                                        |
| `onChange(value)`   | 写入；传 `undefined` 是删除这个属性                               |
| `field`             | 正在编辑的字段，`field.node` 是节点                               |
| `mixed`             | 同时选中了多个节点，而且它们的值不同，这时 `value` 是 `undefined` |
| `compact`           | 空间很小：`'row'` 是在列表的一行里，`'cell'` 是一行里的一格       |
| `defaultValue`      | 字段的默认值                                                      |
| `placeholder`       | 占位文字；`mixed` 时引擎会给一个提示                              |
| `getInitialValue()` | 初始值的一份拷贝                                                  |

::: warning 挂载时不要调用 onChange
只是选中组件看一眼，不应该改动页面。需要初始值时，等用户第一次操作再写入。
:::

## 定义时的选项

`defineSetter()` 除了 `name` 和 `component`，还有：

| 选项           | 说明                                                        |
| -------------- | ----------------------------------------------------------- |
| `title`        | 切换菜单里的名字                                            |
| `valueTypes`   | 能编辑哪些类型的值，如 `['number']`；不写时，除了变量都可以 |
| `accepts`      | 和其他设置器放在一起时，返回 `true` 表示这个值归它          |
| `initialValue` | 切换过来而还没有值时，写入的值                              |
| `defaultProps` | `props` 的默认值                                            |
| `open`         | 切换到它时执行，用来打开弹窗，不显示组件                    |

## 读写其他属性

`field.top` 代表选中的组件，可以读写它的任意属性：

```tsx
const size = field.top.getPropValue('size')
field.top.setPropValue('width', 200)
```

设置器要跟着别的属性更新时，用 `observer` 包起来，见[读取模型](/extend/plugins#读取模型)。

## 替换自带的

注册同名的设置器会替换原来的，插件移除后恢复：

```tsx
setters.register(defineSetter({ name: 'ColorSetter', component: BrandColors }))
```

所有使用 `ColorSetter` 的组件都会换成你的，物料不用改。
