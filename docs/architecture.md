# Architecture

What the packages are, how they depend on each other and how a schema flows
from the designer to the canvas, the preview and generated code. The
renderers are detailed in
[design/unified-renderer.md](./design/unified-renderer.md); decisions and
pitfalls are in [changelog.md](./changelog.md).

## Layers

A pnpm monorepo (`pnpm-workspace.yaml`). Every published package is named
`@cdlab996/lowcode-*` (the scaffold is `@cdlab996/create-lowcode`); the app,
`packages/style` and `packages/tsconfig` are private.

```
packages/protocol        schema helpers and the data source core (no dependencies)
packages/engine/*        the designer engine (React): types, utils, core,
                         designer, workbench, shell, plugin-command,
                         plugin-designer, plugin-outline-pane, engine
packages/renderer/*      react (React 19), vue-core + vue2 (Vue 2.7) / vue3 (Vue 3)
packages/plugins/*       designer plugins, the setters (setters) and the small
                         plugins (essentials)
packages/materials/*     antd (React, antd 6); antd-vue1, element-ui, vant2 (Vue 2.7);
                         antd-vue4, element-plus, vant4 (Vue 3)
apps/designer            one designer for Vue 2.7, Vue 3 and React
packages/tools/*         code-generator, material-builder, create-lowcode
packages/style           shared Tailwind entry of the designer UI (private)
packages/tsconfig        tsconfig presets: base / engine / vue / react / node (private)
```

