# 20261215-0531-v4-canvas-workbench 4.0 phase 5: canvas protocol, host split, workbench

- **status**: completed
- **createdAt**: 2026-12-15 05:31
- **approvedAt**: 2026-12-15 05:32
- **relatedTask**: 20261215-0531-v4-canvas-workbench

## Context

Phase 5 of the 4.0 plan
([20261214-0344-v4-architecture](20261214-0344-v4-architecture.md)). Phase 4
already moved `designer` and `editor-skeleton` onto the services and gave
them one `dispose()`. What is left, measured on `7628b6c5`:

- **The canvas protocol is the designer's classes.** `renderer/react` and
  `renderer/vue-core` type the host as `BuiltinSimulatorHost`. They reach
  through it into `host.project`, `host.designer.componentsMap` and the
  document model. `ISimulatorHost` types components with React, so the Vue
  simulator redeclares two members and casts itself three times.
- **The handshake is implicit.** The host writes `window.LCSimulatorHost`,
  waits for the frame's `load` event and then reads
  `window.SimulatorRenderer`. It ends a renderer with a fake `beforeunload`
  event, which each renderer has to listen for.
- **The React renderer depends on the designer's `utils`**, which has an antd
  peer. 38 KB of its sources end up in the React canvas bundle, the context
  menu included. The asset loader, the drag cursor, the native selection and
  `buildComponents` exist twice: in `utils`, and in `protocol` or `vue-core`.
- **`host.ts` has 1852 lines** and does six jobs: settings, frame and
  resources, DOM events, geometry, drop location, renderer connection.
- **Code without effect:**
  - Host members: `getNearByContainer` (always null), `isAcceptable` (always
    false), `createComponent`, `getComponentContext` (throws), `setSuspense`,
    `disableHovering`.
  - `stopAutoRepaintNode` / `enableAutoRepaintNode` set a flag that nothing
    reads.
  - The options `thisRequiredInJSE`, `enableStrictNotFoundMode` and
    `renderEnv`, and the `notFoundComponent`, `faultComponent` and
    `faultComponentMap` config keys: no renderer reads them.
  - The default `simulatorUrl` points to `react-simulator-renderer.js`, which
    no package builds.
- **`editor-skeleton`** builds its ten areas with ten copies of the same
  code. `Widget`, `Dock` and `PanelDock` each have their own visible /
  disabled state. `DialogDock` is declared but never created.

## Proposal

### Canvas protocol: `@cdlab996/lowcode-shared/canvas`

A new entry of `shared`, without React, Vue or designer types. It is an entry
of its own so that the Vue bundles do not load the React bindings. Sketch:

```ts
/** What the designer offers a canvas. */
interface CanvasHost {
  /** The frame has its own reactive system: read `state` in `fn`. */
  effect(fn: () => void): () => void
  readonly state: CanvasState
  openDocument(id: string): void
  setInstances(docId: string, nodeId: string, instances: unknown[] | null): void
  /** Called once by the renderer bundle, when it has loaded. */
  connect(create: (host: CanvasHost) => CanvasRenderer): void
}

/** Everything a canvas reads: no way on to the project or the designer. */
interface CanvasState {
  readonly documents: CanvasDocument[]
  readonly currentDocument: CanvasDocument | null
  readonly designMode: 'design' | 'live'
  readonly device: string
  readonly locale: string
  readonly layout?: object
  readonly libraryMap: Record<string, string>
  readonly componentsMap: Record<string, unknown>
  readonly messages: Record<string, Record<string, string>>
  readonly appHelper?: object
  readonly utils?: unknown[]
  readonly constants?: object
  readonly requestHandlers?: object
}

/** What a canvas offers the designer. Instances are opaque to it. */
interface CanvasRenderer {
  load(assets: Asset): Promise<void>
  loadAsyncLibrary(libraries: Record<string, unknown>): Promise<void>
  render(): void
  rerender(): void
  getComponent(name: string): unknown
  getClosestNodeInstance(from: unknown, nodeId?: string): CanvasInstance | null
  findDOMNodes(instance: unknown): (Element | Text)[] | null
  getClientRects(element: Element | Text): DOMRect[]
  setDragging(state: 'move' | 'copy' | null): void
  setNativeSelection(enabled: boolean): void
  dispose(): void
}
```

- `CanvasDocument` and `CanvasNode` hold the few members the canvases use:
  id, file name, root, `getNode`, `export`, the two change events, parent,
  and what the empty-container placeholder asks. They replace `DesignNode`
  of `renderer-core`.
- **One global, one handshake.** The host puts `window.lowcodeCanvas` into
  the frame and the bundle calls `lowcodeCanvas.connect(create)`.
  `LCSimulatorHost` and `SimulatorRenderer` go. The host calls `dispose()`
  directly, so the fake `beforeunload` goes too. A bundle that loads without
  connecting is an error that names the URL; today the canvas stays empty.
- **`simulatorUrl` is required**; without it the engine reports that it is
  missing.
