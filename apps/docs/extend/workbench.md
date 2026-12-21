# 工作台

工作台是画布周围的部分。用 `ctx.workbench.add()` 往里加东西，有两种：

- `panel`：能打开和关闭的面板；
- `widget`：一直显示的内容，或者一个按钮。

![各个位置](/guide/areas.png)

图中黄色的块是插件加的，文字是它的 `area`；左侧栏的旗子是 `left`。

## 面板

<<< @/snippets/extend/workbench.tsx#panel{tsx}

`needsCanvas` 让按钮在画布加载好之前不能点。

| `area`   | 位置                                                 |
| -------- | ---------------------------------------------------- |
| `left`   | 左侧，由左侧栏的按钮打开，一次一个                   |
| `bottom` | 画布下方，用 `show()` 打开                           |
| `right`  | 盖在属性面板上，默认打开，`open: false` 改成默认关闭 |

`bottom` 高 240px，用 CSS 变量修改：`:root { --bottom-area-height: 320px }`。

其他选项：`width`、`pinned`（固定在画布旁边，不浮在上面）、`help`（标题旁的提示）、`hideTitleBar`、`align: 'bottom'`（按钮放在左侧栏底部）、`index`（排序，小的在前）。

## 按钮和内容

<<< @/snippets/extend/workbench.tsx#widget{tsx}

`contentProps` 会作为属性传给 `content`，面板也一样。

不写 `content` 时是按钮，由 `icon`、`title` 和 `onClick` 决定；写了就显示你的组件。

| `area`    | 位置                                           |
| --------- | ---------------------------------------------- |
| `top`     | 顶栏，`align` 可以是 `left`、`center`、`right` |
| `subTop`  | 顶栏下面一行                                   |
| `toolbar` | 画布上方                                       |
| `left`    | 左侧栏                                         |
| `main`    | 画布所在的位置                                 |

## 控制它们

`add()` 的返回值和 `workbench.get(name)` 是同一种对象：`show()`、`hide()`、`toggle()`、`enable()`、`disable()`、`remove()`、`onChangeVisible()`。

引擎自带的面板叫 `settingsPane`（属性）、`outlinePane`（大纲树）和 `outlineBackupPane`。

`name` 在整个工作台里不能重复，重名会抛出错误。

## 界面

面板里的组件直接用 `antd`，主题和语言由引擎统一设置。引擎另外导出了 `Title`、`HelpTip`、`ContextMenu` 和 `openContextMenu`。
