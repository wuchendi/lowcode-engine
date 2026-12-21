# AGENTS.md

Guidance for AI coding agents working in this repository. Read
[README.md](./README.md) for what the packages are; this file covers how to
work on them.

## Workflow (PMA)

- Work is tracked in `docs/task/` (one file per task, index in
  `docs/task/index.md`) and planned in `docs/plan/` (index in
  `docs/plan/index.md`). Non-trivial work: claim a task, write or update its
  plan, get it approved, implement, then complete the task.
- `docs/changelog.md` records progress, decisions and pitfalls
  (`## <date> <time> [progress|decision|pitfall]`). Read the pitfalls before
  touching an area; add one when something cost time to find.
- `docs/architecture.md` and `docs/design/` describe the architecture; update
  them when a change alters it. `docs/audit/` holds repository audits.
- Code, comments, docs and commit messages are in English. User-facing texts
  live in locale files (`locale/zh-CN.json` and `locale/en-US.json`, kept in
  sync; checked by `apps/designer/tests/locale.test.ts`).
- The pages of the documentation site (`apps/docs`) and the comments of its
  samples are in Chinese.
- Conventional Commits (`feat(renderer): ...`, `fix(designer): ...`).
  Breaking changes are allowed (product-development stage): redesign freely,
  no compatibility shims, but mark them (`!`, `BREAKING CHANGE:`).
- Biome (`biome.json`) lints and formats; it sorts imports and
  `package.json` keys. Run `pnpm format` rather than formatting by hand.

## Layout

```
packages/
  engine/       designer engine (React): engine, core, designer,
                workbench, shell, types, utils, plugin-command,
                plugin-designer, plugin-outline-pane
  plugins/      designer plugins and setters
  renderer/     core/ (framework-free runtime), react/ (renderer + React
                canvas), vue-core/ vue2/ vue3/
  materials/    antd (React), antd-vue1 element-ui vant2 (Vue 2.7),
                antd-vue4 element-plus vant4 (Vue 3)
  tools/        code-generator, create-lowcode, material-builder
  protocol/     schema helpers and the data source core
  shared/       job scheduler and React bindings of @vue/reactivity
  style/        shared Tailwind entry (private)
  tsconfig/     shared tsconfig presets (private)
apps/designer/  the designer, `?runtime=vue2|vue3|react`
apps/docs/      the documentation site (VitePress); `snippets/` holds its samples
e2e/            Playwright checks of the designer build
scripts/        clean.sh, materials/ (meta generator), vite/designer.ts
docs/           architecture, design notes, audits, tasks and plans
```

## Commands

```bash
pnpm install            # Node >= 24.15, pnpm 12; also builds every package ("prepare")
pnpm dev                # the designer at http://lowcode.localhost:<port> (needs nsl)
pnpm lint               # Biome (formatting is part of the check)
pnpm lint:type          # build, then type-check every package, root configs and e2e/
pnpm test               # Vitest: engine-* projects (engine packages, React renderer),
                        # protocol, shared, renderer-core, vue2, vue3, plugins, designer,
                        # materials, tools
pnpm build:designer     # apps/designer/dist
pnpm dev:docs           # the documentation site, with hot reload
pnpm build:docs         # apps/docs/.vitepress/dist
pnpm test:e2e           # Playwright against the designer build (or $DESIGNER_URL),
                        # every runtime; --project=vue2|vue3|react for one
pnpm check:publint      # packed manifests
pnpm clean              # remove node_modules and build outputs
```

Run `pnpm lint`, `pnpm lint:type` and `pnpm test` before reporting work as
done; run the E2E checks when the engine, the designer, the renderer, the
materials or the code generator change. Browsers for E2E: `pnpm exec
playwright install chromium`, or the
`mcr.microsoft.com/playwright:v1.66.1-noble` image.

## Architecture rules

- No package cycles: the manifests (dev and peer dependencies included)
  form a DAG. Packages depend on each other with `workspace:*` (peers
  `workspace:^`); nothing is inlined from another package except in the
  browser bundles.
- `@cdlab996/lowcode-protocol` owns the framework-agnostic schema helpers
  (guards, schema reading, expressions, i18n, asset loading) and the one
  data source core (`./data-source` export, `src/data-source/`). The
  renderers, the code generator and the plugins use it; do not copy its
  logic into them. It has no dependencies.
