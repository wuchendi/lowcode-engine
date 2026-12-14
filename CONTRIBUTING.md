# Contributing

How to work on this repository. [README.md](./README.md) describes the
packages; [AGENTS.md](./AGENTS.md) lists the rules by area (they apply to
people too); [docs/architecture.md](./docs/architecture.md) is the map.

## Requirements

- Node.js `>= 24.15`
- pnpm `12` (version pinned by `packageManager`)
- `nsl` for `pnpm dev` (the designer is served at
  `http://lowcode.localhost:<nsl port>`)

## Getting started

```bash
pnpm install            # also builds every package via "prepare"
pnpm dev                # the designer; ?runtime=vue2|vue3|react (or the top bar switch)
```

`pnpm dev` runs `turbo watch dev:build dev --filter=@cdlab996/lowcode-designer-app`:
it builds the designer in development mode on every change and serves the
build through nsl (`vite preview`); when the sources of a workspace package
the designer uses change, it rebuilds that package and the packages built on
it. Open pages reload once a build is written. Without nsl, run
`pnpm turbo watch dev:build --filter=@cdlab996/lowcode-designer-app` and
`pnpm -C apps/designer dev:bare` (port 5577).

## Workflow and commit style

- Non-trivial work is tracked in `docs/task/` and planned in `docs/plan/`
  (indexes: [docs/task/index.md](./docs/task/index.md),
  [docs/plan/index.md](./docs/plan/index.md)); `docs/changelog.md` records
  progress, decisions and pitfalls.
- Commits follow Conventional Commits (`feat(renderer): ...`,
  `fix(designer): ...`); mark breaking changes with `!` or
  `BREAKING CHANGE:`. Code, comments, docs and commit messages are in
  English; user-facing texts live in the locale files.
- Before a commit: `pnpm lint && pnpm lint:type && pnpm test` (Biome, build +
  type-check, Vitest); `pnpm format` fixes formatting.

## Scripts

| Command               | Description                                             |
| --------------------- | ------------------------------------------------------- |
| `pnpm build`          | Build all packages (the engine also its UMD bundle).    |
| `pnpm dev`            | The designer and its packages in watch mode.            |
| `pnpm build:designer` | Build the designer (`apps/designer/dist`).              |
| `pnpm lint`           | Biome lint and format check.                            |
| `pnpm lint:type`      | Build, then type-check every package, configs and e2e.  |
| `pnpm test`           | Vitest: every project (see Tests).                      |
| `pnpm test:e2e`       | Playwright: every designer runtime (see Tests).         |
| `pnpm check:publint`  | Lint the packed manifests of the public packages.       |
| `pnpm format`         | Format with Biome.                                      |
| `pnpm clean`          | Remove `node_modules` and build outputs (then install). |
| `pnpm release`        | Bump every package to one version, tag, push.           |

## Packages and sources

Engine packages (`packages/engine/*`) export their sources under the `source`
condition and their `dist` otherwise. The engine packages (`engine.json`
preset: `customConditions: ["source"]`), their tests and the engine's UMD
build and the React renderers read the sources and need no build; the
plugins, the Vue packages and the apps consume the built engine like any npm
consumer, so `pnpm install` (which runs
`pnpm build`) comes first. The package manifests (dev and peer dependencies
included) form no cycles; pnpm warns when one appears.

`@cdlab996/lowcode-vue-core` exports its sources inside the repository;
`publishConfig` points every published package at `dist`.

## Tests

`vitest.config.ts` defines these projects:

| Project         | Runs                                                                                                                                                                                                                       | Environment, pool                         |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| `engine-*`      | the engine packages with tests (designer, editor-core, editor-skeleton, engine, plugin-command, plugin-outline-pane, shell, utils) and the React renderer (react-core, react, react-simulator), each rooted in its package | jsdom (`engine-utils`: node), `vmThreads` |
| `protocol`      | the protocol helpers and the data source core                                                                                                                                                                              | node, forks                               |
| `shared`        | the job scheduler and the React bindings                                                                                                                                                                                   | jsdom                                     |
| `renderer-core` | the framework-free runtime and its conformance fixtures on a plain DOM renderer                                                                                                                                            | jsdom                                     |
| `vue2`, `vue3`  | the core suites (`packages/renderer/vue-core/tests`) with that version's `vue`, `vue-router` and adapter; `vue2` also runs `packages/renderer/vue2/tests`                                                                  | jsdom, `vmThreads`                        |
| `plugins`       | pure modules of the designer plugins                                                                                                                                                                                       | node, forks                               |
| `designer`      | pure modules of the designer app (locale files of the app and the plugins, storage, pages)                                                                                                                                 | node, forks                               |
| `materials`     | the metas of each material against its component library, and its README                                                                                                                                                   | node, forks                               |
| `tools`         | the code generator, the material builder and the scaffold                                                                                                                                                                  | node, forks                               |

A suite overrides its project's environment with a
`// @vitest-environment node|jsdom` first line: pure-logic suites run in node,
only suites that need a DOM run in jsdom. The `vmThreads` pool sets up one
jsdom per file without starting a worker per file.

A change to the core is done when both `vue2` and `vue3` pass.
`packages/renderer/vue-core/tests/conformance` renders the same schemas with the
renderer and with the generated code and compares them: extend it when
adding a schema feature.

