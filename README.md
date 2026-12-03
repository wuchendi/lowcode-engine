# lowcode-engine

A maintained [LowCode Engine](https://github.com/alibaba/lowcode-engine): the
designer engine (React), its official designer plugins and data source
engine, and canvas renderers for **React** and for **Vue 2.7 / Vue 3**, with a
designer app for each.

- React designer: <https://lowcode-react.pages.dev/>
- Vue designer: <https://lowcode-vue.pages.dev/> (Vue 3) ·
  <https://lowcode-vue.pages.dev/?vue=2> (Vue 2.7)
- Usage guide of the Vue designer (Chinese): <https://wcd.pages.dev/posts/lowcode-engine-vue-guide/>
- Write-up of the Vue rebuild (Chinese): <https://wcd.pages.dev/posts/lowcode-engine-vue/>

![The Vue designer: components pane, canvas and settings pane](./docs/assets/designer.png)

## What is in it

- **The engine** (`packages/engine`) continues the official one, which is no
  longer maintained: document model, simulator host, drag and drop, the
  skeleton with its panels and settings pane, the plugin system and the
  public API exposed as `window.AliLowCodeEngine`. Its designer shell is
  React (React 16, Fusion).
- **The designer plugins** (`packages/plugins`): the official ones
  (components pane, data source pane, schema, undo / redo, language switch,
  canvas size, ref id, debug inject, Monaco editor) rebuilt here, and the
  plugins and setters written for this repository.
- **Renderers** (`packages/renderer`): the engine does not render schemas;
  the canvas loads a simulator renderer.
  - React: the official renderer core, React renderer and React simulator.
  - Vue: one renderer core for both Vue versions, written against the
    Composition API that Vue 2.7 and Vue 3 share, with what differs between
    the two (vnode data, instance internals, mounting, the router) behind a
    small adapter ([docs/design/unified-renderer.md](./docs/design/unified-renderer.md)).
- **Apps** (`apps`): `designer-react` (React canvas, Fusion materials) and
  `designer-vue` (Vue canvas, six Vue materials, `?vue=2|3`).
- **Materials and tooling** for Vue: six component-library materials, a
  material builder and scaffold, a schema to Vite + Vue code generator.

See [docs/architecture.md](./docs/architecture.md).

## Background

- The engine, its React renderers and the data source packages were created
  without upstream history from the newest public source of the official
  repositories (`lowcode-engine` `release/1.3.3-beta` merged with `develop`;
  `lowcode-datasource`); the npm releases 1.3.3 and 1.3.4 of the engine were
  published without public source. The official designer plugins come from
  `lowcode-plugins` and `lowcode-tools`. The licenses keep Alibaba's notice.
- The Vue packages replace eight older repositories (they stay available,
  frozen, and point here): a Vue 2.7 fork of the community Vue 3 renderer
  ([KNXCloud/lowcode-engine-vue](https://github.com/KNXCloud/lowcode-engine-vue)),
  and separate repositories for the setters, plugins, material tooling,
  materials and a demo designer. [docs/history.md](./docs/history.md) tells
  where that code comes from and why it was rebuilt;
  [docs/migration.md](./docs/migration.md) lists the old and new package
  names and the steps to move over.

## Which package

| You want to                                | Install                                                                                                 |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| build a designer                           | `@cdlab996/lowcode-engine` (API and `dist/js/engine-core.js`), plugins, a simulator renderer            |
| design React pages                         | `@cdlab996/lowcode-react-simulator-renderer` (`dist/js/react-simulator-renderer.js`) on the canvas      |
| render them in a page                      | `@cdlab996/lowcode-react-renderer` (also `dist/js/react-renderer.js`, `window.AliLowCodeReactRenderer`) |
| design Vue pages                           | `@cdlab996/lowcode-vue3` / `-vue2` (`dist/simulator.umd.js`) and `@cdlab996/lowcode-engine-ext-vue`     |
| render low-code pages in a Vue application | `@cdlab996/lowcode-vue3` or `@cdlab996/lowcode-vue2` (`dist/renderer.umd.js` without a bundler)         |
| offer a Vue component library              | a `@cdlab996/lowcode-materials-*` package; your own with `pnpm create @cdlab996/lowcode`                |
| turn a schema into a Vite + Vue project    | `@cdlab996/lowcode-code-generator` (API and `lowcode-codegen` CLI)                                      |

Every public package is released under the same version.

## Packages

### Engine

| Package                                 | Content                                                               |
| --------------------------------------- | --------------------------------------------------------------------- |
| `@cdlab996/lowcode-engine`              | public API (`init`, `plugins`, `project`, ...) and the browser bundle |
| `@cdlab996/lowcode-designer`            | document model, simulator host, drag and drop, settings               |
| `@cdlab996/lowcode-editor-core`         | editor, setters, hotkeys, intl, shared widgets                        |
| `@cdlab996/lowcode-editor-skeleton`     | areas, panels, widgets, settings pane                                 |
| `@cdlab996/lowcode-shell`               | public model layer handed to plugins                                  |
| `@cdlab996/lowcode-workspace`           | workspace mode                                                        |
| `@cdlab996/lowcode-plugin-command`      | built-in commands                                                     |
| `@cdlab996/lowcode-plugin-designer`     | the canvas plugin                                                     |
| `@cdlab996/lowcode-plugin-outline-pane` | outline pane                                                          |
| `@cdlab996/lowcode-types`               | protocol and API types                                                |
| `@cdlab996/lowcode-utils`               | utilities                                                             |
| `@cdlab996/lowcode-datasource-types`    | data source types of the protocol                                     |
| `@cdlab996/lowcode-datasource-engine`   | runs the data sources of a schema                                     |

`@cdlab996/lowcode-engine` also builds the whole engine for a page:
`dist/js/engine-core.js` (UMD, global `AliLowCodeEngine`) and
`dist/css/engine-core.css`. It reads `React`, `ReactDOM`, `PropTypes`, `Next`
(`@alifd/next`), `moment` and `_` (lodash) from page globals, and the default
setters from `window.AliLowCodeEngineExt` when present.

### Designer plugins

| Package                                       | Content                                                |
| --------------------------------------------- | ------------------------------------------------------ |
| `@cdlab996/lowcode-plugin-components-pane`    | components pane                                        |
| `@cdlab996/lowcode-plugin-datasource-pane`    | data source pane                                       |
| `@cdlab996/lowcode-plugin-schema`             | view and edit the page schema                          |
| `@cdlab996/lowcode-plugin-undo-redo`          | undo / redo buttons                                    |
| `@cdlab996/lowcode-plugin-zh-en`              | Chinese / English switch                               |
| `@cdlab996/lowcode-plugin-simulator-select`   | canvas device size                                     |
| `@cdlab996/lowcode-plugin-set-ref-prop`       | ref id field in the advanced settings                  |
| `@cdlab996/lowcode-plugin-inject`             | inject local materials and plugins; `injectAssets`     |
| `@cdlab996/lowcode-plugin-base-monaco-editor` | Monaco editor component of the plugins                 |
| `@cdlab996/lowcode-plugin-manual`             | help link                                              |
| `@cdlab996/lowcode-plugin-set-doc-url`        | component doc links                                    |
| `@cdlab996/lowcode-engine-ext-vue`            | setters and event / variable binding panels            |
| `@cdlab996/lowcode-plugin-directive-loading`  | `v-loading` setting (Vue)                              |
| `@cdlab996/lowcode-plugin-vue-code-editor`    | page source panel (Vue)                                |
| `@cdlab996/lowcode-plugin-code-generator`     | 出码: generate and download a Vite + Vue project (Vue) |

### Renderers

| Package                                      | Content                                                                   |
| -------------------------------------------- | ------------------------------------------------------------------------- |
| `@cdlab996/lowcode-renderer-core`            | React renderer core (page, block, component renderers)                    |
| `@cdlab996/lowcode-react-renderer`           | React renderer with Fusion                                                |
| `@cdlab996/lowcode-react-simulator-renderer` | React canvas (`window.SimulatorRenderer`)                                 |
| `@cdlab996/lowcode-vue-core`                 | Vue renderer and simulator core, schema rules (shared with the generator) |
| `@cdlab996/lowcode-vue2`, `-vue3`            | Vue 2.7 / Vue 3 adapters, renderer and simulator bundles                  |

The Vue renderer packages expose the same API for both versions:

| Entry                   | Content                                                                                                                |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `.`                     | `Renderer`, `rendererConfig`, `useRendererContext`, `buildComponents`, `AssetLoader`, `createSimulatorRenderer`, types |
| `./runtime`             | the same without the designer simulator (no vue-router)                                                                |
| `./designer`            | `setupDesignerEnvironment(project, { vue })` for the designer page (no Vue import)                                     |
| `dist/renderer.umd.js`  | browser bundle for preview pages: the `./runtime` API as `window.LCVueRenderer`                                        |
| `dist/simulator.umd.js` | designer canvas bundle: `window.LCVueRenderer` plus `window.SimulatorRenderer`                                         |
| `dist/simulator.css`    | canvas styles                                                                                                          |

Render a schema in a Vue application:

```ts
import {
  buildComponents,
  getAdapter,
  Renderer,
} from '@cdlab996/lowcode-vue3/runtime'

// libraryMap: package name -> UMD global; componentsMap: the schema's components
const components = buildComponents(libraryMap, componentsMap)
getAdapter().mount(
  Renderer,
  { schema, components },
  document.getElementById('app')!,
)
```

### Vue materials and tools

The six materials (`@cdlab996/lowcode-materials-element-ui`, `-vant2`,
`-antd-vue1` for Vue 2.7; `-element-plus`, `-vant4`, `-antd-vue4` for Vue 3),
`@cdlab996/lowcode-material-builder` (`lowcode-material` CLI),
`@cdlab996/create-lowcode` (`pnpm create @cdlab996/lowcode my-materials --vue 3`)
and `@cdlab996/lowcode-code-generator`.

## Layout

```
packages/
  engine/                 the designer engine (React)
    engine/               @cdlab996/lowcode-engine (API + engine-core.js)
    designer/ editor-core/ editor-skeleton/ shell/ workspace/ types/ utils/
    plugin-command/ plugin-designer/ plugin-outline-pane/
    datasource-types/ datasource-engine/
  plugins/                designer plugins (React)
  renderer/
    react-core/ react/ react-simulator/   React renderer and canvas
    vue-core/ vue2/ vue3/                 Vue renderer and canvas
  materials/              Vue component materials
  tools/                  code generator, material builder, scaffold
  tsconfig/               @cdlab996/lowcode-tsconfig (shared presets, private)
apps/
  designer-react/         React designer (Fusion materials)
  designer-vue/           Vue designer; `?vue=2` / `?vue=3` selects the version
e2e/                      Playwright checks of both designers
scripts/                  dev runner, Vue material meta generator
docs/                     architecture, design notes, tasks and plans
```

Every package has its own README.

## Development

```bash
pnpm install              # Node >= 24.15, pnpm 12; also builds every package
pnpm dev                  # Vue designer (needs nsl); `pnpm dev --app react` for the React one
pnpm lint && pnpm lint:type && pnpm test
```

[CONTRIBUTING.md](./CONTRIBUTING.md) covers the development loop, the
scripts, the tests, the material meta generator, CI, releases and deploying
the designers. [AGENTS.md](./AGENTS.md) holds the rules for coding agents.

## License

[MIT](./LICENSE)
