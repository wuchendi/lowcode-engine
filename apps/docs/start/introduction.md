# 介绍

LowCode Engine 是一个拖拽搭页面的引擎。左边是组件库，中间是画布，右边是属性面板，搭好的页面存成一份 JSON，叫 **schema**。

引擎自己不带组件，也不规定页面用什么框架。它提供的是设计器的骨架：文档模型、拖拽、撤销、面板和插件系统。组件由**物料**提供，画布由**渲染器**提供，其余功能由**插件**提供。

## 组成

```text
设计器页面
├─ 引擎        @cdlab996/lowcode-engine      模型、工作台、插件系统
├─ 插件        @cdlab996/lowcode-plugin-*    组件库、源码、数据源、出码……
├─ 设置器      @cdlab996/lowcode-setters     属性面板里的输入框、开关、颜色……
└─ 画布（iframe）
   ├─ 渲染器   @cdlab996/lowcode-react / -vue3 / -vue2
   └─ 物料     @cdlab996/lowcode-materials-*
```

画布是一个 iframe，用什么框架渲染由放进去的渲染器决定。所以换成 Vue 页面时，设计器和插件都不用换，只换渲染器和物料。

## 三种画布

| 画布     | 渲染器                    | 现成的物料                             |
| -------- | ------------------------- | -------------------------------------- |
| React 19 | `@cdlab996/lowcode-react` | Ant Design 6                           |
| Vue 3    | `@cdlab996/lowcode-vue3`  | Element Plus、Vant 4、Ant Design Vue 4 |
| Vue 2.7  | `@cdlab996/lowcode-vue2`  | Element UI、Vant 2、Ant Design Vue 1   |

三种画布的 schema 格式相同，但组件库不同，组件名和属性对不上，所以项目不能在画布之间互转。

## 页面怎么上线

两种方式：

- **渲染**：运行时加载 schema，用渲染器显示。改了页面不用重新发布应用。见[预览和渲染](/run/render)。
- **出码**：把 schema 生成成 Vite 项目，之后当普通代码维护。见[出码](/run/codegen)。

## 许可证

AGPL-3.0。修改引擎之后通过网络提供服务，需要按 AGPL 公开修改后的源码。用在商业产品里之前，先确认这一点。
