# 样式

组件自己的样式和类名不用写字段。描述里打开 `supports.style` 和 `supports.className`，“样式”标签页里就会有这两个设置器：

```ts
configure: { supports: { style: true, className: true } }
```

下面的写法用于组件的其他样式属性，例如 `bodyStyle`。

## StyleSetter

![文字和边框](/setters/style.png){width=308}

<<< @/snippets/setters/style.ts#style

存一个样式对象：`{ fontSize: '14px', textAlign: 'center' }`。

| 选项                  | 默认   | 说明                                                                                              |
| --------------------- | ------ | ------------------------------------------------------------------------------------------------- |
| `showModuleList`      | 全部   | 显示哪几组：`background`、`border`、`font`、`layout`、`position`                                  |
| `isShowCssCode`       | `true` | 显示源码编辑，可以直接写 CSS                                                                      |
| `unit`                | `'px'` | 数字的单位                                                                                        |
| `layoutPropsConfig`   |        | 布局：`showDisPlayList`（可选的 `display`）、`isShowPadding`、`isShowMargin`、`isShowWidthHeight` |
| `fontPropsConfig`     |        | 文字：`fontFamilyList`，可选的字体                                                                |
| `positionPropsConfig` |        | 定位：`isShowFloat`、`isShowClear`                                                                |

设置过的项，名字是蓝色的。

## ClassNameSetter

![类名](/setters/class-name.png){width=300}

<<< @/snippets/setters/style.ts#class-name

没有选项。可以输入任意类名，也可以从页面 CSS 里已有的类名中选择。存的是用空格分开的字符串：`'card wide'`。