| Directory                         | Package                                                                                                                                                                               |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/protocol`               | `@cdlab996/lowcode-protocol`                                                                                                                                                          |
| `packages/engine/<name>`          | `@cdlab996/lowcode-<name>` (`types`, `utils`, `designer`, `workbench`, `shell`, `plugin-command`, `plugin-designer`, `plugin-outline-pane`, `engine`)                                 |
| `packages/engine/core`            | `@cdlab996/lowcode-engine-core`                                                                                                                                                       |
| `packages/shared`                 | `@cdlab996/lowcode-shared`                                                                                                                                                            |
| `packages/renderer/core`          | `@cdlab996/lowcode-renderer-core`                                                                                                                                                     |
| `packages/renderer/react`         | `@cdlab996/lowcode-react`                                                                                                                                                             |
| `packages/renderer/vue-core`      | `@cdlab996/lowcode-vue-core`                                                                                                                                                          |
| `packages/renderer/vue2`, `vue3`  | `@cdlab996/lowcode-vue2`, `@cdlab996/lowcode-vue3`                                                                                                                                    |
| `packages/plugins/setters`        | `@cdlab996/lowcode-setters`                                                                                                                                                           |
| `packages/plugins/<name>`         | `@cdlab996/lowcode-plugin-<name>` (`base-monaco-editor`, `code-editor`, `code-generator`, `components-pane`, `datasource-pane`, `essentials`, `inject`, `project`, `schema`, `zh-en`) |
| `packages/materials/<name>`       | `@cdlab996/lowcode-materials-<name>`                                                                                                                                                  |
| `packages/tools/code-generator`   | `@cdlab996/lowcode-code-generator` (CLI `lowcode-codegen`)                                                                                                                            |
| `packages/tools/material-builder` | `@cdlab996/lowcode-material-builder` (CLI `lowcode-material`)                                                                                                                         |
| `packages/tools/create-lowcode`   | `@cdlab996/create-lowcode` (CLI `create-lowcode`)                                                                                                                                     |
| `apps/designer`                   | `@cdlab996/lowcode-designer-app`                                                                                                                                                      |

## Dependency direction

Dependencies point down the layers: protocol <- engine <- renderers,
plugins, code generator <- designer app. The graph of `workspace:`
dependencies (`dependencies`, `peerDependencies` and `devDependencies` of
every `package.json`) has no cycles. The tools stand beside the layers: the
code generator (protocol, types) is a runtime dependency of
`plugin-code-generator` and `plugin-code-editor`; the material builder is a
build-time dependency (materials, `engine`, `react`, `setters` and
the root read its `globals` Vite plugin); `create-lowcode` stands alone.

| Package                              | Workspace dependencies (runtime; dev-only in brackets)                                                                                           |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `protocol`                           | —                                                                                                                                                |
| `types`                              | protocol                                                                                                                                         |
| `utils`                              | protocol, shared, types                                                                                                                          |
| `engine-core`                        | protocol, shared, types, utils                                                                                                                   |
| `designer`                           | engine-core, protocol, shared, types, utils                                                                                                      |
| `workbench`                          | designer, engine-core, protocol, shared, types, utils                                                                                            |
| `shell`                              | designer, engine-core, workbench, shared, types, utils                                                                                           |
| `plugin-command`                     | engine-core, protocol, types, utils                                                                                                              |
| `plugin-designer`                    | designer, engine-core, protocol                                                                                                                  |
| `plugin-outline-pane`                | engine-core, protocol, types, utils                                                                                                              |
| `engine`                             | designer, engine-core, workbench, plugin-command, plugin-designer, plugin-outline-pane, protocol, shared, shell, types, utils (material-builder) |
| `shared`                             | protocol                                                                                                                                         |
| `renderer-core`                      | protocol, shared                                                                                                                                 |
| `react`                              | protocol, renderer-core, shared (material-builder)                                                                                               |
| `vue-core`                           | protocol, renderer-core, shared, types                                                                                                           |
| `vue2`                               | protocol, vue-core                                                                                                                               |
| `vue3`                               | vue-core                                                                                                                                         |
| `code-generator`                     | protocol, types                                                                                                                                  |
| `plugin-*`, `setters`                | engine API, types, utils, protocol, base-monaco-editor, code-generator (see each `package.json`)                                                 |
| materials                            | (material-builder, types)                                                                                                                        |
| `material-builder`, `create-lowcode` | —                                                                                                                                                |
| `designer-app`                       | the plugins, types (engine, renderers, materials, setters, style)                                                                                |

- Inside one package, runtime imports stay acyclic and a package never
  imports its own entry at runtime (Biome sorts imports, so initialization
  must not depend on import order).
- Plugins use the public engine API (`@cdlab996/lowcode-engine`, a peer or
  dev dependency; `window.LowCodeEngine` at runtime) and reach the engine
  they are in through their context (`ctx`, `useEngine()`); they
  never import engine internals and never import Vue.
- Packages depend on each other with `workspace:*` (peers `workspace:^`);
  only the browser bundles inline other packages. Every public package is
  released under one version (`pnpm release`).

## Runtime globals

The designer page, the canvas iframe and the preview page share globals
instead of bundling the libraries twice. Browser bundles read them through
the `globals()` Vite plugin of `@cdlab996/lowcode-material-builder/globals`
(`PAGE_GLOBALS`: `react` -> `React`, `react-dom` -> `ReactDOM`, `lodash` ->
`_`), which also covers `require()` calls of bundled CommonJS code.

| Global                        | Set by                                                                                        |
| ----------------------------- | --------------------------------------------------------------------------------------------- |
| `LowCodeEngine`               | the engine's UMD bundle (`packages/engine/engine`, `dist/js/engine-core.js`)                  |
| `React`, `ReactDOM`           | `dist/js/react.js` / `dist/js/react-dom.js` of the engine package (React 19 has no UMD build) |
| `antd`, `icons`, `dayjs`, `_` | the UMD builds of antd, `@ant-design/icons`, dayjs and lodash                                 |
| `LowCodeEngineExt`            | the setters' IIFE bundle (`packages/plugins/setters`, `dist/setters.js`)                      |
| `LowCodeReact`                | `react.js` of `@cdlab996/lowcode-react` (preview)                                             |
| `LCVueRenderer`               | `renderer.umd.js` / `simulator.umd.js` of `@cdlab996/lowcode-vue2` / `-vue3`                  |
| `Vue`                         | Vue's runtime build, loaded into the canvas and the preview                                   |
| `lowcodeCanvas`               | the engine, in the canvas iframe: the simulator bundle calls its `connect`                    |

Materials are UMD bundles too: each exposes its `library` global (for
example `Cdlab996LowcodeMaterialsAntd`) and reads `Vue`, `React`,
`ReactDOM` and `LCVueRenderer` from the page (`DEFAULT_EXTERNALS` of the
material builder).

## Protocol

`@cdlab996/lowcode-protocol` is framework agnostic and has no runtime
dependencies. It holds what the renderers and the code generator must agree
on:

- schema guards (`isJSExpression`, `isJSFunction`, `isJSSlot`,
  `isI18nData`, `isNodeSchema`, ...) and schema reading (`splitNodeSchema`,
  `modelOf`, `eventNameOf`, `loopArgsOf`, `fileClassNameOf`,
  `withGlobalDataHandler`, ...);
- expressions (`evaluateExpression`, `parseExpression`, `parseSchema`,
  `rewriteThis`), i18n lookup (`getI18nMessage`), asset loading
  (`AssetLoader`, `loadScript`, `evaluateScript`) and the lookup of
  components in the loaded libraries (`findComponent`, `getSubComponent`,
  `componentSchemaOf`);
- the data source core (`./data-source`).

`@cdlab996/lowcode-types` builds the engine's protocol and API types on it.

### Data source core

One implementation (`packages/protocol/src/data-source`) for the React
renderer, the Vue renderer and generated projects.
`createDataSourceManager(dataSource, context)` returns `dataSource`
(`this.dataSource[id](params)`, loads without writing to the scope),
`dataSourceMap` (`this.dataSourceMap[id]`: `data`, `error`, `status`,
`load`) and `reloadDataSource`. The container supplies a
`DataSourceContext`: `parse` (evaluates schema values against its scope),
`setState`, optional `requestHandlersMap`, `scope` and `reactive` (Vue
passes `shallowReactive`). Built-in request handlers are `fetch` and
`jsonp`; handlers of `requestHandlersMap` take precedence. `isInit` items
load on creation: the `isSync` ones in list order, the others in parallel.

The protocol build emits it a second time as `dist/data-source.mjs`, one
file without imports, which the code generator copies into generated
projects.

## Engine

The engine (`packages/engine/*`) is a React application; it does not render
schemas itself.

- `types`: protocol and public API types.
- `utils`: helpers shared by the engine packages (schema checks, logger,
  context menu).
- `core` (`engine-core`): event bus, config, plugin manager, commands, setters
  registry, hotkeys, intl and shared widgets.
- `designer`: document model (project, documents, nodes, props, history),
  drag and drop, selection, settings fields and the canvas (`src/canvas`).
- `workbench`: areas, panels and widgets of the designer page,
  including the settings pane.
- `shell`: the public models handed to plugins (`project`, `workbench`,
  `material`, `setters`, `canvas`, ...).
- `plugin-command`, `plugin-designer`, `plugin-outline-pane`: built-in
  plugins (commands, canvas, outline tree).
- `engine`: `createEngine()`, the inner plugins and the public exports. Its
  UMD bundle is the module as `window.LowCodeEngine`;
  `window.LowCodeEngine.version` is the package version
  (`VERSION_PLACEHOLDER`).

The engine UI is antd 6, read from `window.antd`.

## Designer app and the simulator

`apps/designer` is one designer for every runtime:
`?runtime=vue2|vue3|react` (`src/runtime.ts`, default `react`) selects what
the canvas loads, the asset package (`src/assets/assets-{react,vue2,vue3}.json`),
a few runtime-only plugins (`src/plugins/registry.ts`), the code generator
options and where the project is stored. The top bar switch saves the project and
reloads with another runtime.

```
designer page (index.html)
│  /runtime/vendor/{react,react-dom,lodash,dayjs,antd,antd-icons,engine-core}.js
│  /runtime/setters/setters.js                       window.LowCodeEngineExt
│  src/editor.ts: createEngine({ container, config, plugins }),
│                 setupDesignerEnvironment (Vue only), engine.start();
│                 the engine is window.lowcodeEngine
│  plugin-project init: material.setAssets(assets-<runtime>.json)
▼
canvas iframe (the engine's `CanvasController`)
   environment     React: window.React / ReactDOM from the parent page
                   Vue:   /runtime/vue{2,3}/vue.js (setupDesignerEnvironment)
   simulator       /runtime/react/simulator.{js,css}     react-simulator
                   /runtime/vue{2,3}/simulator.{js,css}  simulator.umd.js
   assets          packages of the asset package, e.g. /materials/<name>/index.js
```

- The designer sets `window.lowcodeCanvas` in the iframe and loads
  the environment, the asset packages and the simulator bundle. The bundle
  calls `lowcodeCanvas.connect(create)`; the canvas it creates renders the
  current document, reports the component instances of the nodes and finds
  their DOM nodes. Both sides know each other only by the types of
  `@cdlab996/lowcode-shared/canvas` (`CanvasHost`, `CanvasState`,
  `CanvasRenderer`). The host waits for the libraries, then calls
  `render()`, and `dispose()` before the frame goes. A bundle that does not
  connect, and a missing `simulatorUrl`, are errors on the console.
- Materials are listed in the asset package: `packages` (URL and `library`
  global of each bundle) and `components` (inline metas or a `meta.js` URL
  with its `exportName`). `@cdlab996/lowcode-plugin-project` loads the
  package of the runtime, and its materials plugin adds third-party
  materials at runtime by the URL of their `assets.json`.
- The preview page (`preview.html`, `src/preview.ts`, `src/preview/`)
  renders the saved project: Vue loads `vue.js` and
  `/runtime/vue{2,3}/renderer.js` (`window.LCVueRenderer`, no simulator, no
  vue-router); React loads React, ReactDOM and lodash from
  `/runtime/vendor/` and `/runtime/react/renderer.js`
  (`window.LowCodeReact`).
- Pages, low-code components, blocks, materials, the canvas locale, save /
  export / import / reset / preview and project storage come from
  `@cdlab996/lowcode-plugin-project` (`createProjectPlugins`, configured in
  `src/project.ts`); storage is `localStorage` per runtime by default.

### Served files

`apps/designer/vite.config.mts` (`runtimeFiles`) and
`scripts/vite/designer.ts` (`commonRuntimeFiles`, `designerRuntime`) map
routes to package files:

| Route                                                       | File                                                                                                      |
| ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `runtime/vendor/*`                                          | React / ReactDOM globals and the engine bundle (engine package), lodash, dayjs, antd, `@ant-design/icons` |
| `runtime/setters/setters.{js,css}`                          | `packages/plugins/setters/dist`                                                                           |
| `runtime/vue{2,3}/vue.js`                                   | Vue's runtime build                                                                                       |
| `runtime/vue{2,3}/{renderer,simulator}.js`, `simulator.css` | `packages/renderer/vue{2,3}/dist`                                                                         |
| `runtime/react/{renderer,simulator}.js`, `simulator.css`    | `@cdlab996/lowcode-react` `dist/js`, `dist/css`                                                           |
| `materials/<name>/`                                         | `packages/materials/<name>/dist` (`index.js`, `index.css`, `meta.js`, `assets.json`, screenshots)         |

The dev and preview servers serve them from the packages; a production
build copies them into `dist`. The site makes no third-party requests:
fonts, images and icon sprites ship with the package that uses them, and
Monaco is bundled as ESM (`src/monaco.ts`, registered with
`setMonacoLoader` in `src/editor.ts`) and loads when the first editor opens.
The E2E checks fail on any third-party request (`e2e/designer.spec.ts`).

## Code generation

`@cdlab996/lowcode-code-generator` (`generateProject(schema, options)`, CLI
`lowcode-codegen <schema.json> --framework <vue|react>`) turns a project
schema into a Vite project:

- `{ framework: 'vue', vue: 2 | 3 }`: Vue SFCs (`App.vue`, pages in
  `src/pages`, blocks and components in `src/components`) and
  `vue-router` (3 for Vue 2.7, 5 for Vue 3).
- `{ framework: 'react' }` (`src/react/`): React 19, `src/main.jsx`, function
  components with JSX in `src/pages/*.jsx` and `src/components/*.jsx`,
  routes with `react-router` 8.
- Both get `src/lowcode/`: `data-source.js` (the protocol's
  `dist/data-source.mjs`), `index.js` (the page context: data sources,
  `utils`, `constants`, i18n) and `project.js`. Generated projects do not
  depend on any package of this repository.
- Component imports come from the `codegen` manifest the material builder
  writes into each material's `assets.json` (component -> export of the
  library, styles, dependency versions).

Generated code reads schemas through the same protocol helpers as the
renderers; `packages/renderer/react/tests/renderer/codegen-conformance`
renders the generated React pages against the renderer.
`@cdlab996/lowcode-plugin-code-generator` is the designer's top bar button
(preview and zip download); the designer passes its runtime
(`{ framework: 'vue', vue }` or `{ framework: 'react' }`).

## Materials

```
library docs (pinned version) ─► scripts/materials ─► src/lowcode/*/meta.ts, src/index.ts
                                                       │  lowcode-material build
                                                       ▼
                                     dist/index.js  dist/meta.js  dist/assets.json
