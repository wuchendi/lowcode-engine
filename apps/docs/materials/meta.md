# 组件描述

每个组件一份，决定它在组件库里的样子、属性面板里有什么、能怎么拖。

<<< @/snippets/materials/meta.ts

## 基础信息

| 字段                | 说明                                                      |
| ------------------- | --------------------------------------------------------- |
| `componentName`     | 组件名，和导出的名字一致；子组件写成 `Select.Option`      |
| `title`             | 显示的名字                                                |
| `group`、`category` | 在组件库里的标签页和分类                                  |
| `priority`          | 同一分类里的排序，大的在前                                |
| `docUrl`            | 文档地址，属性面板里会有链接                              |
| `snippets`          | 拖进画布时插入的 schema，可以有多个，每个是组件库里的一格 |
| `npm`               | 组件从哪个包来。构建器会补上，不用写                      |

没有 `snippets` 的组件不会出现在组件库里。

标题、说明这些文字可以写成多语言：

```ts
title: { type: 'i18n', 'zh-CN': '按钮', 'en-US': 'Button' }
```

## 属性面板

`configure.props` 里每一项是一个字段：

| 字段              | 说明                                                                      |
| ----------------- | ------------------------------------------------------------------------- |
| `name`            | 属性名，可以是路径，如 `style.width`                                      |
| `title`           | 名字；写成 `{ label, tip }` 时 `tip` 是悬浮提示                           |
| `setter`          | [设置器](/extend/setters)的名字、`{ componentName, props }`，或它们的数组 |
| `defaultValue`    | 没有值时显示什么                                                          |
| `supportVariable` | 是否能绑定变量                                                            |
| `condition`       | 返回 `false` 时不显示                                                     |
| `display`         | 排版：`inline`、`block`、`accordion`、`popup`、`plain`、`entry`           |
| `extraProps`      | 自定义读写，见下                                                          |

`type: 'group'` 加 `items` 可以把字段分组。

::: warning 默认值不会写进 schema
`defaultValue` 只是显示，组件收不到它。希望拖进来就有的值，写在 `snippets` 的 `schema.props` 里。
:::

也可以不写 `configure.props`，只在 `props` 里写属性的类型，引擎会选合适的设置器：`string` 对应输入框，`bool` 对应开关，`oneOf` 对应下拉或单选。两者都有时用 `configure.props`。

## 通用能力

`configure.supports`：

| 字段                 | 说明                                                    |
| -------------------- | ------------------------------------------------------- |
| `events`             | 事件列表，写成 `{ name, description, template }` 或名字 |
| `style`、`className` | 是否能设置样式                                          |
| `loop`、`condition`  | 是否能循环、条件渲染                                    |

Vue 3 的事件名写成驼峰的 `onXxx`，如 `onExpandChange`。写成 `onExpand-change` 不会触发。

## 放置规则

`configure.component`：

| 字段               | 说明                                                   |
| ------------------ | ------------------------------------------------------ |
| `isContainer`      | 能放子组件                                             |
| `isModal`          | 是弹窗，在大纲树里单独显示                             |
| `nestingRule`      | `parentWhitelist`、`childWhitelist` 等，限制能放在哪里 |
| `rootSelector`     | 选中框对应哪个元素，CSS 选择器                         |
| `disableBehaviors` | 禁止 `copy`、`move`、`remove`，`*` 是全部              |

只能放在特定父组件里的，例如表格的列，用 `parentWhitelist` 限制：

```ts
configure: {
  component: { nestingRule: { parentWhitelist: ['Table'] } },
}
```

`configure.advanced` 里还有 `initialChildren`（拖入时自动加的子节点）和 `callbacks`（`onNodeAdd`、`onNodeRemove` 等）。

## 自定义读写

有些字段不对应一个真正的属性。例如标签页组件，每一页是一个子节点，但希望在属性面板里用一个列表编辑。用 `getValue` 从子节点得到列表，用 `setValue` 把列表写回子节点：

<<< @/snippets/materials/tabs.ts

`setValue` 里要保留已有的子节点。整批重建的话，标签页里已经放好的内容会丢。

## 写描述的建议

- 有固定选项的值用 `SelectSetter` 或 `oneOf`，不要用输入框。拼错了不会报错，只会显示不对。
- 说明太长时放进 `title.tip`。
- `supports.events` 里的事件，确认组件真的会触发。

所有字段见参考里的 [ComponentMetadata](/reference/type/interfaces/ComponentMetadata) 和 [FieldConfig](/reference/type/interfaces/FieldConfig)。
