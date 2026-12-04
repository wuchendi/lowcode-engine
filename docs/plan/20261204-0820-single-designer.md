# 20261204-0820-single-designer One designer for Vue 2.7, Vue 3 and React

- **status**: completed
- **approvedAt**: 2026-12-04 08:30
- **createdAt**: 2026-12-04 08:20
- **relatedTask**: 20261204-0820-single-designer

## Context

`apps/designer-vue` (`?vue=2|3`, a `Segmented` version switch that saves
and reloads) and `apps/designer-react` are the same app apart from:

- the simulator / renderer files served under `/runtime/` and the
  materials under `/materials/` (`vite.config.mts`);
- the assets and sample schemas, the `runtime` of `createProjectPlugins`
  (it already keeps one saved project per runtime), `previewQuery`;
- plugins: Vue only `DirectiveLoading`, `CodeGenerator`, the version
  switch and `setupDesignerEnvironment`; the code editor framework, the
  manual link, the JSONP schema of the data source pane, the default device;
- `preview.ts` (Vue renderer UMD vs. React renderer).

Around them: `scripts/dev.mjs --app`, `dev:react` / `dev:vue`,
`build:designer:*`, the deploy workflow (two Pages projects), Playwright
(two projects, ports 5577 / 5578), README / AGENTS / architecture docs.

## Approach

1. `apps/designer-vue` becomes `apps/designer` (`git mv`, package
   `@cdlab996/lowcode-designer`); `apps/designer-react` is removed after its
   sources move in.
2. `src/runtime.ts` (replacing `version.ts`): `?runtime=vue2|vue3|react`
   (default `vue3`) and a table per runtime: simulator files, assets,
   sample roots, code editor framework, preview query, manual link, data
   source types, device, extra plugins.
3. The switch: `Segmented` `Vue 2.7 | Vue 3 | React`, saves the project
   and reloads with `?runtime=`. Each runtime keeps its own saved project
   (as today).
4. `preview.ts`: imports the Vue or the React preview by `?runtime=`
   (separate chunks).
5. `vite.config.mts`: the runtime files and materials of both.
6. Scripts: `pnpm dev` (one nsl name `lowcode`), `build:designer`;
   `dev:react` / `dev:vue` / `build:designer:*` removed. Deploy: one Pages
   project. Playwright: one server (5577); the React specs open
   `/?runtime=react`.
7. Docs: README, AGENTS.md, architecture, changelog.

`?vue=2|3` URLs and the `lowcode-react` / `lowcode-vue` nsl names are not
kept (development stage).

## Verification

- lint, lint:type, unit tests, publint.
- All E2E against the one designer (Vue 2, Vue 3, React).
- E2E: the switch moves between the three runtimes and each keeps its own
  saved project.
- Screenshots of the three runtimes.

## Risks

- The Pages project name and the nsl domain change: old links stop.
- Vue and React designer bundles share one app: React-only and Vue-only
  plugins are registered by runtime, so a mistake shows only in one
  runtime (covered by the E2E of each).

## Progress

- Done. `apps/designer` (package `@cdlab996/lowcode-designer-app`; the
  engine's designer package already has `@cdlab996/lowcode-designer`):
  `src/runtime.ts`, `src/project.ts` (samples per runtime:
  `assets-{vue2,vue3,react}.json`, `schema-*`, `i18n-{vue,react}.json`),
  `src/plugins/runtime-switch.tsx`, `src/preview.ts` loading
  `src/preview/{vue,react}.ts`. Pages project: `lowcode-engine`
  (`CLOUDFLARE_PAGES_PROJECT`).
- Checks: lint, lint:type, 1276 unit tests, publint, 58 E2E (new
  `e2e/runtime-switch.spec.ts`), screenshots of the three runtimes.
