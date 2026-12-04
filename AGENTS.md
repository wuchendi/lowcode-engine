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
pnpm test:e2e           # Playwright against the designer build (or $DESIGNER_URL);
                        # --project vue|react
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
  `window.AliLowCodeEngine` (plugins use its public API only: `common`,
  `commonUI`, `setters`, ...; no engine internals), page globals `React`,
  `ReactDOM`, `PropTypes`, `antd`, `icons` (`@ant-design/icons`), `dayjs`,
  `_`, and setters from `window.AliLowCodeEngineExt`.
  The designers, the plugins and the simulator renderers depend on it.
- Import order is significant: packages import their own entry
  (`@cdlab996/lowcode-utils` inside utils, ...) and each other in cycles, so
  the order of `export *` in barrels decides initialization. Biome's import
  sorting is off for `packages/engine/**` and the React renderers; do not
  reorder imports or exports in bulk.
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
- React 18; our code avoids what React 19 removes: no `findDOMNode` (use `findDOMNode` from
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

### React renderer (`packages/renderer/react*`)

- `react-core` is the renderer core (adapter over a React-like runtime),
  `react` binds it to React, `react-simulator` renders the canvas.
  The two browser bundles (`react-renderer.js`, `react-simulator-renderer.js`)
  read React and lodash from page globals; the canvas gets antd from the
  materials (`@cdlab996/lowcode-materials-antd`, which bundles it).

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
  data source handlers) lives in `vue-core/src/shared/schema.ts` and is shared
  with the code generator. Change it there, and extend
  `vue-core/tests/conformance` when adding a schema feature: it compares the
  renderer with the generated code.
- `inject` does not see a `provide` of the same component: pass values
  explicitly inside one setup.

### Code generator (`packages/tools/code-generator`)

- Output must render like the renderer (the conformance suite) and compile
  with Vue's SFC compiler (`tests/generate.test.ts`).
- `src/runtime.ts` is emitted as a string into generated projects
  (`src/lowcode/index.js`); keep it plain JavaScript.

### Designer (`apps/designer`)

- One app for three runtimes, `?runtime=vue2|vue3|react` (`src/runtime.ts`):
  the simulator, the materials, the preview
  (`src/preview/`) and the runtime-only plugins (`src/plugins/registry.ts`)
  follow it. The sample (`src/sample.ts`, one schema for every runtime,
  mapped to its materials) and its messages (`src/assets/i18n.json`) are
  shared. The top bar switch saves the project and reloads.

- No third-party CDN: the engine (`@cdlab996/lowcode-engine`'s UMD bundle),
  React, antd, dayjs, lodash and Monaco are served from packages (`vite.config.mts`, `runtimeFiles`, on the
  shared `scripts/vite/designer.ts`); fonts, images and icon
  scripts the packages load from alicdn are kept in `public/vendor` and their URLs rewritten
  by file name. A new URL must be added there; the E2E checks fail on any
  third-party request.
- Monaco loads on the first editor and only the languages listed in
  `vite.config.mts` (`isPublished`) ship: add one when an editor uses a new
  language.
- Browser bundles read page globals through `scripts/vite/globals.ts`
  (`globals`, `PAGE_GLOBALS`); `material-builder` keeps its own copy (it is
  published).
- Pages, low-code components, blocks, materials, the canvas locale, save /
  export / import / reset / preview and project storage are one package,
  `@cdlab996/lowcode-plugin-project` (`createProjectPlugins`, per runtime),
  configured in `src/project.ts`; a feature of the project belongs there,
  not in the app.
- Development uses the designer build (`pnpm dev` = build in watch mode +
  preview), not the Vite dev server.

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
