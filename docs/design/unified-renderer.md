# Renderers: React and Vue

Two renderer implementations read the same schema: the React renderer
(`packages/renderer/react`) and one Vue core for Vue 2.7 and Vue 3
(`packages/renderer/vue-core` with the adapters `vue2` / `vue3`). What both
must agree on lives in `@cdlab996/lowcode-protocol`, which the code
generator uses too. See [../architecture.md](../architecture.md) for where
they sit in the designer.

## Packages

```
packages/protocol/          @cdlab996/lowcode-protocol: schema reading, guards,
                            expressions, i18n lookup, assets, data source core
packages/renderer/
  react/                    @cdlab996/lowcode-react-renderer
    src/core/               renderer core over a React-like runtime (adapter)
    src/index.ts            binds the core to React (default export: the renderer)
    src/simulator/          the canvas (`./simulator` entry)
  vue-core/                 @cdlab996/lowcode-vue-core
    src/adapter.ts          VueAdapter / RouterAdapter, setAdapter / getAdapter
    src/shared/             designer environment, i18n (no `vue` import)
    src/context/            renderer context and current-node injection
    src/renderer/           Renderer, Page / Block / Component renderers, leaf,
                            root scope, data source, component building
    src/simulator/          the canvas
  vue2/                     @cdlab996/lowcode-vue2: Vue 2.7 adapter, re-exports the core
  vue3/                     @cdlab996/lowcode-vue3: Vue 3 adapter, re-exports the core
```

## What they share (protocol)

| Concern              | Protocol export                                                                                  | React | Vue |
| -------------------- | ------------------------------------------------------------------------------------------------ | :---: | :-: |
| node schema reading  | `splitNodeSchema`, `loopArgsOf`, `isNodeSchemaLike`, `isNodeData`, `fileClassNameOf`, `isJSSlot` |  yes  | yes |
| events and `v-model` | `isEventKey`, `normalizeEventKey`, `modelOf`                                                     |   —   | yes |
| data sources         | `createDataSourceManager` (`fetch`, `jsonp`, `requestHandlersMap`)                               |  yes  | yes |
| i18n lookup          | `getI18nMessage` (both format with `intl-messageformat`)                                         |  yes  | yes |
| expressions          | `evaluateExpression`, `parseExpression`, `parseSchema`, `parseSlotScope`                         |   —   | yes |
| asset loading        | `AssetLoader`                                                                                    |   —   | yes |

The code generator reads schemas through `splitNodeSchema`, `loopArgsOf`,
`modelOf`, `eventNameOf`, `isEventKey`, `fileClassNameOf`,
`isNodeSchemaLike` and `withGlobalDataHandler`, and copies the data source
core into generated projects. A schema feature is changed in the protocol
first; the conformance suites render fixtures with each renderer and with the
generated code and compare the output:
`packages/renderer/vue-core/tests/conformance` (both Vue versions) and
`packages/renderer/react/tests/core/conformance`.

Both simulators implement the engine's `BuiltinSimulatorRenderer` contract
(types from `@cdlab996/lowcode-designer`): the bundle installs
`window.SimulatorRenderer`, reads the host from `window.LCSimulatorHost`,
renders each document of the project as a route of an in-memory router,
reports component instances with `host.setInstance` and answers
`getClosestNodeInstance` / `findDOMNodes` for selection and outlines.

## Where they differ

| Concern            | React (`@cdlab996/lowcode-react-renderer`)                                                               | Vue (`@cdlab996/lowcode-vue-core` + adapter)                                              |
| ------------------ | -------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| framework binding  | `adapter.setRuntime()` with React's `Component`, `createElement`, ... (`src/index.ts`)                   | `setAdapter()` / `setRouterAdapter()` when `@cdlab996/lowcode-vue2` / `-vue3` is imported |
| renderers          | class components from factories: Page, Block, Component, Addon, Temp, Div                                | Composition API components: Page, Block, Component (`renderer/renderers`)                 |
| design-mode nodes  | each component wrapped in the `leafWrapper` HOC (`core/hoc/leaf.tsx`)                                    | no wrapper: node state (`renderer/leaf.ts`) is read where the node's vnode is created     |
| expressions        | own `parseExpression` (`core/utils/common.ts`: `this` -> `__self`, `with ($scope)`)                      | protocol `evaluateExpression` (`rewriteThis` scanner, cached per source)                  |
| `this` of a schema | the renderer class instance (`state`, `setState`)                                                        | the renderer component's public instance (see "Runtime scope")                            |
| canvas router      | `react-router` with a `history` memory history                                                           | vue-router through the `RouterAdapter` (3 for Vue 2.7, 5 for Vue 3)                       |
| canvas assets      | `AssetLoader` of `@cdlab996/lowcode-utils`                                                               | `AssetLoader` of the protocol                                                             |
| browser bundles    | Vite: `dist/js/react-renderer.js` (`window.LowCodeReactRenderer`), `dist/js/react-simulator-renderer.js` | tsdown UMD: `renderer.umd.js`, `simulator.umd.js` (both `window.LCVueRenderer`)           |
| page libraries     | React, ReactDOM, lodash from page globals                                                                | Vue from the page; everything else inlined in the UMD bundles                             |

