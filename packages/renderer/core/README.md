# @cdlab996/lowcode-renderer-core

The runtime of the LowCode Engine without a framework: the React and Vue
renderers are adapters on it, so a schema behaves the same on each.

## Install

```bash
pnpm add @cdlab996/lowcode-renderer-core
```

## Exports

- `createRoot(schema, { app, reactivity, props })`: the scope of a page,
  block or component (`this` of its expressions, methods and lifecycles):
  `state`, `setState`, the methods, `props`, `$` / `$refs`, the data
  sources, `i18n` / `currentLocale`, `utils` and `constants`. Runs
  `constructor`, loads the `isInit` data sources and adds the CSS; the
  adapter calls the other lifecycles with `run` and reports refs with
  `setRef`.
- `instancesOf(node, scope)`: the shown instances of a node, one per loop
  item whose condition holds, with its scope.
- `evaluateNode(node, scope, makeSlot)`: the evaluated props, the named
  slots, the default content and the `ref` of a node; `textOf(child,
  scope)` the text of a text, expression or i18n child.
- `Reactivity`: the primitives the adapter brings (`vueReactivity` for
  `@vue/reactivity`), so its framework tracks what each component reads.
