# 文本和数字

## StringSetter

单行输入框。

![单行输入框](/setters/string.png){width=300}

<<< @/snippets/setters/text.ts#string

| 选项          | 说明     |
| ------------- | -------- |
| `placeholder` | 占位文字 |

存的是字符串：`'用户列表'`。

只有几个可选值时，不要用输入框，用 [SelectSetter](/setters/choice#selectsetter)。拼错的值不会报错。

## TextAreaSetter

多行输入框，换行存成 `\n`。

![多行输入框](/setters/textarea.png){width=308}

<<< @/snippets/setters/text.ts#textarea

选项和 `StringSetter` 相同。`display: 'block'` 让控件占一整行，适合比较宽的内容。

## NumberSetter

![数字输入框](/setters/number.png){width=300}

<<< @/snippets/setters/text.ts#number

| 选项          | 默认       | 说明                       |
| ------------- | ---------- | -------------------------- |
| `min`、`max`  | 安全整数内 | 范围                       |
| `step`        | `1`        | 点一次箭头加多少           |
| `precision`   | `0`        | 小数位数                   |
| `units`       |            | 显示在后面的单位，不会存储 |
| `placeholder` |            | 占位文字                   |

存的是数字 `240`，不带单位。

::: warning 默认只能输入整数
`precision` 的默认值是 `0`。需要小数时要写出来，例如 `precision: 2`。
:::

## I18nSetter

选择或新建一条多语言文案。

![多语言文案](/setters/i18n.png){width=300}

<<< @/snippets/setters/text.ts#i18n

点右边的地球图标，可以搜索已有的文案，或者“创建新的多语言文案”，然后填写每种语言的内容。

属性里存的是文案的 key，加上每种语言的内容：

```json
{
  "type": "i18n",
  "key": "i18n-mxx1dau7",
  "zh-CN": "提交",
  "en-US": "Submit"
}
```

同时会写进项目的 `i18n`，所以别的地方也能用同一条，见[多语言](/page-code/i18n)。

项目里还没有任何文案时，会建立中文和英文两种语言。

## TitleSetter

一个开关加一个输入框，适合可以整个去掉的标题。

![可以关掉的标题](/setters/title.png){width=300}

<<< @/snippets/setters/text.ts#title

| 选项             | 说明                           |
| ---------------- | ------------------------------ |
| `defaultChecked` | 开关的初始状态；默认看有没有值 |

打开时写入已有的值或默认值。关闭时，有默认值的字段写入空字符串 `''`，这样默认值不会又显示出来；没有默认值的删除这个属性。
