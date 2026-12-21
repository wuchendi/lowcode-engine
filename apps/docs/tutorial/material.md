# 做一个物料：折叠面板

把自己的 Vue 3 组件接进设计器：能拖动、能设置、能往里面放别的组件。

![画布上的折叠面板](/guide/material-panel.png)

会用到：属性、列表、插槽、容器、事件和放置规则。

## 1. 创建项目

```bash
pnpm create @cdlab996/lowcode my-materials --vue 3
cd my-materials
pnpm install
```

`src/x-button` 是示例组件，可以保留。

## 2. 写组件

新建 `src/x-panel/x-panel.vue`，就是一个普通的 Vue 组件：

<<< @/snippets/materials/panel/x-panel.vue

在 `src/index.ts` 里导出，名字是 `XPanel`：

```ts
export { default as XButton } from './x-button/x-button.vue'
export { default as XPanel } from './x-panel/x-panel.vue'
```

## 3. 写描述

在旁边新建 `src/x-panel/meta.ts`。整体的结构是：

```ts
import type { ComponentMetadata } from '@cdlab996/lowcode-types'

const meta: ComponentMetadata = {
  componentName: 'XPanel', // 和导出的名字一致
  title: '折叠面板',
  group: '我的组件',
  category: '布局',
  configure: {
    props: [], // 属性面板
    component: {}, // 能怎么放
    supports: {}, // 样式、事件
  },
  snippets: [], // 组件库里的内容
}

export default meta
```

### 属性面板

组件的每个属性写一个字段：

<<< @/snippets/materials/panel/meta.ts#props

| 组件里                | 描述里                                                                      |
| --------------------- | --------------------------------------------------------------------------- |
| `title`               | 输入框                                                                      |
| `status`              | 只有两个值，用单选按钮                                                      |
| `tags`                | 列表，每一项是对象，见 [ArraySetter](/setters/list#每一项是对象)            |
| `<slot name="extra">` | `SlotSetter`，字段名和插槽名相同，见 [SlotSetter](/setters/code#slotsetter) |

`defaultValue` 要和组件里的默认值一致，面板上显示的才是实际的效果。

### 容器和事件

<<< @/snippets/materials/panel/meta.ts#component

- `isContainer` 表示可以往里面放组件，内容出现在默认插槽里。空的时候，画布会显示“拖拽组件或模板到这里”。
- `nestingRule` 不让面板里再放面板。拖动时，不允许的位置不会出现插入的提示线。
- `emit('toggle')` 对应事件 `onToggle`。
- `supports.style` 让“样式”标签页出现。组件只有一个根元素，样式会自动加在它上面。

### 组件库里的内容

<<< @/snippets/materials/panel/meta.ts#snippets

每一项是组件库里的一格，拖进画布时插入它的 `schema`。常用的几种状态可以各写一个。

## 4. 在设计器里使用

```bash
pnpm dev
```

它构建物料，并在 `http://127.0.0.1:9000` 提供文件。

打开[设计器](https://lowcode-engine.pages.dev/?runtime=vue3)，在“物料”面板里填 `http://127.0.0.1:9000/assets.json`，点“添加物料”：

![添加物料](/guide/material-pane.png)

浏览器询问是否允许访问本地网络时，选允许。

## 5. 检查

在组件库里找到“我的组件”，把折叠面板拖进画布，逐项确认：

1. 修改标题，画布马上更新。双击画布上的标题，也可以直接改。
2. 状态改成“警告”，边框变成黄色。
3. 给“标签”添加一项，标题旁边出现标签。
4. 打开“右侧内容”，右上角出现可以拖入的区域。
5. 拖一个按钮到面板里。再拖一个折叠面板，放不进去。
6. “事件”里有 `onToggle`。

改了代码之后，刷新设计器就能看到新的版本。

## 6. 发布

```bash
pnpm build
```

把 `dist` 放到静态服务上，在设计器里填它的 `assets.json` 地址。放到 CDN 的做法见[构建器](/materials/builder)。

## 换成 Vue 2.7 或 React

描述的写法完全相同，只有组件不同：

- Vue 2.7：创建时用 `--vue 2`。
- React：默认插槽换成 `children`，`extra` 换成同名的属性，事件换成 `onToggle` 属性。项目的配置见[第一个物料](/materials/first-material#react-物料)。
