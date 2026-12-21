# 组件描述

每个组件一份，决定它在组件库里的样子、属性面板里有什么、能怎么拖。

从头做一个带插槽、列表和事件的组件，见[做一个物料](/tutorial/material)。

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

| 字段              | 说明                                                                |
| ----------------- | ------------------------------------------------------------------- |
| `name`            | 属性名，可以是路径，如 `style.width`                                |
| `title`           | 名字；写成 `{ label, tip }` 时 `tip` 是悬浮提示                     |
| `setter`          | [设置器](/setters/)的名字、`{ componentName, props }`，或它们的数组 |
| `defaultValue`    | 没有值时显示什么                                                    |
| `supportVariable` | 是否能绑定变量                                                      |
| `condition`       | 返回 `false` 时不显示                                               |
| `display`         | 排版：`inline`、`block`、`accordion`、`popup`、`plain`、`entry`     |
| `extraProps`      | 自定义读写，见下                                                    |

### 分组

<<< @/snippets/materials/advanced.ts#group

分组只影响显示，`color` 和 `round` 仍然是组件自己的两个属性。

### 按条件显示

<<< @/snippets/materials/advanced.ts#condition

`target.top` 代表选中的组件，用它读其他属性。

### 改一个，联动另一个

<<< @/snippets/materials/advanced.ts#on-change

`onChange` 只在用户通过面板修改时执行。

### 默认值

::: warning 默认值不会写进 schema
`defaultValue` 只是显示，组件收不到它。希望拖进来就有的值，写在 `snippets` 的 `schema.props` 里。
:::

### 只写类型

也可以不写 `configure.props`，只在 `props` 里写属性的类型，引擎会选合适的设置器：

| `propType`                                  | 设置器                                               |
| ------------------------------------------- | ---------------------------------------------------- |
| `string`、`number`、`bool`、`color`、`func` | 对应的 `XxxSetter`                                   |
| `{ type: 'oneOf', value: [...] }`           | 三个以内是 `RadioGroupSetter`，更多用 `SelectSetter` |
| `node`、`element`                           | `SlotSetter`                                         |
| `{ type: 'shape', value: [...] }`           | `ObjectSetter`                                       |
| `{ type: 'arrayOf', value }`                | `ArraySetter`                                        |
| `{ type: 'oneOfType', value: [...] }`       | `MixedSetter`                                        |

两者都有时用 `configure.props`。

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

名字里带点的子组件不用写：`Select.Option`、`Tree.Node`、`Form.Item` 默认只能放在 `.` 前面的组件里。

写成函数时，参数是被检查的节点和当前节点，例如“面板里不能再放面板”：

<<< @/snippets/materials/panel/meta.ts#component

## 初始内容和回调

标签页拖进来就该有两页，而且不能删光。这些写在 `configure.advanced` 里：

<<< @/snippets/materials/advanced.ts#advanced

常用的回调：

| 回调                          | 什么时候                       |
| ----------------------------- | ------------------------------ |
| `onNodeAdd`、`onNodeRemove`   | 子节点增加、删除之后           |
| `onSubtreeModified`           | 任意一层的后代变化之后         |
| `onSelectHook`、`onHoverHook` | 返回 `false`，不能选中、不高亮 |
| `onMoveHook`                  | 返回 `false`，不能拖动         |
| `onChildMoveHook`             | 返回 `false`，子节点不能拖动   |

## 在画布上双击改文字

组件显示的文字和 `title`、`label`、`text`、`content` 或 `children` 属性的内容相同时，双击就能在画布上改，不用配置。

其他名字的属性，在字段上写 `liveTextEditing`，`selector` 是文字所在的元素：

```ts
{
  name: 'heading',
  title: '标题',
  setter: 'StringSetter',
  liveTextEditing: { selector: '.card-heading' },
}
```

## 自定义读写

有些字段不对应一个真正的属性。例如标签页组件，每一页是一个子节点，但希望在属性面板里用一个列表编辑。用 `getValue` 从子节点得到列表，用 `setValue` 把列表写回子节点：

<<< @/snippets/materials/tabs.ts

`setValue` 里要保留已有的子节点。整批重建的话，标签页里已经放好的内容会丢。

另一种常见的情况，是一个控件编辑两个属性：

<<< @/snippets/materials/advanced.ts#range

## 写描述的建议

- 有固定选项的值用 `SelectSetter` 或 `oneOf`，不要用输入框。拼错了不会报错，只会显示不对。
- 可以留空的选项，打开 `SelectSetter` 的 `hasClear`。
- 说明太长时放进 `title.tip`。
- `supports.events` 里的事件，确认组件真的会触发。

所有字段见参考里的 [ComponentMetadata](/reference/type/interfaces/ComponentMetadata) 和 [FieldConfig](/reference/type/interfaces/FieldConfig)。
