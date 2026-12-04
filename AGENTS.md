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
  them when a change alters it.
- Code, comments, docs and commit messages are in English. User-facing texts
  live in locale files (`locale/zh-CN.json` and `locale/en-US.json`, kept in
  sync; checked by `apps/designer/tests/locale.test.ts`).
- Conventional Commits (`feat(renderer): ...`, `fix(designer): ...`).
  Breaking changes are allowed (product-development stage): redesign freely,
  no compatibility shims, but mark them (`!`, `BREAKING CHANGE:`).
- `tmp/lowcode-engine` is a checkout of the official repository, kept for
  reference and ignored by git. Do not edit it.

## Commands

```bash
pnpm install            # Node >= 24.15, pnpm 12; also builds every package ("prepare")
pnpm dev                # the designer at http://lowcode.localhost:<port> (needs nsl)
pnpm lint               # Biome (formatting is part of the check)
pnpm lint:type          # build, then type-check every package, root configs and e2e/
pnpm test               # Vitest: engine-* projects (engine, React renderers), vue2, vue3,
                        # plugins, designer, materials, tools
pnpm build:designer     # apps/designer/dist
pnpm test:e2e           # Playwright against the designer build (or $DESIGNER_URL),
                        # every runtime; --project=vue2|vue3|react for one
pnpm check:publint      # packed manifests
pnpm clean              # remove node_modules and build outputs
```

Run `pnpm lint`, `pnpm lint:type` and `pnpm test` before reporting work as
done; run the E2E checks when the engine, the designer, the renderer, the
materials or the code generator change. Browsers for E2E: `pnpm exec
playwright install chromium`, or the
`mcr.microsoft.com/playwright:v1.65.2-noble` image.

## Rules by area

### Engine (`packages/engine`)

- The runtime contract of the browser bundle is fixed: global
  `window.LowCodeEngine` (plugins use its public API only: `common`,
  `commonUI`, `setters`, ...; no engine internals), page globals `React`,
  `ReactDOM`, `antd`, `icons` (`@ant-design/icons`), `dayjs`, `_`, and
  setters from `window.LowCodeEngineExt`.
  The designers, the plugins and the simulator renderers depend on it.
- Biome sorts imports everywhere, so initialization must not depend on
  import order: a package never imports its own entry at runtime (type-only
  self imports are fine) and runtime imports inside a package stay acyclic.
- mobx models declare their annotations without decorators:
  `makeObservable(this, { field: observable, getter: computed, method: action })`
  in the constructor (`observableRef` / `observableShallow` for references and
  shallow collections), and React class components become observers with
  `observer(Class)` after the class. The toolchain (oxc) compiles only legacy
  decorators, which MobX 7 dropped. Class fields use define semantics
  (`useDefineForClassFields`, `@cdlab996/lowcode-tsconfig/engine.json`), so a
  declared field exists before the constructor body runs.
- Inside the repository an engine package resolves to its sources under the
  `source` export condition (engine packages, their tests, the engine's UMD
  build, the React renderers) and to its `dist` otherwise (plugins, Vue
  packages, apps, like any consumer). Keep `exports` and
  `publishConfig.exports` in sync.
