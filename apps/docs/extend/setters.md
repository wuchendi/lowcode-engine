# 设置器

设置器是属性面板里编辑一个值的控件。组件描述用名字引用它。

## 自带的设置器

由 `@cdlab996/lowcode-setters` 的 `SettersPlugin` 注册：

| 类别       | 名字                                                                                 |
| ---------- | ------------------------------------------------------------------------------------ |
| 文本和数字 | `StringSetter`、`TextAreaSetter`、`NumberSetter`、`I18nSetter`、`TitleSetter`        |
| 选择       | `BoolSetter`、`SelectSetter`、`RadioGroupSetter`、`ColorSetter`、`CIconSetter`       |
| 日期       | `DateSetter`、`DateYearSetter`、`DateMonthSetter`、`DateRangeSetter`、`TimePicker`   |
| 列表和对象 | `ArraySetter`、`ObjectSetter`、`JsonSetter`                                          |
| 样式       | `StyleSetter`、`ClassNameSetter`                                                     |
| 插槽和代码 | `SlotSetter`、`FunctionSetter`、`EventsSetter`、`ExpressionSetter`、`VariableSetter` |
| 组合       | `MixedSetter`                                                                        |

各自的选项见[它的 README](https://github.com/wuchendi/lowcode-engine/tree/main/packages/plugins/setters)。

## 写一个设置器

<<< @/snippets/extend/setter.tsx#setter{tsx}

在组件描述里使用：

<<< @/snippets/extend/setter.tsx#meta{tsx}

`props` 里的内容会作为属性传给你的组件。注册同名的设置器会替换原来的，插件移除后恢复。

## 组件收到什么

| 属性                | 说明                                                              |
| ------------------- | ----------------------------------------------------------------- |
| `value`             | 当前值；没有设置时是默认值                                        |
| `onChange(value)`   | 写入；传 `undefined` 是删除这个属性                               |
| `field`             | 正在编辑的字段，`field.node` 是节点                               |
| `mixed`             | 同时选中了多个节点，而且它们的值不同，这时 `value` 是 `undefined` |
| `compact`           | 空间很小，例如在列表的一行里                                      |
| `getInitialValue()` | 初始值的一份拷贝                                                  |

::: tip
默认值只用来显示，不会写进 schema。不要在组件挂载时调用 `onChange`，否则看一眼页面就会改动页面。
:::

## 几个设置器切换

`setter` 写成数组时，用户可以在它们之间切换。先显示哪个由 `accepts(value)` 和 `valueTypes` 决定：第一个能接受当前值的。

```ts
{ name: 'width', setter: ['NumberSetter', 'StringSetter'] }
```