## Vue: one core, two adapters

Vue 2.7 ships the Composition API, so `defineComponent`, `ref`, `reactive`,
`computed`, `watch`, `provide` / `inject`, `getCurrentInstance` and the
lifecycle hooks are common to both versions. The core uses only those and
calls the `VueAdapter` (`vue-core/src/adapter.ts`) for the rest:

| Concern    | Vue 2.7                                          | Vue 3                              |
| ---------- | ------------------------------------------------ | ---------------------------------- |
| vnode data | `VNodeData` (`props`/`attrs`/`on`/`scopedSlots`) | flat props, `Fragment`, directives |
| mount      | `new Vue(...)`                                   | `createApp(...)`                   |
| router     | vue-router 3                                     | vue-router 5                       |
| `v-model`  | `model` option / `value` + `input`               | `modelValue` + `update:modelValue` |

The adapter contract:

- **Render**: `h(type, flatProps, slots)` with Vue 3 style props (`onX`,
  `class`, `style`, `key`, `ref`, `v-name:arg.mod` directives) and slot
  functions; `text()`; `Fragment`; `PassThrough`. Vue 2 converts the flat
  props in `vue2/src/vnode-data.ts`.
- **Reactivity gaps**: `set` / `del` for adding and removing reactive keys.
- **Directives**: `registerDirective(name, directive)` for `v-<name>` props
  (`buildComponents` registers the `directives` a loaded library exports).
- **Components**: `isComponent`, `normalizeComponent`, `wrapTag` (native
  tags and functional components), `modelOf` (`v-model` prop and event).
- **Instances**: `unmountedHook`, `refsOf`, `onCreated`, `instanceId`,
  `isAlive`, `domNodesOf`.
- **App**: `mount`.
- **Router** (`RouterAdapter`, installed by the full entry only):
  `RouterView`, `createMemoryRouter`. The renderer-only entry (`./runtime`,
  `renderer.umd.js`) leaves it out, so preview pages do not load vue-router.

The adapter is module state of the core, so an application has exactly one
core: the distributions keep it external in their ESM builds (and inline it
only in the UMD bundles). Both distributions export the same API, so pages
and materials do not branch on the Vue version.

### Runtime scope

`this` of a page, block or component schema is the renderer component's
public instance. Setup returns the bindings, so `state` (merged with
`initData`), `initComputed`, refs from `initInject` and the data source
bindings become reactive instance properties in both versions; methods and
context are assigned through the public instance.

Order follows the options API (`renderer/root-scope/index.ts`): `initModule`,
`beforeCreate`, `setup`, `initInject`, methods, data, `initComputed`,
`initProvide`; `initWatch`, the initial data source load and `created` run
in the adapter's `onCreated`, once the bindings are on the instance.
`initProps` and `initEmits` are applied when the schema's component is
defined (`renderer/schema-component.ts`). `setup` may be async: rendering
waits for it.

### Rendering model

Every node renders as the vnode of its own component (`h(comp, props,
slots)`); there is no wrapper component between a parent and its children,
so libraries that read `slots.default()` vnodes or walk `$parent` /
`$children` see what they expect.

- `renderer/leaf.ts` is the node state, not a component: it splits the
  schema into props and slots and, in design mode, subscribes to the
  designer node (`onPropChange` / `onChildrenChange`). A change re-renders
  the node's container and Vue patches what changed.
- Instances reach the simulator through a `ref` and the adapter's
  `unmountedHook`; an unmount reports `null`. Both are cached per node key,
  and no slots object is passed when a node has no slots: a new function or
  slots object makes Vue update the child on every parent render.
- `inject` does not see a `provide` of the same component, so the renderer
  context is passed explicitly inside one setup.
- Vue 2: default slot content without slot props is passed as children;
  slots with params are marked with `markScopedSlot`.

### Simulator

`createSimulatorRenderer(host)` has no import-time side effects;
`installSimulatorRenderer()` (run by `simulator.umd.js`) exposes it as
`window.SimulatorRenderer`. `setupDesignerEnvironment(project, { vue })`
(`./designer` entry) makes the canvas load Vue before the simulator.

## Tests

- Vue: `vitest.config.ts` runs the core suites twice (projects `vue2` and
  `vue3`), each with its own `vue`, `vue-router` and adapter
  (`vue-core/tests/setup/vue{2,3}.ts`); the Vue 2 vnode data conversion has
  its own suite in `vue2/tests` (project `vue2`).
- React: projects `engine-react-core` (`tests/core`, including the
  conformance suite), `engine-react` (`tests/renderer`) and
  `engine-react-simulator` (`tests/simulator`).
- Protocol: project `protocol` (`packages/protocol/tests`, including the
  data source core).