- The helpers both sides need (drag cursor, native selection) move to the
  same entry. The asset loader stays in `protocol` and the copy in `utils`
  goes.
- **The React renderer drops `utils` and `designer`**; the Vue packages drop
  `designer`. What they still need moves to `protocol`, or into the renderer
  if only one uses it.

### Host split: `designer/src/canvas`

`builtin-simulator` becomes `canvas`, and `BuiltinSimulatorHost` becomes
`CanvasController`. It keeps the settings, the renderer connection and
`dispose()`, and delegates to:

| Module         | Job                                                                          |
| -------------- | ---------------------------------------------------------------------------- |
| `frame.ts`     | mounts, replaces and releases the iframe and writes its document             |
| `resources.ts` | libraries to assets, async and added libraries, the first-load wait          |
| `instances.ts` | node instances, DOM nodes, rects, element to node, scroll to node            |
| `drop.ts`      | drop container and location; its geometry is plain functions with unit tests |
| `events.ts`    | mouse down and select, hover, double click, context menu                     |

Each module takes what it needs as arguments, not the whole host, so it can
be tested with a small stub. The overlays (`bem-tools`) and live editing use
the same modules. No file of the folder is over 400 lines afterwards.

The code without effect listed above is deleted, with its options and types.

### Workbench

- `@cdlab996/lowcode-editor-skeleton` becomes `@cdlab996/lowcode-workbench`
  (`packages/engine/workbench`), without an alias.
- The areas come from one table (name, kind, exclusive, default). One base
  class holds the visible / disabled state of `Widget`, `Dock` and
  `PanelDock`. `DialogDock` and the dead branches go.
- The **CSS class names stay** (`lc-simulator-*`, `lc-workbench-*`): users
  style them, and the E2E checks select by them.

### Steps

Each step passes `pnpm lint`, `pnpm lint:type` and `pnpm test` and is
committed on its own.

1. **Delete the code without effect** (host, options, repaint flags, default
   simulator URL).
   → verify: unit tests; no reader left for each removed name.
2. **Canvas protocol**: the entry in `shared`, the host implements it, both
   renderers use only it, new handshake.
   → verify: one contract suite run against the real host with a stub
   renderer, and against the React, Vue 2.7 and Vue 3 renderers with a stub
   host; no renderer manifest lists `designer`. Full E2E.
3. **React renderer without `utils`**, duplicated helpers merged.
   → verify: no `utils` source in the React bundles; their size is recorded
   before and after.
   Result: no source of `utils` is left. `react.js` 79,267 → 72,150 bytes,
   `react-simulator.js` 97,161 → 89,931 bytes (from the start of the phase).
4. **Host split.**
   → verify: the present host tests pass against the modules; new unit tests
   for the drop geometry (row, inline, empty container, edge, locked, nested).
   Open, select and drag timings on a 1000-node page no worse. Full E2E.
   Result: the timings are equal within the noise. CPU time with 1000 nodes,
   before → after, the better of two runs: React open 1023 → 1025 ms, select
   1260 → 1231 ms, drag 6217 → 6195 ms; Vue 3 open 1111 → 1132 ms, select
   1237 → 1253 ms, drag 5740 → 5778 ms.
5. **Workbench**: rename and reduction, docs.
   → verify: full E2E on the three runtimes, `engines.spec.ts` included.
   Result: `skeleton.ts` 505 → 309 lines. The checks written first found two
   bugs, now fixed: hiding a widget was announced as showing it, and showing
   an open area closed it. Full E2E: 506 passed, 3 skipped.

## Risks

- **Reactive timing across frames.** The canvases now read `state` instead
  of the models. Its members are getters over the same refs, so `effect`
  tracks the same reads; the contract suite checks each member for an update.
- **Canvas reload.** Replacing a frame depends on the order of `pagehide`,
  disposal and the new frame. `canvas-reload.spec.ts` and the ten
  create / dispose rounds cover it.
- **Drop behaviour.** `locate` has few unit tests today. The geometry tests
  are written against the present code first, then the code moves.
- **Simulator bundles of third parties** stop working: they must call
  `connect`. This goes into the migration guide of phase 6.

## Scope

`packages/shared`, `packages/engine/*`, `packages/renderer/*`,
`packages/protocol` (asset loader), `apps/designer`, `e2e`, the docs.

Not in it: the plugin-facing names (`ctx.skeleton`, `project.simulatorHost`,
`onSimulatorRendererReady`), which change once, in phase 6, with the plugin
and setter interfaces; `node.ts` and the document model; the schema format;
the look of the workbench.

## Alternatives

- **Messages (`postMessage`) instead of shared objects.** It would allow a
  canvas on another origin, but every geometry read during a drag would
  become asynchronous. Not needed by any goal of 4.0.
- **Keeping the package name `editor-skeleton`.** It saves a rename in 16
  files. The target of the 4.0 plan names the layer `workbench`, and the
  packages change names in 4.0 anyway.
