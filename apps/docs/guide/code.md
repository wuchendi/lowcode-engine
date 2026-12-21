# 源码面板

页面的状态、方法、生命周期和样式写在这里。每个页面、每个低代码组件各有一份。

![源码面板](/guide/code.png)

- `index.js`：页面代码。React 画布写函数组件，Vue 画布写 `defineComponent` 加 `setup()`。
- `index.css`：样式，对整个页面生效。

写完点右上角的“保存”，画布会用新的代码重新渲染。

## 一个例子

点按钮加一，超过 9 次后不能再点：

::: code-group

```js [React]
import { useState } from 'react'

export default function Page(props) {
  const [state, setState] = useState({ count: 0 })

  function increase() {
    setState({ count: state.count + 1 })
  }

  function isFull() {
    return state.count > 9
  }
}
```

```js [Vue]
import { computed, defineComponent, ref } from 'vue'

export default defineComponent({
  setup() {
    const count = ref(0)
    const isFull = computed(() => count.value > 9)

    function increase() {
      count.value += 1
    }

    return { count, isFull, increase }
  },
})
```

:::

保存后，按钮的 `onClick` 绑定 `increase`，“按钮失效状态”绑定 `this.isFull()`（React）或 `this.isFull`（Vue）。

## 和普通组件代码的区别

页面的结构在画布里，所以代码里**没有 JSX，也没有模板**。面板读取你写的状态和函数，存进 schema，画布和出码用的都是读取的结果。因此能写的是框架语法的一部分：

| 可以                                        | 不可以                           |
| ------------------------------------------- | -------------------------------- |
| 状态、方法、生命周期                        | JSX、`return` 元素、`<template>` |
| React：一个 `useState({ … })`               | React：其他 hook、自定义 hook    |
| Vue：`ref`、`reactive`、`computed`、`watch` | Vue：Options API                 |
| 从 `lowcode` 导入 `usePage`                 | TypeScript                       |

写了不支持的内容，面板会说明原因，并且不保存，原来的代码还在。

完整的规则：[React 页面代码](/page-code/react)、[Vue 页面代码](/page-code/vue)。

## 样式

在 `index.css` 里写类名：

```css
.toolbar {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}
```

保存后，选中组件，在“样式”的“类名绑定”里选择 `toolbar`。

页面最外层的类名是 `lce-page`，可以用它设置整个页面的背景和边距。

## 页面加载时执行

::: code-group

```js [React]
useEffect(() => {
  // 页面显示后
  return () => {
    // 离开页面时
  }
}, [])
```

```js [Vue]
onMounted(() => {
  // 页面显示后
})

onBeforeUnmount(() => {
  // 离开页面时
})
```

:::

只是请求接口的话不用写，把[数据源](/guide/data-source)设成自动请求就行。
