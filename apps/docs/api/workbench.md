# 工作台

用法和各个位置的图见[扩展设计器](/extend/workbench)。

## Workbench

<<< @/snippets/extend/workbench.tsx#panel{tsx}

<!-- members: Workbench -->

| 成员  | 说明                                                                                        |
| ----- | ------------------------------------------------------------------------------------------- |
| `add` | 加一个面板或一项内容。名字重复，或者这个位置不能放这种类型时会报错                          |
| `get` | 按名字取，可以是别的插件加的。引擎自带 `settingsPane`、`outlinePane` 和 `outlineBackupPane` |

## 面板

`type: 'panel'`，可以打开和关闭。

<!-- members: WorkbenchPanel -->

| 成员                       | 默认    | 说明                                                                 |
| -------------------------- | ------- | -------------------------------------------------------------------- |
| `type`                     |         | `'panel'`                                                            |
| `name`                     |         | 必填。在整个工作台里不能重复                                         |
| `area`                     |         | 必填。`left`、`bottom` 或 `right`                                    |
| `content`                  |         | 必填。React 组件、元素或文字                                         |
| `contentProps`             |         | 传给 `content` 的属性                                                |
| `title`                    |         | 面板的标题，也是左侧栏按钮的提示                                     |
| `icon`                     |         | 左侧栏按钮的图标                                                     |
| `align`                    | `'top'` | 按钮在左侧栏的上面还是下面，`'top'` 或 `'bottom'`                    |
| `index`                    | `0`     | 排序，小的在前                                                       |
| `help`                     |         | 标题旁的提示，文字或 `{ content, url }`                              |
| `hideTitleBar`             | `false` | 不显示标题栏。标题栏上的关闭和固定按钮也没有了，内容里要自己处理     |
| `width`                    |         | 浮动面板最初的宽度，数字是像素。用户拖动过之后，用拖动后的宽度       |
| `pinned`                   | `false` | 左侧的面板固定在画布旁边，不浮在上面。用户改过之后，以用户的选择为准 |
| `open`                     |         | 一开始是否打开。`right` 默认打开，其他默认关闭                       |
| `keepVisibleWhileDragging` | `false` | 从面板里往外拖时，面板不关闭                                         |
| `needsCanvas`              | `false` | 画布加载好之前，按钮不能点                                           |

`left` 和 `bottom` 一次只打开一个，打开新的会关闭原来的。面板第一次打开时才渲染，关闭后内容保留，只是不显示。

## 内容和按钮

`type: 'widget'`，一直显示。

<!-- members: WorkbenchWidget -->

| 成员           | 默认    | 说明                                                                           |
| -------------- | ------- | ------------------------------------------------------------------------------ |
| `type`         |         | `'widget'`                                                                     |
| `name`         |         | 必填。在整个工作台里不能重复                                                   |
| `area`         |         | 必填。`top`、`subTop`、`toolbar`、`left` 或 `main`                             |
| `content`      |         | React 组件、元素或文字。不写时是一个按钮，由下面三项决定                       |
| `contentProps` |         | 传给 `content` 的属性                                                          |
| `icon`         |         | 按钮的图标                                                                     |
| `title`        |         | 有图标时是提示，没有图标时是按钮的文字                                         |
| `onClick`      |         | 点击按钮时调用                                                                 |
| `align`        |         | 在这一栏的哪一边。`top` 默认 `'right'`，`left` 默认 `'top'`，其他默认 `'left'` |
| `index`        | `0`     | 排序，小的在前                                                                 |
| `needsCanvas`  | `false` | 画布加载好之前不能点                                                           |

## 控制

`add()` 和 `get()` 返回的对象：

<<< @/snippets/api/workbench.ts#item{ts}

<!-- members: WorkbenchItem -->

| 成员              | 说明                             |
| ----------------- | -------------------------------- |
| `name`            | 名字                             |
| `visible`         | 面板是否打开，或者内容是否显示   |
| `show`            | 打开或显示                       |
| `hide`            | 关闭或隐藏                       |
| `toggle`          | 在两者之间切换                   |
| `disable`         | 按钮变灰，不能点                 |
| `enable`          | 恢复                             |
| `remove`          | 从工作台移除，名字可以再用       |
| `onChangeVisible` | 打开和关闭时调用，返回取消的函数 |
