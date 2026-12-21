# 拖拽

`canvas.dragon` 管理拖拽。组件库、大纲树和画布都使用它，自己的面板也可以。

## 从面板拖出组件

<<< @/snippets/api/drag.ts#from{ts}

松开鼠标时，引擎检查放置规则、把节点放进页面并选中，不用自己处理。

## Dragon

<!-- members: Dragon -->

| 成员           | 说明                                                                                                            |
| -------------- | --------------------------------------------------------------------------------------------------------------- |
| `from`         | 在一个元素里按下鼠标时开始拖拽。第二个参数从鼠标事件得到要拖的内容，返回 `null` 则不拖。返回取消的函数          |
| `boost`        | 从一个事件开始拖动页面里已有的节点，`dragObject` 是 `{ type: DragObjectType.Node, nodes }`。拖新的组件用 `from` |
| `dragging`     | 是否正在拖                                                                                                      |
| `onDragstart`  | 开始拖时调用                                                                                                    |
| `onDrag`       | 拖动过程中调用                                                                                                  |
| `onDragend`    | 结束时调用，参数是 `{ dragObject, copy }`，`copy` 表示按住了复制的键。放弃时也会调用                            |
| `addSensor`    | 加一个可以放入组件的[区域](#sensor)                                                                             |
| `removeSensor` | 移除区域                                                                                                        |

监听不会随插件释放，返回的函数要交给 `ctx.onDispose()`。

## DraggedObject

正在拖的内容。

<!-- members: DraggedObject -->

| 成员    | 说明                                                         |
| ------- | ------------------------------------------------------------ |
| `type`  | `DragObjectType.Node` 是已有的节点，`NodeData` 是新的 schema |
| `nodes` | 类型是 `Node` 时，拖的节点                                   |
| `data`  | 类型是 `NodeData` 时，一份或多份 schema                      |

`DragObjectType` 从 `@cdlab996/lowcode-types` 导入。

## LocateEvent

`onDragstart` 和 `onDrag` 的参数。

<!-- members: LocateEvent -->

| 成员            | 说明                                   |
| --------------- | -------------------------------------- |
| `dragObject`    | [正在拖的内容](#draggedobject)         |
| `globalX`       | 鼠标在浏览器窗口里的横坐标             |
| `globalY`       | 鼠标在浏览器窗口里的纵坐标             |
| `canvasX`       | 鼠标在画布里的横坐标，不在画布里时没有 |
| `canvasY`       | 鼠标在画布里的纵坐标，不在画布里时没有 |
| `target`        | 鼠标下面的元素                         |
| `originalEvent` | 浏览器的事件                           |
| `documentModel` | 要放入的页面，由区域填写               |
| `fixed`         | 区域已经补全了坐标                     |
| `type`          | 总是 `'LocateEvent'`                   |

## Sensor

一个可以放入组件的区域，画布和大纲树各是一个。用 `dragon.addSensor()` 加入自己的，要实现这些成员：

<!-- members: Sensor -->

| 成员                         | 说明                                                                          |
| ---------------------------- | ----------------------------------------------------------------------------- |
| `sensorAvailable`            | 现在是否可用，比如面板关闭时是 `false`                                        |
| `isEnter`                    | 鼠标是否在区域里                                                              |
| `fixEvent`                   | 补全事件里的坐标等内容，返回事件                                              |
| `locate`                     | 根据鼠标算出放入的位置，通常用 `canvas.createLocation()` 创建，不能放时返回空 |
| `deactiveSensor`             | 鼠标离开区域，清除提示线                                                      |
| `getNodeInstanceFromElement` | 可选。从元素找到它属于哪个节点                                                |

## DropLocation

要放入的位置。拖动时从 `document.dropLocation` 读取，也可以用 `canvas.createLocation()` 创建。

<!-- members: DropLocation -->

| 成员     | 说明                                                                                                     |
| -------- | -------------------------------------------------------------------------------------------------------- |
| `target` | 放进哪个节点                                                                                             |
| `detail` | 放在哪里。`type` 是 `'Children'` 时，`index` 是序号，`valid` 是能不能放；是 `'Prop'` 时，`name` 是属性名 |
| `event`  | 对应的 [LocateEvent](#locateevent)                                                                       |
| `clone`  | 用另一个事件复制一份                                                                                     |
