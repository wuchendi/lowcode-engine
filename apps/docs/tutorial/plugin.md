# 写一个插件：页面检查

给设计器加一个面板，列出页面上的问题：没有绑定事件的按钮、没有地址的图片。点“定位”选中对应的组件，页面改好后，问题自动消失。

![页面检查](/guide/page-check.png)

会用到：面板、读取节点、命令、快捷键，以及插件之间的配合。需要先有[自己的设计器](/start/quick-start)。

完整的代码在一个文件 `page-check.tsx` 里，下面分段说明。

## 1. 检查规则

<<< @/snippets/extend/page-check.tsx#rules{tsx}

`check()` 从根节点开始，一层一层往下检查。`node.getPropValue()` 读取组件的属性，没有设置时是 `undefined`。

## 2. 面板

<<< @/snippets/extend/page-check.tsx#pane{tsx}

- `useEngine()` 取到当前的引擎。
- `observer` 让面板跟着页面更新。`check()` 读过的节点和属性有任何一个变了，面板就重新渲染，所以这里没有“刷新”按钮，也没有写监听。
- `node.select()` 选中节点，`canvas.scrollToNode()` 滚动到它的位置。

## 3. 组成插件

<<< @/snippets/extend/page-check.tsx#plugin{tsx}

- `workbench.add()` 加一个左侧面板，图标出现在左侧栏。`contentProps` 传给面板组件。
- 打开面板写成了命令 `pageCheck:open`，快捷键和其他插件都可以调用。
- `setup` 的第二个参数是选项。它是可选的，所以可以直接使用，也可以用 `.with()` 增加规则。
- 返回值是给其他插件用的。

## 4. 交给引擎

```ts
import { PageCheck } from './page-check'

const engine = createEngine({
  // ...
  plugins: [
    // 其他插件
    PageCheck.with({
      rules: [
        {
          component: 'Form.Item',
          text: '表单项没有字段名',
          test: (node) => !node.getPropValue('name'),
        },
      ],
    }),
  ],
})
```

重新构建后刷新页面，左侧栏多了一个对勾图标。拖入一个按钮，打开面板，就能看到第一个问题。

## 5. 给其他插件使用

发布之前先检查：有问题就打开面板，没有问题才发布。

<<< @/snippets/extend/page-check.tsx#use{tsx}

`dependencies` 保证 `PageCheck` 先执行。`plugins.get(PageCheck)` 得到它的返回值，类型也是对的。

## 移除时会怎样

面板、命令和快捷键都是通过 `ctx` 注册的，插件移除时自动清理，不用写代码。

## 再进一步

- 面板的更多选项：[工作台](/extend/workbench)。
- 读写节点：[画布和节点](/extend/canvas)。
- 插件的完整说明：[插件](/extend/plugins)。
