# Contributing

How to work on this repository. [README.md](./README.md) describes the
packages; [AGENTS.md](./AGENTS.md) lists the rules by area (they apply to
people too); [docs/architecture.md](./docs/architecture.md) is the map.

## Requirements

- Node.js `>= 24.15`
- pnpm `12` (version pinned by `packageManager`)
- `nsl` for `pnpm dev` (the designers are served at
  `http://lowcode-vue.localhost:<nsl port>` and
  `http://lowcode-react.localhost:<nsl port>`)

## Getting started

```bash
pnpm install            # also builds every package via "prepare"
pnpm dev                # React designer (= pnpm dev:react)
pnpm dev:vue            # Vue designer; open it with ?vue=2 or ?vue=3
```

`pnpm dev` builds a designer in development mode on every change and serves
it through nsl; for the Vue designer it also rebuilds the Vue renderer
bundles on change. Open pages reload once a build is written. Other packages
are rebuilt on request:

```bash
pnpm dev:vue --watch vant4,engine-ext-vue   # material directory names, engine-ext-vue, code-editor
```

The remaining packages (the engine, the React renderers, the other designer
plugins, the material builder) need `pnpm build` (or `pnpm -C <package>
build`) after a change. Without nsl, run `pnpm -C apps/designer-<app>
dev:build` and `pnpm -C apps/designer-<app> dev:bare` (port 5577 for Vue,
5578 for React).

## Scripts

| Command               | Description                                             |
| --------------------- | ------------------------------------------------------- |
| `pnpm build`          | Build all packages (the engine also its UMD bundle).    |
| `pnpm dev`            | React designer in watch mode (`dev:react` / `dev:vue`). |
| `pnpm build:designer` | Build both designers (`build:designer:react` / `:vue`). |
| `pnpm lint`           | Biome lint and format check.                            |
| `pnpm lint:type`      | Build, then type-check every package, configs and e2e.  |
| `pnpm test`           | Vitest: every project (see Tests).                      |
| `pnpm test:e2e`       | Playwright checks of the designer builds (see Tests).   |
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
`pnpm build`) comes first. `editor-skeleton`, `shell` and `workspace` depend
on each other (and the `designer` tests on `workspace`);
`ignoreWorkspaceCycles` lets pnpm run their scripts anyway.

`@cdlab996/lowcode-vue-core` exports its sources inside the repository;
`publishConfig` points every published package at `dist`.

## Tests

`vitest.config.ts` defines these projects:

| Project        | Runs                                                                                                                                                                                                              |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `engine-*`     | the engine packages with tests (designer, editor-core, editor-skeleton, plugin-command, utils, datasource-engine) and the React renderers (react-core, react, react-simulator), each rooted in its package, jsdom |
| `vue2`, `vue3` | the core suites (`packages/renderer/vue-core/tests`) with that version's `vue`, `vue-router` and adapter, plus the adapter's own suites                                                                           |
| `plugins`      | pure modules of the designer plugins                                                                                                                                                                              |
| `designer`     | pure modules of the Vue designer app (locale files of the app and the plugins, storage, pages)                                                                                                                    |
| `materials`    | the metas of each material against its component library, and its README                                                                                                                                          |
| `tools`        | the code generator, the material builder and the scaffold                                                                                                                                                         |

A change to the core is done when both `vue2` and `vue3` pass.
`packages/renderer/vue-core/tests/conformance` renders the same schemas with the
renderer and with the generated code and compares them: extend it when
adding a schema feature.