`e2e/` holds one suite of Playwright checks of the designer build, run by
three projects, one per runtime: `vue2`, `vue3` and `react` (the `runtime`
option of `e2e/designer.ts`). In every runtime: the designer loads and renders
its sample page, nothing is requested from third-party hosts, the snippet of
every material component renders, code generation, project save / export /
import / reset, the preview and the sample page's code, materials added by
their `assets.json`, dialogs, the data source and components panes. Checks of
behaviour one runtime has are tagged and selected by the projects' `grep`:
`@vue` (the Vue typings, v-loading, setters, the canvas context menu and
locale, JSONP data sources), `@vue3` (setter dialogs, the runtime switch, the
Vue version of an imported project) and `@react` (pages, low-code components,
blocks, outline, source panel, style setter).
`e2e/codegen-app.sh <vue2|vue3|react> [npm|pnpm]` installs, builds and runs
the generated project of the sample and the preset blocks.
`pnpm test:e2e` serves the designer build (`pnpm build:designer`, then the
preview on port 5577), or runs against `DESIGNER_URL` when set, in every
runtime; `--project=vue2|vue3|react` runs the checks of one runtime.
Install the browser once with `pnpm exec playwright install chromium`.

## Dependency catalogs

Versions are managed through catalogs in `pnpm-workspace.yaml`:

- `react` — React 19 and its types.
- `shared` — dependencies of the engine packages (`@vue/reactivity`,
  `intl-messageformat`, lodash, ...).
- `renderer` — `intl-messageformat` of the Vue renderer core.
- `react-renderer` — react-router 8 and history 5 of the React renderer and
  simulator.
- `vue2-7` / `vue3` — Vue and vue-router of each version.
- `materials` — lodash, which the designer serves to its page (the setters read it as a global).
- `ui` — antd, @ant-design/icons and dayjs of the designer UI.
- `dev` — tooling (Biome, TypeScript, Vitest, tsdown, Vite, Playwright,
  Tailwind, PostCSS).

## Material metas

The metas of the component-library materials are generated from the docs of
the library versions they install (`scripts/materials`):

```bash
node scripts/materials/fetch-docs.cjs      # docs into .cache/material-docs (GITHUB_TOKEN optional)
node scripts/materials/scrape-antd1.cjs    # ant-design-vue 1.x docs from its site (Playwright)
node scripts/materials/parse.cjs           # API tables -> parsed.json
node scripts/materials/generate.cjs vant4 --write   # element-ui, vant2, antd1, element-plus, vant4, antd4, antd6
node scripts/materials/readme.cjs          # the material READMEs (version, count, UMD global)
```

`recipes.cjs` holds the hand-written snippets. `capture.cjs <2|3|react>
<pc|mobile> <group,...>` takes the snippet screenshots from a running designer
(`DESIGNER_URL`, default `http://localhost:5577`); `generate.cjs` links the
existing ones.

antd 6 (`antd6`, React) goes through the same pipeline with React rules: the
component names are antd's own (`Button`, `Typography.Text`), `on*` props are
events, `ReactNode` props take a string or a slot, and the documented names
are type-checked against antd (`tests/props.ts`, written by `generate.cjs`,
checked by `pnpm lint:type`); the ones antd does not declare are dropped.

The material READMEs are generated too: the `materials` tests fail when one
no longer matches its package (`readme.cjs --check` reports the same).

## CI and release

- `.github/workflows/ci.yml` runs lint, build + type-check, tests, publint and
  the designer build on Node 24 and 26 for every push to `main` and every pull
  request that changes more than `docs/` and the root Markdown files.
- `.github/workflows/e2e.yml` runs the E2E checks of the designer by hand
  (Actions -> E2E -> Run workflow) and before a release. Run it on a branch
  that changes the canvas, the materials or the designer before merging.
- Every public package carries the same version. `pnpm release` runs
  bumpp with `bump.config.ts`: it bumps `package.json`,
  `packages/*/package.json` and `packages/*/*/package.json`, rewrites the `@cdlab996/lowcode-material-builder`
  and `@cdlab996/lowcode-types` ranges in the scaffold templates
  (`packages/tools/create-lowcode/template/vue{2,3}/package.json`), commits
  all of it, tags `v<version>` and pushes.
- `.github/workflows/release.yml` runs on that tag: it checks that every
  public package (`packages/*` and `packages/*/*`) has the tag's version, runs the checks, the E2E ones included, and publishes all of
  them (`pnpm publish -r`, dependencies first, versions already on npm
  skipped) through trusted publishing (OIDC).
- `pnpm check:publint` lints the packed manifests (exports, files, types); CI
  runs it too.
- `.github/dependabot.yml` keeps the major versions of Vue, vue-router and the
  component libraries: the Vue 2 packages stay on the last Vue 2 releases.

## Deploy

The designer build (`pnpm build:designer`, `apps/designer/dist`) is a static
site with no third-party requests. Serve it at the root of a domain (they use root paths such as
`/runtime/...`).

`.github/workflows/deploy.yml` deploys it to Cloudflare Pages when run by
hand (Actions -> Deploy designer -> Run workflow; the branch picked is the
Pages branch, `main` is production). It needs the repository secrets
`CLOUDFLARE_API_TOKEN` (permission _Account / Cloudflare Pages / Edit_) and
`CLOUDFLARE_ACCOUNT_ID`; the optional variable `CLOUDFLARE_PAGES_PROJECT`
names the project (`lowcode-engine` by default, created on the first deploy).
Cloudflare's Git integration works too: build command `pnpm build:designer`,
output directory `apps/designer/dist`, variables `NODE_VERSION=24.15.0` and
`PNPM_VERSION=12.29.0`.

By hand:

```bash
pnpm build:designer
npx wrangler pages deploy apps/designer/dist --project-name lowcode-engine
```
