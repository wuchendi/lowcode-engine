# lowcode-engine

A maintained low-code engine: the designer engine (React 19, antd 6), its
designer plugins, canvas renderers for **React** and for **Vue 2.7 / Vue 3**,
component materials, a code generator for all three, and one designer app
that switches between them.

- Designer:
  - React: https://lowcode-engine.pages.dev/
  - Vue 3: https://lowcode-engine.pages.dev/?runtime=vue3
  - Vue 2.7: https://lowcode-engine.pages.dev/?runtime=vue2
- Documentation (Chinese): <https://lowcode-engine-docs.pages.dev/>
- Write-up of 4.0 (Chinese): <https://wcd.pages.dev/posts/lowcode-engine-4/>

![The designer: components pane, canvas and settings pane](./docs/assets/designer.png)

## What is in it

- **The engine** (`packages/engine`): document model, canvas, drag
  and drop, the workbench with its panels and settings pane, the plugin
  system and the public API, also as a browser bundle
  (`window.LowCodeEngine`). Its models are reactive on `@vue/reactivity`;
  its UI is React 19 and antd 6.
- **The protocol** (`packages/protocol`): framework-agnostic schema helpers
  and the one data source core, shared by the renderers, the code generator
  and the plugins.
- **The designer plugins** (`packages/plugins`): components pane, data
  source pane, schema, language switch, project management, page source
  editor, code generation, setters (`window.LowCodeEngineExt`) and more.
- **Renderers** (`packages/renderer`): the engine does not render schemas;
  the canvas loads a simulator renderer.
  - React: the React runtime (`window.LowCodeReact`) and the React canvas,
    on the shared renderer core.
  - Vue: one renderer core for both Vue versions, written against the
    Composition API that Vue 2.7 and Vue 3 share, with what differs between
    the two behind a small adapter
    ([docs/design/unified-renderer.md](./docs/design/unified-renderer.md)).
- **One designer** (`apps/designer`): `?runtime=vue2|vue3|react` selects the
  canvas, its materials and its preview. Every asset it loads (engine,
  React, antd, fonts, images, Monaco) is served from the build; it makes no
  third-party requests.
- **Materials and tooling**: seven component-library materials, a material
  builder and scaffold, and a schema to Vite project code generator (Vue
  2.7, Vue 3, React).

