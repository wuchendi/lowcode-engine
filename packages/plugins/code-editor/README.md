# @cdlab996/lowcode-plugin-code-editor

Source panel for the LowCode Engine designer: the page's JavaScript and
`index.css`, as a React class component or a Vue component.

## Install

```bash
pnpm add @cdlab996/lowcode-plugin-code-editor
```

Peer dependencies: `@ant-design/icons` (`^6.3.4`), `antd` (`^6.7.2`),
`react` (`^19.3.1`), `@cdlab996/lowcode-engine`, `@cdlab996/lowcode-types`.

## Usage

```ts
import { createEngine } from '@cdlab996/lowcode-engine'
import CodeEditor from '@cdlab996/lowcode-plugin-code-editor'

const engine = createEngine({
  container,
  plugins: [CodeEditor.with({ framework: 'react' })], // or 'vue2', 'vue3'
})
```

Exports: the plugin (default, plugin name `codeEditor`), `getFramework`,
`insertBlockCode` and the `BlockCode`, `Framework`,
`FrameworkName`, `SourceResult` types; `./style.css` holds the panel styles
(the entry imports it).

On save, the code is read into the root schema (`state`, `methods`,
`lifeCycles`, `css`) and kept in `meta.originCode`. Code that cannot be read
is not saved; the panel shows why.

Two events open the panel: `codeEditor:addFunction` with `{ functionName,
template? }` adds a function to the code (the event binding dialog emits it),
`codeEditor:showFunction` with `{ functionName }` goes to one.

## Blocks

`insertBlockCode(framework, material, root, name, { state, functions })`
returns the page with the code of a block added to its source
(`Framework.insertBlock`): nothing else in the source changes, and a source
that cannot be extended throws an `Error` for the user.

- React: `state` becomes the key `name` of the `useState({ ... })` object
  (added when missing), the functions go to the end of the page function;
  their `state` / `setState` take the names the page uses.
- Vue: `const <name> = reactive(state)` and the functions go into `setup()`,
  before its `return { ... }`, which gets their names.

Emit `codeEditor:insertBlock` with `{ documentId, name, code }` after saving
such a page: the panel shows the new code, or adds the block to its unsaved
edits (on save at the latest, when they cannot be read yet).
`ctx.plugins.get(CodeEditor)?.unsavedCode()` is the code of the panel while it
has unsaved edits.

## React

```js
import { useEffect, useState } from 'react'
import { usePage } from 'lowcode'

export default function Page(props) {
  const [state, setState] = useState({ count: 0 })
  const { dataSourceMap } = usePage()

  useEffect(() => {
    load()
    return () => {}
  }, [])

  async function load() {
    const list = await dataSourceMap.list.load()
    setState({ list })
  }

  function increase() {
    setState({ count: state.count + 1 })
  }
}
```

- `useState({ ... })`: the page state; literals stay values, other
  expressions (`Date.now()`) are kept as expressions.
- `useEffect(() => { ... }, [])` runs on mount (`componentDidMount`), the
  function it returns on unmount (`componentWillUnmount`).
- The functions of the page (declarations, `const f = () => {}`) are its
  methods, which event bindings call.
- `usePage()` gives the page context: `utils`, `constants`,
  `dataSourceMap`, `reloadDataSource`, `i18n`, ...
- The React renderer runs a page as a class: on save, the references to
  `state`, `setState`, `props`, the names of `usePage()` and the page
  functions become `this.<name>` (names declared inside a function keep
  theirs); a page saved without source is written back in this form.
- Plain JavaScript: JSX, `return`, other hooks, effects with dependencies
  and other top-level code are refused.

## Vue

`vue2` / `vue3` select the Vue and vue-router declarations of the editor
(Vue 2.7 + vue-router 3, or Vue 3 + vue-router 5); they load on demand.

A page is written with the Composition API and read into the schema on
save; the Options API is refused:

| Source                                                                          | Schema                                                                                                |
| ------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `const x = ref(literal)`                                                        | `state.x`; `x.value` is `this.state.x`                                                                |
| `const x = reactive({ ... })`                                                   | `state.x`; `x.y` is `this.state.x.y`                                                                  |
| `const x = computed(fn)`                                                        | `computed.x`; `x.value` is `this.x`                                                                   |
| `watch(source, handler, options)`                                               | an entry of `watch`                                                                                   |
| function declarations                                                           | `methods`                                                                                             |
| `onBeforeMount`, `onMounted`, `onUpdated`, `onBeforeUnmount`, `onErrorCaptured` | `constructor`, `componentDidMount`, `componentDidUpdate`, `componentWillUnmount`, `componentDidCatch` |
| `props: [...]` or `props: { ... }`                                              | `meta.props`; `props.x` is `this.props.x`                                                             |
| `usePage()` members                                                             | `this.<member>`                                                                                       |

A page saved without source is written back in this form. Event handlers
created from the designer go into `setup()` and its returned object.

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
