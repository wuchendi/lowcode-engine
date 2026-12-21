# 选择

## BoolSetter

![开关](/setters/bool.png){width=300}

<<< @/snippets/setters/choice.ts#bool

没有选项，存 `true` 或 `false`。

组件里默认是 `true` 的属性，字段要写 `defaultValue: true`，否则没有设置时开关显示为关，和实际不一致。

## RadioGroupSetter

选项都显示出来，适合两到四个。

![单选按钮组](/setters/radio.png){width=300}

<<< @/snippets/setters/choice.ts#radio

| 选项       | 说明                                                |
| ---------- | --------------------------------------------------- |
| `options`  | `{ title, value }` 的数组，也可以直接写字符串的数组 |
| `disabled` | 禁用                                                |

每一项还可以写 `img`，用图片地址代替文字。存的是选中的 `value`。

属性面板不宽，选项太多或文字太长时放不下，改用 `SelectSetter`。

## SelectSetter

![下拉选择](/setters/select.png){width=300}

<<< @/snippets/setters/choice.ts#select

| 选项         | 默认       | 说明                                                  |
| ------------ | ---------- | ----------------------------------------------------- |
| `options`    |            | `{ title, value, disabled }` 的数组，可以分组         |
| `mode`       | `'single'` | `'multiple'` 多选；`'tag'` 多选，还能输入选项外的内容 |
| `hasClear`   | `false`    | 可以清空                                              |
| `showSearch` | `false`    | 可以输入文字搜索                                      |

单选存 `value`，多选存数组：

<<< @/snippets/setters/choice.ts#select-multiple

![多选](/setters/select-multiple.png){width=300}

选中“复制”和“导出 PDF”，存的是 `['copy', 'pdf']`。

选项多时可以分组，把一组选项写在 `children` 里：

<<< @/snippets/setters/choice.ts#select-group

![分组的选项](/setters/select-group.png){width=300}

没有 `hasClear` 时，用户选过之后就不能回到“没有设置”的状态。属性不是必填的，建议打开它。

## ColorSetter

![颜色](/setters/color.png){width=434}

<<< @/snippets/setters/choice.ts#color

| 选项          | 说明                           |
| ------------- | ------------------------------ |
| `placeholder` | 占位文字，通常写组件默认的颜色 |

可以从面板里选，也可以直接输入任何 CSS 颜色，例如 `rgb(0 0 0 / 50%)` 或 `var(--primary)`。存的是字符串。

## CIconSetter

从一个图标库里选图标。

![选择图标](/setters/icon.png){width=441}

<<< @/snippets/setters/choice.ts#icon

存的是图标的名字，如 `'SearchOutlined'`。

| 选项        | 默认        | 说明                           |
| ----------- | ----------- | ------------------------------ |
| `library`   | `'element'` | 图标库，见下表                 |
| `hasClear`  | `true`      | 可以清空                       |
| `component` |             | 存成插槽，里面是这个组件       |
| `nameProp`  | `'type'`    | 图标名写在这个组件的哪个属性上 |
| `wrapper`   |             | 在外面再包一层组件             |

| `library`        | 图标库              | 名字的样子       |
| ---------------- | ------------------- | ---------------- |
| `'element'`      | Element UI          | `el-icon-search` |
| `'element-plus'` | Element Plus        | `Search`         |
| `'vant'`         | Vant                | `search`         |
| `'antd'`         | `@ant-design/icons` | `SearchOutlined` |
| `'antd3'`        | ant-design-vue 1    | `search`         |

有的属性接收的不是图标名，而是一个图标元素，这时用 `component`：

<<< @/snippets/setters/choice.ts#icon-slot

选中 `UserOutlined` 后，存的是一个插槽，里面有一个 `Icon` 组件：

```json
{
  "type": "JSSlot",
  "value": [{ "componentName": "Icon", "props": { "type": "UserOutlined" } }]
}
```

`component` 写的组件要在物料里存在，否则画布上显示不出来。
