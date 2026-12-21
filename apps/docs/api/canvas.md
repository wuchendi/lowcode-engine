# 画布

画布是一个 iframe，页面在里面渲染。

<<< @/snippets/api/canvas.ts#ready{ts}

## Canvas

### 控制画布

<!-- members: Canvas -->

| 成员              | 说明                                                                               |
| ----------------- | ---------------------------------------------------------------------------------- |
| `onReady`         | 画布加载好时调用；已经好了就马上调用；每次重新加载之后再调用                       |
| `setOptions`      | 修改[画布的选项](#画布的选项)，只改传入的几项。画布出现之前也能调用                |
| `rerender`        | 重新渲染组件和页面                                                                 |
| `scrollToNode`    | 节点不在可见范围时，滚动到它                                                       |
| `window`          | iframe 的 `window`，还没有画布时是 `undefined`。重新加载之后会换成新的，不要保存它 |
| `document`        | iframe 的 `document`，同上                                                         |
| `isInLiveEditing` | 是否正在画布上直接编辑文字                                                         |

### 拖拽和其他工具

| 成员                 | 说明                                              |
| -------------------- | ------------------------------------------------- |
| `dragon`             | [拖拽](./drag)                                    |
| `createLocation`     | 在页面里创建一个[放入的位置](./drag#droplocation) |
| `activeTracker`      | [最近操作的节点](#activetracker)                  |
| `clipboard`          | [剪贴板](#nodeclipboard)                          |
| `createScroller`     | 创建[滚动控制](#scroller)                         |
| `createScrollTarget` | 把一个元素包装成[滚动的目标](#scrolltarget)       |

## 画布的选项

`canvas.setOptions()` 的参数。除 `environment` 和 `deviceStyle` 外，默认值来自[引擎的选项](./config#画布)。

<!-- members: CanvasOptions -->

| 成员              | 说明                                                       |
| ----------------- | ---------------------------------------------------------- |
| `device`          | 设备：`'default'`、`'mobile'`，或者自己写了样式的名字      |
| `deviceClassName` | 加在画布最外层的 class                                     |
| `deviceStyle`     | 画布的样式：`canvas` 是外框，`viewport` 是里面的可见区域   |
| `locale`          | 页面的语言，默认和设计器一致                               |
| `designMode`      | `'design'` 或 `'live'`                                     |
| `environment`     | 在渲染器之前加载到画布里的脚本和样式。要在画布出现之前设置 |

自己的设备用 `.lc-simulator-device-名字` 写样式：

```css
.lc-simulator-device-tablet {
  width: 768px;
  margin: 16px auto;
}
```

## ActiveTracker

最近点击或拖入的节点。选区是选中了什么，它是最后操作了哪一个，大纲树用它滚动到对应的位置。

<!-- members: ActiveTracker -->

| 成员       | 说明                                                                     |
| ---------- | ------------------------------------------------------------------------ |
| `target`   | `{ node, detail, instance }`，`instance` 是渲染出的组件。没有时是 `null` |
| `track`    | 设为这个节点                                                             |
| `onChange` | 变化时调用，返回取消的函数                                               |

## NodeClipboard

系统的剪贴板。

<!-- members: NodeClipboard -->

| 成员            | 说明                                                                                                                                  |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `setData`       | 写入剪贴板，对象会转成 JSON                                                                                                           |
| `waitPasteData` | 在按下粘贴快捷键的事件里调用，取得粘贴的内容。是节点的 JSON 时，参数是 `{ componentsTree }`，否则是空对象。第二个参数是原始的粘贴事件 |

## Scroller

让一个区域平滑滚动，或者拖动到边缘时自动滚动。自己写可以放入组件的面板时使用。

<<< @/snippets/api/canvas.ts#scroller{ts}

`createScroller()` 的参数有三项：`scrollTarget` 是要滚动的元素，`bounds` 是它在窗口里的位置和大小，`scale` 是缩放的比例，默认 `1`。

<!-- members: Scroller -->

| 成员        | 说明                                               |
| ----------- | -------------------------------------------------- |
| `scrollTo`  | 平滑滚动到这个位置                                 |
| `scrolling` | 传入鼠标的位置，靠近边缘时持续滚动，离开边缘时停止 |
| `cancel`    | 停止滚动                                           |

### ScrollTarget

<!-- members: ScrollTarget -->

| 成员           | 说明                             |
| -------------- | -------------------------------- |
| `left`         | 横向滚动的距离                   |
| `top`          | 纵向滚动的距离                   |
| `scrollWidth`  | 内容的总宽度                     |
| `scrollHeight` | 内容的总高度                     |
| `scrollTo`     | 直接滚动，参数是 `{ left, top }` |
| `scrollToXY`   | 直接滚动，参数是两个数字         |
