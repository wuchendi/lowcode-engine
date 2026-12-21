# 设置器总览

设置器是属性面板里编辑一个值的控件。组件描述用名字引用它，`@cdlab996/lowcode-setters` 的 `SettersPlugin` 一共注册了 26 个。

## 怎么引用

三种写法：

```ts
// 只写名字
{ name: 'title', setter: 'StringSetter' }

// 带配置
{ name: 'width', setter: { componentName: 'NumberSetter', props: { min: 0 } } }

// 几个设置器，用户可以切换
{
  name: 'width',
  setter: [{ componentName: 'NumberSetter' }, { componentName: 'StringSetter' }],
}
```

数组的写法见 [MixedSetter](/setters/code#mixedsetter)。

## 按值的类型选

| 要编辑的值         | 设置器                                                                                             | 存进 schema 的内容                     |
| ------------------ | -------------------------------------------------------------------------------------------------- | -------------------------------------- |
| 一行文字           | [StringSetter](/setters/text#stringsetter)                                                         | `'用户列表'`                           |
| 多行文字           | [TextAreaSetter](/setters/text#textareasetter)                                                     | `'第一行\n第二行'`                     |
| 数字               | [NumberSetter](/setters/text#numbersetter)                                                         | `240`                                  |
| 多语言文字         | [I18nSetter](/setters/text#i18nsetter)                                                             | `{ type: 'i18n', key, … }`             |
| 可以关掉的标题     | [TitleSetter](/setters/text#titlesetter)                                                           | `'用户'`                               |
| 是或否             | [BoolSetter](/setters/choice#boolsetter)                                                           | `true`                                 |
| 几个固定选项       | [RadioGroupSetter](/setters/choice#radiogroupsetter)、[SelectSetter](/setters/choice#selectsetter) | 选项的 `value`                         |
| 颜色               | [ColorSetter](/setters/choice#colorsetter)                                                         | `'#52c41a'`                            |
| 图标               | [CIconSetter](/setters/choice#ciconsetter)                                                         | `'SearchOutlined'` 或插槽              |
| 日期和时间         | [DateSetter 等五个](/setters/date)                                                                 | `'2026-10-15'`                         |
| 列表               | [ArraySetter](/setters/list#arraysetter)                                                           | `[…]`                                  |
| 一组属性           | [ObjectSetter](/setters/list#objectsetter)                                                         | `{…}`                                  |
| 任意数据           | [JsonSetter](/setters/list#jsonsetter)                                                             | 任意 JSON                              |
| 行内样式           | [StyleSetter](/setters/style#stylesetter)                                                          | `{ fontSize: '14px' }`                 |
| 类名               | [ClassNameSetter](/setters/style#classnamesetter)                                                  | `'card wide'`                          |
| 一块可以拖入的内容 | [SlotSetter](/setters/code#slotsetter)                                                             | `{ type: 'JSSlot', value: […] }`       |
| 函数               | [FunctionSetter](/setters/code#functionsetter)、[EventsSetter](/setters/code#eventssetter)         | `{ type: 'JSFunction', value: '…' }`   |
| 变量和表达式       | [VariableSetter](/setters/code#variablesetter)、[ExpressionSetter](/setters/code#expressionsetter) | `{ type: 'JSExpression', value: '…' }` |

## 共同的规则

**清空就是删除。** 输入框清空后，这个属性从 schema 里去掉，组件使用自己的默认值。列表里的一项例外，它保留位置，值变成 `''` 或 `0`。

**默认值只是显示。** 字段的 `defaultValue` 会显示在控件里，但不写进 schema。

**不认识的值不会丢。** 例如 `NumberSetter` 遇到 `'50%'`，会一直保留，直到用户修改。

**选中多个节点时**，值不同的字段显示为空，填写后写给所有选中的节点。

**绑定变量。** 引擎配置了 `supportVariableGlobally`，或者字段写了 `supportVariable: true`，控件右边会出现 `fx`，不用自己加 `VariableSetter`。本文的截图来自线上设计器，它打开了全局的配置。

## 不够用时

[写一个设置器](/extend/setters)。