- One designer, `apps/designer`, for Vue 2.7, Vue 3 and React. A new runtime
  feature goes into the shared app, keyed by `runtime` (`src/runtime.ts`).
- Assets are self-hosted: no third-party CDN, no remote fonts or images.
  The E2E checks fail on any third-party request.
- React 19 everywhere (engine, React renderer, plugins).

## Rules by area

### Engine (`packages/engine`)

- The runtime contract of the browser bundle is fixed: global
  `window.LowCodeEngine` (`dist/js/engine-core.js`, the module: `createEngine`,
  `useEngine`, `createIntl`, ...; plugins use its exports and their `ctx`
  only, no engine internals), page
  globals `React`, `ReactDOM`, `antd`, `icons` (`@ant-design/icons`),
  `dayjs`, `_` (lodash), and setters from `window.LowCodeEngineExt` (set by
  `@cdlab996/lowcode-setters`). The designer, the plugins and the simulator
  renderers depend on it. React 19 ships no UMD build, so the engine also
  builds `dist/js/react.js` and `dist/js/react-dom.js`
  (`vite.globals.config.ts`).
- Biome sorts imports everywhere, so initialization must not depend on
  import order: a package never imports its own entry at runtime (type-only
  self imports are fine) and runtime imports inside a package stay acyclic.
- The models are reactive on `@vue/reactivity`, used directly: a value
  replaced as a whole is a `shallowRef`, plain data changed in place a
  `ref`, a collection of model instances a `shallowReactive` array, map or
  set; a public member reads it through a getter. A `computed` derives only
  from reactive state; anything else is a plain getter. A getter never
  writes state. Effects run synchronously; the history and every React
  render are queued with `queueJob` of `@cdlab996/lowcode-shared` and run
  once per microtask, so tests await `nextTick()` after a change. The
  history stores the root `node.snapshot`, a serialized schema shared with
  the unchanged subtrees, so a snapshot is never mutated; undo and redo
  apply the difference by node id and keep the instances of the nodes that
  stay. React
  components become observers with `observer(Component)`
  (`@cdlab996/lowcode-shared/react`; a class is changed in place after its
  declaration). The canvas frame has its own copy of `@vue/reactivity`: it
  reads the designer's state in `host.connect` / `host.effect`.
  Class fields use define semantics (`useDefineForClassFields`,
  `@cdlab996/lowcode-tsconfig/engine.json`), so a declared field exists
  before the constructor body runs.
- Inside the repository an engine package resolves to its sources under the
  `source` export condition (engine packages, their tests, the engine's UMD
  build, the React renderer) and to its `dist` otherwise (plugins, Vue
  packages, apps, like any consumer). Keep `exports` and
  `publishConfig.exports` in sync.
