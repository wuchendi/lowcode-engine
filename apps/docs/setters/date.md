# 日期和时间

五个设置器都把日期存成**字符串**，格式由 `format` 决定，写法和 dayjs 相同。

::: tip 建议总是写 `format`
除了 `TimePicker`，不写时存的是带时区的完整时间，如 `2026-10-15T00:00:00+08:00`。组件通常只要 `2026-10-15`。
:::

共同的选项：

| 选项          | 说明                              |
| ------------- | --------------------------------- |
| `format`      | 存储和显示的格式，如 `YYYY-MM-DD` |
| `placeholder` | 占位文字                          |
| `disabled`    | 禁用                              |

已有的值和 `format` 对不上时，控件显示为空，但值会保留，直到用户重新选择。

## DateSetter

![选择日期](/setters/date.png){width=338}

<<< @/snippets/setters/date.ts#date

存 `'2026-10-15'`。加上 `showTime` 可以同时选时间，`format` 也要带上时间：

<<< @/snippets/setters/date.ts#date-time

![选择日期和时间](/setters/date-time.png){width=451}

存 `'2026-10-15 09:30'`。

## DateRangeSetter

![日期范围](/setters/range.png){width=308}

<<< @/snippets/setters/date.ts#range

存两个字符串的数组：`['2026-10-01', '2026-10-07']`。`placeholder` 可以分别写两个，也支持 `showTime`。

组件用两个属性接收开始和结束时，用[自定义读写](/materials/meta#自定义读写)拆开。

## DateMonthSetter

![选择月份](/setters/month.png){width=300}

<<< @/snippets/setters/date.ts#month

存 `'2026-12'`。

## DateYearSetter

![选择年份](/setters/year.png){width=300}

<<< @/snippets/setters/date.ts#year

存字符串 `'2027'`，不是数字。

## TimePicker

名字里没有 `Setter`。

![选择时间](/setters/time.png){width=300}

<<< @/snippets/setters/date.ts#time

默认的格式是 `HH:mm:ss`。上面的例子存 `'09:30'`。
