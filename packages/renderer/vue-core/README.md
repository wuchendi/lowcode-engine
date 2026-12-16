# @cdlab996/lowcode-vue-core

Vue-version independent core of the LowCode Engine renderer and designer
simulator: the Vue adapter of `@cdlab996/lowcode-renderer-core`, which
gives every framework the same `this` (state, methods, computed values,
watchers, lifecycles, data sources, i18n). Applications install `@cdlab996/lowcode-vue2` or
`@cdlab996/lowcode-vue3`: both depend on this package and re-export its API
with their adapter installed (importing them calls `setAdapter()`). The
framework-agnostic helpers (schema reading, guards, expressions, asset
loading) live in `@cdlab996/lowcode-protocol`, shared with the code
generator.

Use the core directly only to share code between the two Vue versions (a
library written against the renderer API); import a distribution first so an adapter is set.

```bash
pnpm add @cdlab996/lowcode-vue3   # or @cdlab996/lowcode-vue2
```

Inside the repository the package exports its TypeScript sources (tests,
type-checks and `pnpm dev` use them directly); `publishConfig` points the
published package at the tsdown build in `dist`.

## Entries

| Entry             | Content                                                             |
| ----------------- | ------------------------------------------------------------------- |
| `.`               | `./runtime` plus the designer simulator (`createSimulatorRenderer`) |
| `./runtime`       | adapter, renderer, component building                               |
| `./designer`      | `setupDesignerEnvironment(canvas, { vue })` for the designer page   |
| `./simulator.css` | canvas styles                                                       |

`vue` (`^2.7.16 || ^3.5.47`) is an optional peer dependency: `./designer` does
not import it.

## Layout

```text
src/
  adapter.ts        VueAdapter: the per-version operations (h, text, mount,
                    set/del, refs, model, directives, instanceProps, route
                    guards), set by the vue2 / vue3 packages with
                    setAdapter(); RouterAdapter (simulator only), set with
                    setRouterAdapter()
  renderer/
    renderer.ts     <Renderer>: the root of renderer-core, its lifecycles
                    on the Vue hooks, the root node
    node.ts         node vnodes: Vue props (v-model, events, directives),
                    slots, refs, the canvas placeholder and instances
    reactivity.ts   renderer-core reactivity on Vue's
  shared/           designer environment
  simulator/        designer canvas: document instances, node lookup,
                    builtin components
```

## Rendering model

- Every node renders as its component's vnode (`h(comp, props, slots)`):
  there is no wrapper component, so a component sees its children's vnodes
  and instances (libraries reading `slots.default()` or `$children` work).
- Loops render their items as sibling vnodes; the condition is evaluated
  for each item, with the loop arguments in scope.
- On the canvas (`design`) a node's schema comes from the design store of
  renderer-core, which follows the designer node; it is read where the
  node's vnode is created, so a change re-renders the node's container.
  Instances are reported through stable `ref` and unmount-hook props.
- An empty container gets a placeholder child in design mode. A component that
  cannot take one sets `configure.component.noPlaceholder` in its meta: it
  gets no slot and the class `lc-container-empty`, which gives it a size.
- Vue 2: default slot content without slot props is passed as children (as
  templates do), so `$slots.default` holds the rendered vnodes. Slots with
  params are marked with `markScopedSlot`.

## Schema semantics

`@cdlab996/lowcode-protocol` (`packages/protocol/src/schema.ts`) holds the
rules both the renderer and the code generator follow
(children prop vs node children, `JSSlot` props, `onUpdateXxx` events,
`v-model[:arg]`, loop arguments, the global `dataHandler`).
`tests/conformance` renders the shared fixtures of renderer-core on both
Vue versions; every adapter renders them to the same HTML.

## Tests

The suites in `tests/` run twice, once per Vue version (`vitest.config.ts`
at the repository root: projects `vue2` and `vue3`), with the adapter of
that version installed (`tests/setup`).

```bash
pnpm exec vitest run --project vue2 --project vue3
```

`tests/helpers/mount-renderer.ts` mounts a `Renderer` (on a test canvas
with `testDesign`) and builds test components that work on both versions.

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