- The engine UI is antd 6 (`window.antd`, themed and localized by the
  engine's `ConfigProvider`); `commonUI` hands antd to plugins. String icons
  (`icon: 'zujianku'`) are glyphs of the engine icon font
  (`utils/src/icon-font.css`).
- Styles are plain CSS (and Tailwind for new UI); no Less or Sass in the
  repository.
- React 19; our code avoids what React 19 removes: no `findDOMNode` (use `findDOMNode` from
  `@cdlab996/lowcode-utils`, a fiber lookup), `createRoot` instead of
  `render`, no `defaultProps` on function components.
- No `@alilc/*` or Fusion (`@alifd/*`) package is a dependency.

### Designer plugins (`packages/plugins`)

- The official plugins (components pane, data source pane, schema, undo /
  redo, zh-en, simulator select, set ref prop, inject, base Monaco editor)
  were written without `strictNullChecks`; four of them keep `strict: false`
  in their tsconfig. They consume the built engine (`customConditions: []`).
- Plugins never import Vue; the ones that depend on it take it as an option.
- Plugin UI is antd 6 (`window.antd` on the designer pages) and Tailwind
  (`tw:` utilities from `@cdlab996/lowcode-style`) or plain CSS; no Less,
  Sass or UnoCSS. A tsdown-built plugin with CSS sets `css.inject: true`,
  otherwise its `dist/index.css` is never loaded; with Tailwind it builds CSS
  through `transformer: 'postcss'` and `@tailwindcss/postcss`. Style antd
  components through props and tokens: their runtime styles are unlayered.

### React renderer (`packages/renderer/react`)

- One package, `@cdlab996/lowcode-react-renderer`: `src/core` is the
  renderer core (adapter over a React-like runtime), `src/index.ts` binds it
  to React, `src/simulator` (the `./simulator` entry) renders the canvas.
  The two browser bundles (`react-renderer.js`, `react-simulator-renderer.js`)
  read React and lodash from page globals; the canvas gets antd from the
  materials (`@cdlab996/lowcode-materials-antd`, which bundles it).
- The renderer reads node schemas (children and the `children` slot or
  prop, loops, node validity, the root class names, i18n params) through
  `@cdlab996/lowcode-protocol`, like the React code generator. Extend
  `react/tests/core/conformance` when adding a schema feature: it compares
  the renderer with the generated page components.

### Vue renderer (`packages/renderer/vue*`)

- One core (`vue-core/`) for Vue 2.7 and Vue 3. Anything version specific goes
  through the `VueAdapter` (`vue-core/src/adapter.ts`), implemented in
  `vue2/src/adapter.ts` and `vue3/src/adapter.ts`. Core tests run on both
  versions; a change is done when both projects pass.
- Nodes render as their component vnodes; there is no wrapper component
  (see `vue-core/README.md`). Keep vnode props stable (cached functions, no
  empty slot objects): a new function or a slots object makes Vue update the
  child on every parent render.
- How a schema is read (props / slots / children, events, `v-model`, loops,
  data source handlers) lives in `@cdlab996/lowcode-protocol`
  (`packages/protocol/src/schema.ts`) and is shared with the code generator.
  Change it there, and extend
  `vue-core/tests/conformance` when adding a schema feature: it compares the
  renderer with the generated code.
- `inject` does not see a `provide` of the same component: pass values
  explicitly inside one setup.

### Code generator (`packages/tools/code-generator`)

- `framework: 'vue' | 'react'` selects the output (`{ framework: 'vue', vue:
  2 | 3 }` or `{ framework: 'react' }`; CLI `--framework`); the designer
  plugin takes the same options, and the designer passes its runtime.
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
  `e2e/react-codegen-app.sh` with `e2e/codegen-app.spec.ts` (in the Playwright image, with npm access)
  installs, builds and runs the generated React project of the sample.

### Designer (`apps/designer`)

- One app for three runtimes, `?runtime=vue2|vue3|react` (`src/runtime.ts`):
  the simulator, the materials, the preview
  (`src/preview/`) and the runtime-only plugins (`src/plugins/registry.ts`)
  follow it. The sample (`src/sample.ts`, one schema for every runtime,
  mapped to its materials) and its messages (`src/assets/i18n.json`) are
  shared. The top bar switch saves the project and reloads.

- No third-party CDN: the engine (`@cdlab996/lowcode-engine`'s UMD bundle),
  React, antd, dayjs, lodash are served from packages (`vite.config.mts`, `runtimeFiles`, on the
  shared `scripts/vite/designer.ts`); fonts, images and icon sprites live
  in the package that uses them, referenced relatively so its build bundles
  them. The E2E checks fail on any third-party request.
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

- One version for every public package: `pnpm release` (bumpp) bumps it and
  tags `v<version>`; the tag publishes all packages to npm through trusted
  publishing. Do not bump one package on its own.
- Packages depend on each other with `workspace:*` (peers `workspace:^`);
  nothing is inlined from another package except in the UMD bundles.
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
