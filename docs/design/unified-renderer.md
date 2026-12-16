# Renderers: one runtime, three adapters

One runtime without a framework, `@cdlab996/lowcode-renderer-core`
(`packages/renderer/core`), reads a page, block or component schema; the
React renderer (`packages/renderer/react`) and one Vue core for Vue 2.7 and
Vue 3 (`packages/renderer/vue-core` with the adapters `vue2` / `vue3`) are
adapters on it. How a schema is read lives in `@cdlab996/lowcode-protocol`,
which the code generator uses too. See [../architecture.md](../architecture.md)
for where they sit in the designer.

## Packages

```
packages/protocol/          @cdlab996/lowcode-protocol: schema reading, guards,
                            expressions, i18n lookup, assets, data source core
packages/renderer/
  core/                     @cdlab996/lowcode-renderer-core: root scope, node
                            evaluation, design store, reactivity contract
  react/                    @cdlab996/lowcode-react
    src/runtime/            the React adapter (Renderer)
    src/simulator/          the canvas (`./simulator` entry)
  vue-core/                 @cdlab996/lowcode-vue-core
    src/adapter.ts          VueAdapter / RouterAdapter, setAdapter / getAdapter
    src/renderer/           the Vue adapter (Renderer, node vnodes), component
                            building, low-code components
    src/simulator/          the canvas
  vue2/                     @cdlab996/lowcode-vue2: Vue 2.7 adapter, re-exports the core
  vue3/                     @cdlab996/lowcode-vue3: Vue 3 adapter, re-exports the core
```

## What the runtime owns

- **Root scope** (`createRoot`): `this` of the expressions, methods,
  lifecycles and data source handlers, the same on every adapter:
  `state` / `setState`, the methods, `computed` values, `watch`ers,
  `props` (of a block or component root), `$` / `$refs`, the data
  sources, `i18n` / `currentLocale`, `utils`, `constants`. It runs
  `constructor`, starts the watchers, loads the `isInit` data sources and
  adds the CSS; the adapter calls `componentDidMount`,
  `componentDidUpdate`, `componentWillUnmount` and `componentDidCatch`. A
  component that throws is left out until its props change; the rest of the
  page stays.
- **Nodes**: `instancesOf` (loop items whose condition holds, each with its
  scope), `evaluateNode` (props, named slots, default content, `ref`),
  `textOf`.
- **Design store**: the live schema of each designer node on the canvas,
  in the adapter's reactivity, so a node change renders the nodes that
  read it.
- **Reactivity**: the adapter brings `reactive`, `shallowReactive`, `set`,
  `nextTick`, `computed` and `watch` of its framework, so the framework
  tracks what each component reads. React uses `@vue/reactivity`; Vue its
  own (Vue 2 adds keys through the adapter's `set`).

Pages are not converted between frameworks: the source panel keeps each
framework's own code (React hooks, Vue `setup()`), and both are read into
the same schema members.

## What each adapter owns

| Concern         | React (`@cdlab996/lowcode-react`)                                              | Vue (`@cdlab996/lowcode-vue-core` + adapter)                                      |
| --------------- | ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| node output     | an element with the evaluated props, cached in a `computed` per instance       | the component vnode, made in the render of the node's container                   |
| props           | as evaluated                                                                   | `v-model[:arg]`, `onUpdateXxx` events, `v-xxx` directives, `className` as `class` |
| slots           | elements, or render functions for slots with params                            | slot functions (Vue 2: scoped slots marked with `markScopedSlot`)                 |
| canvas          | instances through a `NodeMark` view or the element `ref`; placeholders by meta | instances through stable `ref` / vnode hook props; placeholder, `noPlaceholder`   |
| canvas router   | `react-router` memory history                                                  | vue-router through the `RouterAdapter` (3 for Vue 2.7, 5 for Vue 3)               |
| browser bundles | Vite: `dist/js/react.js` (`window.LowCodeReact`), `dist/js/react-simulator.js` | tsdown UMD: `renderer.umd.js`, `simulator.umd.js` (both `window.LCVueRenderer`)   |

Both take the same `Renderer` props: `schema`, `components`, `app`
(`locale()`, `messages`, `utils`, `constants`, `requestHandlers`), `props`
and `design` (the canvas). A root without a component of its own renders
`div.lce-<root>` with the class of its file name.

Both simulators implement `CanvasRenderer` of
`@cdlab996/lowcode-shared/canvas`, whose suite
(`shared/tests/canvas/renderer-contract.ts`) runs against React, Vue 2.7 and
Vue 3. The bundle connects to the designer with `connectCanvas(create)`,
reads `host.state` inside `host.effect`, reports component instances with
`host.setInstances` and answers `getClosestNodeInstance` / `findDOMNodes`
for selection and outlines. A
change of the page's code (state, methods, lifecycles, data sources, CSS,
computed values, watchers) renders the page anew.

## Vue: one core, two adapters

Vue 2.7 ships the Composition API, so `defineComponent`, `reactive`,
`computed`, `watch` and the lifecycle hooks are common to both versions.
The core uses only those and calls the `VueAdapter`
(`vue-core/src/adapter.ts`) for the rest:

| Concern    | Vue 2.7                                          | Vue 3                              |
| ---------- | ------------------------------------------------ | ---------------------------------- |
| vnode data | `VNodeData` (`props`/`attrs`/`on`/`scopedSlots`) | flat props, `Fragment`, directives |
| mount      | `new Vue(...)`                                   | `createApp(...)`                   |
| router     | vue-router 3                                     | vue-router 5                       |
| `v-model`  | `model` option / `value` + `input`               | `modelValue` + `update:modelValue` |

- **Render**: `h(type, flatProps, slots)` with Vue 3 style props and slot
  functions; `text()`; `Fragment`; `PassThrough`. Vue 2 converts the flat
  props in `vue2/src/vnode-data.ts`.
- **Reactivity gaps**: `set` / `del` for adding and removing reactive keys.
- **Directives**: `registerDirective(name, directive)` for `v-<name>` props.
- **Components**: `isComponent`, `normalizeComponent`, `wrapTag`, `modelOf`.
- **Instances**: `instanceProps`, `refsOf`, `instanceId`, `isAlive`,
  `domNodesOf`, `portalsOf`.
- **App**: `mount`; the **router** (`RouterAdapter`) is installed by the
  full entry only, so preview pages do not load vue-router.

Every node renders as the vnode of its own component: there is no wrapper
between a parent and its children, so libraries that read
`slots.default()` vnodes or walk `$parent` / `$children` see what they
expect. Instance props are cached per node key, and no slots object is
passed when a node has no slots: a new function or slots object makes Vue
update the child on every parent render. Vue 2 renders a component again
only for the props its render reads, so the `Renderer` moves its `props`
into the root's reactive props with a watcher.

## Tests

- `renderer-core`: the runtime, and the conformance fixtures
  (`core/tests/conformance`) on a plain DOM adapter.
- `engine-react`, `engine-react-simulator`: the React adapter (the
  fixtures, the generated pages against the renderer) and its canvas.
- `vue2`, `vue3`: the Vue core suites (the fixtures included) with each
  version's `vue`, `vue-router` and adapter (`vue-core/tests/setup`); the
  Vue 2 vnode data conversion has its own suite in `vue2/tests`.
- `protocol`: the protocol helpers and the data source core.