See [docs/architecture.md](./docs/architecture.md); from 3.x, see
[docs/migration-4.md](./docs/migration-4.md), or its
[summary in Chinese](https://lowcode-engine-docs.pages.dev/migration/from-3x).

## Packages

Every public package is released under the same version.

| Package                                       | Path                                  | Role                                                                                         |
| --------------------------------------------- | ------------------------------------- | -------------------------------------------------------------------------------------------- |
| `@cdlab996/lowcode-engine`                    | `packages/engine/engine`              | public API (`createEngine`, `useEngine`, ...) and `dist/js/engine-core.js` (`LowCodeEngine`) |
| `@cdlab996/lowcode-designer`                  | `packages/engine/designer`            | document model, canvas, drag and drop, settings                                              |
| `@cdlab996/lowcode-engine-core`               | `packages/engine/core`                | config, events, plugins, setters, hotkeys, intl, shared widgets                              |
| `@cdlab996/lowcode-workbench`                 | `packages/engine/workbench`           | areas, panels, widgets, settings pane                                                        |
| `@cdlab996/lowcode-shell`                     | `packages/engine/shell`               | public model layer handed to plugins                                                         |
| `@cdlab996/lowcode-plugin-command`            | `packages/engine/plugin-command`      | built-in commands                                                                            |
| `@cdlab996/lowcode-plugin-designer`           | `packages/engine/plugin-designer`     | the canvas plugin                                                                            |
| `@cdlab996/lowcode-plugin-outline-pane`       | `packages/engine/plugin-outline-pane` | outline pane                                                                                 |
| `@cdlab996/lowcode-types`                     | `packages/engine/types`               | protocol and API types                                                                       |
| `@cdlab996/lowcode-utils`                     | `packages/engine/utils`               | utilities                                                                                    |
| `@cdlab996/lowcode-protocol`                  | `packages/protocol`                   | schema helpers and the data source core (`./data-source`); no dependencies                   |
| `@cdlab996/lowcode-shared`                    | `packages/shared`                     | job scheduler; `./react`: `observer`, the React bindings of `@vue/reactivity`                |
| `@cdlab996/lowcode-renderer-core`             | `packages/renderer/core`              | framework-free runtime the renderers share                                                   |
| `@cdlab996/lowcode-react`                     | `packages/renderer/react`             | React runtime (`LowCodeReact`); `./simulator`: React canvas                                  |
| `@cdlab996/lowcode-vue-core`                  | `packages/renderer/vue-core`          | Vue renderer and simulator core                                                              |
| `@cdlab996/lowcode-vue2`                      | `packages/renderer/vue2`              | Vue 2.7 adapter, renderer and simulator bundles                                              |
| `@cdlab996/lowcode-vue3`                      | `packages/renderer/vue3`              | Vue 3 adapter, renderer and simulator bundles                                                |
| `@cdlab996/lowcode-plugin-base-monaco-editor` | `packages/plugins/base-monaco-editor` | Monaco editor component of the plugins, loaded on demand                                     |
| `@cdlab996/lowcode-plugin-code-editor`        | `packages/plugins/code-editor`        | page source panel (React function component, Vue component)                                  |
| `@cdlab996/lowcode-plugin-code-generator`     | `packages/plugins/code-generator`     | generate and download a project from the current schema (Vue 2.7, Vue 3, React)              |
| `@cdlab996/lowcode-plugin-components-pane`    | `packages/plugins/components-pane`    | components pane                                                                              |
| `@cdlab996/lowcode-plugin-datasource-pane`    | `packages/plugins/datasource-pane`    | data source pane                                                                             |
| `@cdlab996/lowcode-plugin-essentials`         | `packages/plugins/essentials`         | ref id, `v-loading`, doc / help links, device size, undo / redo                              |
| `@cdlab996/lowcode-plugin-inject`             | `packages/plugins/inject`             | inject local materials, setters and plugins; `injectAssets`                                  |
| `@cdlab996/lowcode-plugin-project`            | `packages/plugins/project`            | pages, blocks, materials, save / import / export / preview                                   |
| `@cdlab996/lowcode-plugin-schema`             | `packages/plugins/schema`             | view and edit the page schema                                                                |
| `@cdlab996/lowcode-setters`                   | `packages/plugins/setters`            | setters and binding panels (`LowCodeEngineExt`)                                              |
| `@cdlab996/lowcode-plugin-zh-en`              | `packages/plugins/zh-en`              | Chinese / English switch                                                                     |
| `@cdlab996/lowcode-materials-antd`            | `packages/materials/antd`             | Ant Design 6 materials (React)                                                               |
| `@cdlab996/lowcode-materials-antd-vue1`       | `packages/materials/antd-vue1`        | Ant Design Vue 1 materials (Vue 2.7)                                                         |
| `@cdlab996/lowcode-materials-antd-vue4`       | `packages/materials/antd-vue4`        | Ant Design Vue 4 materials (Vue 3)                                                           |
| `@cdlab996/lowcode-materials-element-plus`    | `packages/materials/element-plus`     | Element Plus materials (Vue 3)                                                               |
| `@cdlab996/lowcode-materials-element-ui`      | `packages/materials/element-ui`       | Element UI materials (Vue 2.7)                                                               |
| `@cdlab996/lowcode-materials-vant2`           | `packages/materials/vant2`            | Vant 2 materials (Vue 2.7)                                                                   |
| `@cdlab996/lowcode-materials-vant4`           | `packages/materials/vant4`            | Vant 4 materials (Vue 3)                                                                     |
| `@cdlab996/lowcode-code-generator`            | `packages/tools/code-generator`       | schema to Vite project (Vue 2.7, Vue 3, React); `lowcode-codegen` CLI                        |
| `@cdlab996/create-lowcode`                    | `packages/tools/create-lowcode`       | scaffold a material project (`pnpm create @cdlab996/lowcode my-materials --vue 3`)           |
| `@cdlab996/lowcode-material-builder`          | `packages/tools/material-builder`     | Vite-based build and dev server for materials; `lowcode-material` CLI                        |
| `@cdlab996/lowcode-style`                     | `packages/style`                      | shared Tailwind entry of the designer UI (private)                                           |
| `@cdlab996/lowcode-tsconfig`                  | `packages/tsconfig`                   | shared tsconfig presets (private)                                                            |
| `@cdlab996/lowcode-designer-app`              | `apps/designer`                       | the designer, `?runtime=vue2\|vue3\|react` (private)                                         |

Every package has its own README.

### Browser bundles

| Bundle                                                                      | Global                                    |
| --------------------------------------------------------------------------- | ----------------------------------------- |
| `@cdlab996/lowcode-engine/dist/js/engine-core.js` (+ `css/engine-core.css`) | `LowCodeEngine`                           |
| `@cdlab996/lowcode-setters/dist/setters.js`                                 | `LowCodeEngineExt`                        |
| `@cdlab996/lowcode-react/dist/js/react.js`                                  | `LowCodeReact`                            |
| `@cdlab996/lowcode-react/dist/js/react-simulator.js`                        | none (designer canvas)                    |
| `@cdlab996/lowcode-vue2` / `-vue3` `dist/renderer.umd.js`                   | `LCVueRenderer` (the `./runtime` API)     |
| `@cdlab996/lowcode-vue2` / `-vue3` `dist/simulator.umd.js`                  | `LCVueRenderer` (and the designer canvas) |

The engine bundle reads `React`, `ReactDOM`, `antd`, `icons`
(`@ant-design/icons`), `dayjs` and `_` (lodash) from page globals; React 19
has no UMD build, so the engine package also ships `dist/js/react.js` and
`dist/js/react-dom.js`. The engine registers no setters: register the
plugin of `@cdlab996/lowcode-setters` (or your own setters).

### Render a schema in a Vue application

The Vue renderer packages expose the same API for both versions (`.`,
`./runtime` without the designer simulator, `./designer` for the designer
page):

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

## Quick start

```bash
pnpm install              # Node >= 24.15, pnpm 12; also builds every package
pnpm dev                  # the designer (turbo watch; needs nsl)
pnpm build                # build every package
pnpm build:designer       # build the designer (apps/designer/dist)
pnpm lint && pnpm lint:type && pnpm test
pnpm test:e2e             # Playwright checks of the designer build
```

[CONTRIBUTING.md](./CONTRIBUTING.md) covers the development loop, the
scripts, the tests, the material meta generator, CI, releases and deploying
the designer. [AGENTS.md](./AGENTS.md) holds the rules for coding agents.

## Skill for coding agents

The [`lowcode-engine` skill](https://github.com/WuChenDi/skills/tree/main/skills/misc/lowcode-engine)
teaches a coding agent to build on 4.x: a designer page, plugins and
setters, material packages, rendering and code generation, and the migration
from 3.x. Install it in the project that uses the engine:

```bash
npx skills add wuchendi/skills --skill lowcode-engine
```

For work on this repository, agents read [AGENTS.md](./AGENTS.md) instead.

## Acknowledgements

This project started from
[alibaba/lowcode-engine](https://github.com/alibaba/lowcode-engine) and its
plugins (MIT License, Copyright (c) 2021 Alibaba). Thanks to its authors and
contributors.

## License

[AGPL-3.0](./LICENSE), Copyright (C) 2026-present wudi