```

Metas are generated from the docs of the library version each material
pins, checked against that version by the `materials` tests and rendered
one by one in the E2E checks. Third-party materials use the same builder
(`@cdlab996/create-lowcode` scaffolds a Vue 2.7 or Vue 3 project).

## Build and dev pipeline

- Packages build with tsdown (ESM, `.mjs` + `.d.mts`; dependencies and peers
  external). Browser bundles use Vite library builds or tsdown UMD:
  - `engine`: `tsdown && vite build` (UMD `dist/js/engine-core.js`,
    `dist/css/engine-core.css`) plus `vite.globals.config.ts` for
    `dist/js/react.js` and `dist/js/react-dom.js`;
  - `react`: `tsdown && vite build && vite build --mode simulator`
    (`dist/js/react.js`, `dist/js/react-simulator.js`);
  - `vue2` / `vue3`: tsdown, ESM plus the UMD `renderer.umd.js` and
    `simulator.umd.js` (everything but Vue inlined);
  - `setters`, `plugin-code-editor`: `vite build` and `tsc` for the types;
  - materials: `lowcode-material build --clean`.
- Inside the repository, engine packages, their tests, the engine UMD build
  and the React renderer resolve engine packages to their sources (`source`
  export condition); everything else reads `dist`.
- `apps/designer` builds with Vite (`index.html`, `preview.html`).

Root scripts (`package.json`):

| Script                | Command                                                                                                                             |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm build`          | `pnpm -r --filter "./packages/**" build`                                                                                            |
| `pnpm build:designer` | `pnpm -C apps/designer build`                                                                                                       |
| `pnpm dev`            | `turbo watch dev:build dev --filter=@cdlab996/lowcode-designer-app`                                                                 |
| `pnpm lint`           | `biome check`                                                                                                                       |
| `pnpm lint:type`      | `pnpm build && pnpm -r lint:type && tsc -p ./tsconfig.node.json && tsc -p ./e2e/tsconfig.json`                                      |
| `pnpm test`           | `vitest --run`                                                                                                                      |
| `pnpm test:e2e`       | `playwright test`                                                                                                                   |
| `pnpm check:publint`  | `pnpm -r --filter "./packages/**" --filter "!@cdlab996/lowcode-tsconfig" --filter "!@cdlab996/lowcode-style" exec publint --strict` |
| `pnpm prepare`        | `pnpm build` (runs on `pnpm install`)                                                                                               |
| `pnpm release`        | `bumpp`                                                                                                                             |
| `pnpm format`         | `biome format --write`                                                                                                              |
| `pnpm clean`          | `bash ./scripts/clean.sh`                                                                                                           |

`pnpm dev` runs two persistent tasks of the designer app (`turbo.json`):
`dev:build` (`vite build --watch --mode development`) and `dev`
(`nsl run -n lowcode -c -- vite preview --mode development --port NSL_PORT --strictPort`,
served at `http://lowcode.localhost:<port>`). Both depend on `^build`, so
turbo builds every workspace dependency of the app first and, in watch mode,
rebuilds a package when its files change. The preview server reloads open
pages when the designer build or a served package build changes.

`pnpm test` runs the Vitest projects of `vitest.config.ts`: `engine-*`
(engine packages and the React renderer: `engine-react-core`,
`engine-react`, `engine-react-simulator`), `protocol`, `vue2`, `vue3` (the
Vue core suites once per Vue version), `plugins`, `designer`, `materials`
and `tools`.

`pnpm test:e2e` runs the Playwright suite in `e2e/` once per designer
runtime (projects `vue2`, `vue3` and `react` of `playwright.config.ts`).