- The engine UI is antd 6 (`window.antd`, themed and localized by the
  engine's `ConfigProvider`); `commonUI` hands antd to plugins. String icons
  (`icon: 'zujianku'`) are glyphs of the engine icon font
  (`utils/src/icon-font.css`).
- Styles are plain CSS (and Tailwind for new UI); no Less or Sass in the
  repository.
- Our code avoids what React 19 removes: no `findDOMNode` from `react-dom`,
  `createRoot` instead of `render`, no `defaultProps` on function components.

### Designer plugins (`packages/plugins`)

- Plugins consume the built engine: the ones on the `engine.json` preset set
  `customConditions: []`.
- Plugins never import Vue; the ones that depend on it take it as an option.
- Plugin UI is antd 6 (`window.antd` on the designer pages) and Tailwind
  (`tw:` utilities from `@cdlab996/lowcode-style`) or plain CSS; no Less,
  Sass or UnoCSS. A tsdown-built plugin with CSS sets `css.inject: true`,
  otherwise its `dist/index.css` is never loaded; with Tailwind it builds CSS
  through `transformer: 'postcss'` and `@tailwindcss/postcss`. Style antd
  components through props and tokens: their runtime styles are unlayered.

### React runtime (`packages/renderer/react`)

- One package, `@cdlab996/lowcode-react`: `src/runtime` is the React
  adapter of `@cdlab996/lowcode-renderer-core`, `src/simulator` (the
  `./simulator` entry) renders the canvas. The
  two browser bundles (`dist/js/react.js`, global `LowCodeReact`, and
  `dist/js/react-simulator.js`) read React and lodash from page globals; the
  canvas gets antd from the materials (`@cdlab996/lowcode-materials-antd`,
  which bundles it).
- A node's element carries its evaluated props and content, so a component
  may read or clone its children; each element is a `computed`, so a state
  change re-renders the nodes that read it and the nodes above them. Keep
  `react/tests/renderer/render-count.test.tsx` passing.
- Add a schema feature to `renderer-core` first, with a fixture in
  `core/tests/conformance`; `react/tests/renderer/codegen-conformance` also
  compares the renderer with the generated page components.

### Vue renderer (`packages/renderer/vue*`)

- One core (`vue-core/`) for Vue 2.7 and Vue 3: the Vue adapter of
  `@cdlab996/lowcode-renderer-core` (`this` of a page is the shared scope:
  `this.state`, methods, computed values, watchers). Anything version
  specific goes through the `VueAdapter` (`vue-core/src/adapter.ts`),
  implemented in `vue2/src/adapter.ts` and `vue3/src/adapter.ts`. Core tests
  run on both versions; a change is done when both projects pass.
- Nodes render as their component vnodes; there is no wrapper component
  (see `vue-core/README.md`). Keep vnode props stable (cached functions, no
  empty slot objects): a new function or a slots object makes Vue update the
  child on every parent render.
- How a schema is read (props / slots / children, events, `v-model`, loops,
  data source handlers) lives in `@cdlab996/lowcode-protocol`
  (`packages/protocol/src/schema.ts`) and is shared with the code generator.
  Change it there; a schema feature gets a fixture in
  `core/tests/conformance`, which `vue-core/tests/conformance` renders on
  both versions.
- The browser bundles (`dist/renderer.umd.js`, `dist/simulator.umd.js`)
  expose `window.LCVueRenderer`; the simulator bundle also connects the
  canvas to the designer.
- The canvases know the designer only by `@cdlab996/lowcode-shared/canvas`.
  A change of that protocol gets a case in
  `shared/tests/canvas/renderer-contract.ts` (run by all three canvases) or
  `designer/tests/canvas/canvas-host.test.ts`.

### Code generator (`packages/tools/code-generator`)

- `framework: 'vue' | 'react'` selects the output (`{ framework: 'vue', vue:
  2 | 3 }` or `{ framework: 'react' }`; CLI `lowcode-codegen --framework`);
  the designer plugin (`@cdlab996/lowcode-plugin-code-generator`) takes the
  same options, and the designer passes its runtime.
- Vue output must render like the renderer (the conformance suite) and
  compile with Vue's SFC compiler (`tests/generate.test.ts`).
- React output (`src/react/`): Vite + React 19, `src/main.jsx`, pages as
  function components with JSX in `src/pages/*.jsx` (blocks in
  `src/components/*.jsx`), routes with `react-router` 8 (there is no
  `react-router-dom` 8). It must render like the React renderer:
  `packages/renderer/react/tests/core/conformance` renders fixture pages
  with the renderer and with the generated page modules and compares their
  DOM and behaviour.
- Generated projects get the data source core as the protocol package builds
  it (`dist/data-source.mjs`, inlined by a `?raw` import in `src/runtime.ts`)
  as `src/lowcode/data-source.js`, and the page context `src/lowcode/index.js`
  as written in `src/lowcode/index.js` (React: `src/react/lowcode/index.js`);
  keep those files plain JavaScript.
- E2E: `e2e/codegen.spec.ts` (dialog, zip, every runtime);
  `e2e/codegen-app.sh <vue2|vue3|react> [npm|pnpm]` with
  `e2e/codegen-app.spec.ts` (in the Playwright image, with npm access)
  installs, builds and runs the generated project of the sample and the
  preset blocks. What else its page gets goes into `ADDITIONS`
  (`e2e/codegen-app.ts`), with its checks.

### Documentation (`apps/docs`)

- A change of the public API, the page code, the metas or the CLI options
  changes the page about it too.
- Samples are files in `snippets/`, included with `<<<`: type-checked by
  `pnpm lint:type`, page code run through the source panel's readers by the
  `docs` tests. Do not write longer samples into a page.
- `api/` describes the public API by hand: a table with the header `成员`
  below `<!-- members: Type -->` names the members, the build adds their
  parameters and types. A new or renamed member of an API or model needs its
  row there (`tests/api.test.ts`).
  `protocol/` does the same for the types of a schema.
- `reference/` is generated from `packages/engine/types` (`pnpm -C apps/docs
  reference`) and not committed. TypeDoc does not support TypeScript 7: the
  package has its own TypeScript 6.
- `screenshots/` follows the tutorials in a running designer and writes the
  images of `public/guide` and `public/setters`: `DESIGNER_URL=<url> pnpm -C apps/docs
  screenshots` (needs a browser and network access). Run it when a step of a
  tutorial or the look of the designer changes, and change the page with it.
- `snippets/quick-start` is a whole project on the published packages. Vite's
  dev server does not work with `globals()` for a project's own sources, so
  it builds in watch mode, as `pnpm dev` does.

### Designer (`apps/designer`)

- One app for three runtimes, `?runtime=vue2|vue3|react` (`src/runtime.ts`,
  default `react`): the simulator, the materials, the preview
  (`src/preview/`) and the runtime-only plugins (`src/plugins/registry.ts`)
  follow it. The sample (`src/sample.ts`, one schema for every runtime,
  mapped to its materials) and its messages (`src/assets/i18n.json`) are
  shared. The top bar switch saves the project and reloads.
- Everything the pages load is served from packages under `/runtime/`
  (`vite.config.mts`, `runtimeFiles`, on the shared
  `scripts/vite/designer.ts`): the engine bundle, React, ReactDOM, antd,
  `@ant-design/icons`, dayjs, lodash, the setters, the renderer and
  simulator bundles and the materials. Fonts, images and icon sprites live
  in the package that uses them, referenced relatively so its build bundles
  them.
- Monaco is bundled as ESM (`src/monaco.ts`, registered with
  `setMonacoLoader` in `src/editor.ts`) and loads on the first editor; only
  the languages imported there ship: add one when an editor uses a new
  language.
- Browser bundles read page globals through
  `@cdlab996/lowcode-material-builder/globals` (`globals`, `PAGE_GLOBALS`),
  the one copy, shared with the material builds.
- Pages, low-code components, blocks, materials, the canvas locale, save /
  export / import / reset / preview and project storage are one package,
  `@cdlab996/lowcode-plugin-project` (`createProjectPlugins`, per runtime),
  configured in `src/project.ts`; a feature of the project belongs there,
  not in the app.
- Development uses the designer build (`pnpm dev` = `turbo watch`: package
  rebuilds, designer build in watch mode + preview), not the Vite dev server.

### Materials (`packages/materials`)

- Metas (`src/lowcode/*/meta.ts`) and `src/index.ts` are generated from the
  library docs by `scripts/materials` (see CONTRIBUTING.md "Material metas").
  Do not edit them by hand: change `generate.cjs` / `recipes.cjs` and
  regenerate.
- The component library versions are pinned to the last releases supporting
  the target Vue version (Vue 2: element-ui 2.15, vant 2, ant-design-vue 1).
  Dependabot ignores their majors; upgrade them by hand.

### Release

- One version for every public package: `pnpm release` (bumpp,
  `bump.config.ts`) bumps it and tags `v<version>`; the tag publishes all
  packages to npm through trusted publishing. Do not bump one package on its
  own.
- `@cdlab996/lowcode-vue-core` exports its sources inside the repository
  (tests, type-checks and `pnpm dev` use them); `publishConfig` points the
  published package at `dist`. Keep both export maps in sync.
- `pnpm check:publint` must pass.

### Deploy

- `.github/workflows/deploy.yml` deploys the designer to Cloudflare Pages
  (`lowcode-engine`) when run by hand (secrets `CLOUDFLARE_API_TOKEN`,
  `CLOUDFLARE_ACCOUNT_ID`). The site must stay static and served from a
  domain root.

## Environment notes

- Node >= 24.15, pnpm 12 (`packageManager`); versions live in the
  `pnpm-workspace.yaml` catalogs.
- The E2E and screenshot scripts need a running designer:
  `pnpm -C apps/designer preview` serves its build on port 5577.
