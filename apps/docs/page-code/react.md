# React 页面代码

React 画布的源码面板里，页面写成一个函数组件：

<<< @/snippets/page-code/react.js

界面由画布决定，所以没有 `return`，也不能写 JSX。

## 保存时发生了什么

保存时代码被解析成 schema 里的状态、方法和生命周期：

| 代码                         | schema                 | 在绑定里           |
| ---------------------------- | ---------------------- | ------------------ |
| `useState({ count: 0 })`     | `state`                | `this.state.count` |
| `useEffect(() => { … }, [])` | `componentDidMount`    |                    |
| 它返回的函数                 | `componentWillUnmount` |                    |
| `function add() {}`          | `methods.add`          | `this.add()`       |
| `props.name`                 |                        | `this.props.name`  |

## 和普通 React 不一样的地方

- **状态放在一个对象里。** `useState` 的参数是整个页面的状态，只写一个。
- **`setState` 是合并。** `setState({ count: 1 })` 不会丢掉 `list`。
- **`useEffect` 只能写一个，依赖是空数组。** 有依赖的 effect 会报错。
- **没有其他 hook。** `useMemo`、`useRef` 和自定义 hook 都不支持。
- **`usePage()` 必须解构。** `const page = usePage()` 会报错。

写了不支持的内容，面板会说明原因，并且不保存。

## 样式

`index.css` 是页面样式，对整个页面生效。页面根元素的类名是 `lce-page`。
