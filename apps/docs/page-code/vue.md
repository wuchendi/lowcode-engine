# Vue 页面代码

Vue 画布的源码面板里，页面写成 `defineComponent` 加 `setup()`：

<<< @/snippets/page-code/vue.js

![源码面板](/guide/code.png)

## 保存时发生了什么

代码不会整段执行。保存时它被解析成 schema 里的状态、方法和生命周期，画布和出码读的都是解析结果：

| 代码                              | schema        | 在绑定里          |
| --------------------------------- | ------------- | ----------------- |
| `const x = ref(0)`                | `state.x`     | `this.state.x`    |
| `const x = reactive({ … })`       | `state.x`     | `this.state.x`    |
| `const x = computed(fn)`          | `computed.x`  | `this.x`          |
| `watch(source, handler, options)` | `watch`       |                   |
| `function add() {}`               | `methods.add` | `this.add()`      |
| `props: ['name']`                 | `meta.props`  | `this.props.name` |

所以能写的是 Vue 语法的一个子集。写了子集之外的内容，例如 Options API，面板会报错，并且不保存。

## 生命周期

支持这五个：

| Vue               | schema                 |
| ----------------- | ---------------------- |
| `onBeforeMount`   | `constructor`          |
| `onMounted`       | `componentDidMount`    |
| `onUpdated`       | `componentDidUpdate`   |
| `onBeforeUnmount` | `componentWillUnmount` |
| `onErrorCaptured` | `componentDidCatch`    |

schema 里用 React 的名字，是因为三种画布共用一种格式。

## usePage()

从 `'lowcode'` 导入，取数据源、多语言和工具函数。**必须解构**：

```js
const { dataSourceMap, i18n, utils } = usePage() // 可以
const page = usePage() // 报错，不保存
```

可以取的内容见[绑定里的 this](/page-code/this)。

## 低代码组件的属性

编辑低代码组件时，用 `props` 声明它接收的属性：

<<< @/snippets/page-code/vue-component.js

## 样式

`index.css` 是页面样式，对整个页面生效。页面根元素的类名是 `lce-page`。

## 类型提示

Vue 3 画布带 Vue 3 和 vue-router 5 的类型，Vue 2.7 画布带 Vue 2.7 和 vue-router 3 的。代码本身是 JavaScript，不能写 TypeScript。