`e2e/` holds the Playwright checks of the designer builds, in two projects.
`react` (`e2e/react/`): the React designer loads and renders its sample page,
nothing is requested from third-party hosts, the components pane lists the
antd materials, the snippet of every antd material component renders, an
inserted component renders and shows in the settings pane, a saved page is
restored on reload and renders in the preview. `vue`
(the rest), on both Vue versions where it matters: the designer loads and renders, nothing is
requested from third-party hosts, the code editor type-checks against the
Vue typings, a canvas node is selected and edited with a setter, dialogs are
centered, the snippet of every material component renders, code generation,
project export / import / reset, the preview, the canvas context menu and
locale, JSONP data sources, and materials added by their `assets.json`.
`pnpm test:e2e` serves the designer builds (`pnpm build:designer`, then the
previews on ports 5577 and 5578), or runs against `DESIGNER_URL` /
`REACT_DESIGNER_URL` when set; `--project vue|react` runs one.
Install the browser once with `pnpm exec playwright install chromium`.

## Dependency catalogs

Versions are managed through catalogs in `pnpm-workspace.yaml`:

- `react` — React 18 and its types.
- `shared` — dependencies of the engine packages (mobx,
  `intl-messageformat` 9, lodash, ...).
- `renderer` — `intl-messageformat` 12 of the Vue renderer core.
- `react-renderer` — the React renderer and simulator (react-router 5,
  history 4, fetch helpers) and their test renderer.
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
(`DESIGNER_URL`, default `http://localhost:5577`; `REACT_DESIGNER_URL`,
default `http://localhost:5578`); `generate.cjs` links the existing ones.

antd 6 (`antd6`, React) goes through the same pipeline with React rules: the
component names are antd's own (`Button`, `Typography.Text`), `on*` props are
events, `ReactNode` props take a string or a slot, and the documented names
are type-checked against antd (`tests/props.ts`, written by `generate.cjs`,
checked by `pnpm lint:type`); the ones antd does not declare are dropped.

The material READMEs are generated too: the `materials` tests fail when one
no longer matches its package (`readme.cjs --check` reports the same).

## CI and release

- `.github/workflows/ci.yml` runs lint, build + type-check, tests, publint and
  the designer builds on Node 24 and 26, and the E2E checks of both designers, for every push to
  `main` and every pull request.
- Every public package carries the same version. `pnpm release` (bumpp,
  `bump.config.ts`) bumps the root and `packages/*/*` manifests and the scaffold templates, commits,
  tags `v<version>` and pushes.
- `.github/workflows/release.yml` runs on that tag: it checks that every
  public package has the tag's version, runs the checks, and publishes all of
  them (`pnpm publish -r`, dependencies first, versions already on npm
  skipped) through trusted publishing (OIDC).
- `pnpm check:publint` lints the packed manifests (exports, files, types); CI
  runs it too.
- `.github/dependabot.yml` keeps the major versions of Vue, vue-router and the
  component libraries: the Vue 2 packages stay on the last Vue 2 releases.

## Deploy

The designer builds (`pnpm build:designer`, `apps/designer-react/dist` and
`apps/designer-vue/dist`) are static sites with no third-party requests.
Serve each at the root of a domain (they use root paths such as
`/runtime/...`).

`.github/workflows/deploy.yml` deploys both to Cloudflare Pages when run by
hand (Actions -> Deploy designers -> Run workflow; the branch picked is the
Pages branch, `main` is production). It needs the repository secrets
`CLOUDFLARE_API_TOKEN` (permission _Account / Cloudflare Pages / Edit_) and
`CLOUDFLARE_ACCOUNT_ID`; the optional variables `CLOUDFLARE_PAGES_PROJECT_VUE`
and `CLOUDFLARE_PAGES_PROJECT_REACT` name the projects (`lowcode-vue` and
`lowcode-react` by default, created on the first deploy). Cloudflare's Git
integration works too: build command `pnpm build:designer:vue` (or
`:react`), output directory `apps/designer-vue/dist` (or
`apps/designer-react/dist`), variables `NODE_VERSION=24.15.0` and
`PNPM_VERSION=12.25.1`.

By hand:

```bash
pnpm build:designer
npx wrangler pages deploy apps/designer-vue/dist --project-name lowcode-vue
npx wrangler pages deploy apps/designer-react/dist --project-name lowcode-react
```
