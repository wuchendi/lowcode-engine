# @cdlab996/lowcode-plugin-code-editor

Source panel for the LowCode Engine designer: the page's JavaScript and
`index.css`, as a React class component or a Vue component.

## Install

```bash
pnpm add @cdlab996/lowcode-plugin-code-editor
```

Peer dependencies: `@ant-design/icons` (`^6.3.4`), `antd` (`^6.7.2`),
`react` (`^19.3.1`), `@cdlab996/lowcode-types`.

## Usage

```ts
import { plugins } from '@cdlab996/lowcode-engine'
import CodeEditor from '@cdlab996/lowcode-plugin-code-editor'

await plugins.register(CodeEditor, { framework: 'react' }) // or 'vue2', 'vue3'
```

Exports: the plugin (default, plugin name `codeEditor`), `getFramework` and
the `Framework`, `FrameworkName`, `SourceResult` types; `./style.css` holds
the panel styles (the entry imports it).

On save, the code is read into the root schema (`state`, `methods`,
`lifeCycles`, `css`) and kept in `meta.originCode`. Code that cannot be read
is not saved; the panel shows why. Event handlers created from the designer
(event binding dialog) are added to the code.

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

New pages start with the Composition API (`setup()`); pages written with the
Options API keep it. The bindings returned by `setup()` are saved in
`meta.setupBindings` (`{ state, methods }`), so the designer's binding
dialogs list them. They are read statically: names returned by an object
literal at the end of `setup()`; functions are methods, other values state,
with their initial value when it is a literal (`ref(1)`,
`reactive({ ... })`). Event handlers created from the designer go into
`setup()` and its returned object (or into `methods` for the Options API).

## License

[MIT](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
