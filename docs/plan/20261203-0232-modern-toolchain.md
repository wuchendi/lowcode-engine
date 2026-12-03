# 20261203-0232-modern-toolchain Rebuild the toolchain after lowcode-engine-vue

- **status**: completed
- **createdAt**: 2026-12-03 02:32
- **approvedAt**: 2026-12-03 02:50
- **relatedTask**: 20261203-0232-modern-toolchain

## Context

The repository was seeded, without history, from the official LowCode Engine:
`release/1.3.3-beta` (1.3.3-beta.3) merged with `develop` (three later fixes),
which merge cleanly. The official checkout is kept in `tmp/lowcode-engine`
(gitignored). The designer shell stays React.

Inherited toolchain:

- Node `>=14.17 <18`, yarn 1 workspaces, lerna 4 (bootstrap and publish), no
  lockfile committed upstream.
- `@alib/build-scripts` (webpack 4) with `build-plugin-lce`,
  `build-plugin-fusion` (Fusion theme `@alifd/theme-lowcode-light`, Next as an
  external) and `build-plugin-moment-locales`. Each package emits `es/` and
  `lib/` (Babel) plus declarations; `engine` also emits the UMD bundle
  `dist/js/engine-core.js` + `dist/css/engine-core.css` (`build.umd.json`:
  library `AliLowCodeEngine`, externals React, ReactDOM, PropTypes, Next,
  moment, lodash, AliLowCodeEngineExt) and defines `VERSION_PLACEHOLDER` from
  the git branch name (`build.plugin.js`).
- TypeScript 4.6, `experimentalDecorators` + `emitDecoratorMetadata`,
  `useDefineForClassFields`, paths `@alilc/lowcode-*` -> `packages/*/src`.
  mobx 6 legacy decorators (`@obx`, `@computed`, `@action`) appear 267 times in
  65 files; every observable class calls `makeObservable(this)` (34 calls),
  so the decorators need a legacy transform but no reflect metadata. `power-di`
  is the only DI library and does not use decorator metadata here.
- Styles: 24 `.less` files; variables come from
  `editor-skeleton/src/less-variables.less`, not from the Fusion theme build.
- Tests: Jest 26 (`build-scripts test`, one `jest.config.js` per package),
  212 `jest.*` calls, Enzyme in 1 file, 9 snapshot files. With Node 16 today:
  utils 253 passed, designer 400 passed / 24 skipped.
- Lint: f2elint (ESLint, stylelint, prettier), commitlint, husky.
- Build status with Node 16: install works, 11 of 12 packages build;
  `@alilc/lowcode-shell` fails its declaration build (Fusion typings drifted
  since upstream never committed a lockfile), so no UMD bundle is produced.

Packages (non-test TS lines):

| Package                                                   | Lines | Keep                    |
| --------------------------------------------------------- | ----- | ----------------------- |
| designer                                                  | 14874 | yes                     |
| types                                                     | 6751  | yes                     |
| editor-skeleton                                           | 5259  | yes                     |
| shell                                                     | 5164  | yes                     |
| editor-core                                               | 3220  | yes                     |
| plugin-outline-pane                                       | 3146  | yes                     |
| utils                                                     | 2458  | yes                     |
| engine                                                    | 1330  | yes (UMD entry)         |
| workspace                                                 | 1189  | yes (engine imports it) |
| plugin-command                                            | 564   | yes                     |
| plugin-designer                                           | 157   | yes                     |
| renderer-core / react-renderer / react-simulator-renderer | 5325  | no                      |
| ignitor                                                   | 0     | no                      |
| modules/code-generator, modules/material-parser           | 15909 | no                      |

Nothing kept depends on the three React renderer packages (only
`react-simulator-renderer` depends on `designer`), so they drop cleanly; the
Vue designer brings its own renderer, code generator and material tooling.
Also not carried over: the Docusaurus site in `docs/` (170 files),
`deploy-space/`, `abc.json`, the OSS / npm / ChatGPT workflows in `.github/`
and the lerna scripts.

Consumer: `lowcode-engine-vue/apps/designer` loads `dist/js/engine-core.js` and
`dist/css/engine-core.css` of `@alilc/lowcode-engine` and maps
`@alilc/lowcode-engine`, `-editor-core`, `-designer`, `-editor-skeleton` to
`window.AliLowCodeEngine` and its `common.*Cabin` objects; the official plugins
it registers rely on the same globals. The Vue repository also imports
`@alilc/lowcode-types` (657 imports), `-designer` and `-utils`.

Target conventions (lowcode-engine-vue): pnpm 12 workspace with catalogs,
`packageManager` pinned, Node `>=24.15`, tsdown builds (ESM + `.d.mts`),
Vite where a page or UMD bundle is built, Vitest with one root config and
projects, Biome (`biome check`), TypeScript 7, shared presets in a private
`@cdlab996/lowcode-tsconfig`, publint, bumpp with one version for every
package and a `v<version>` tag publishing through npm trusted publishing,
`AGENTS.md` (+ `CLAUDE.md`), `CONTRIBUTING.md`, `docs/` with task, plan,
architecture and changelog, Dependabot.

Latest stable versions checked at npm on 2026-12-03: pnpm 12.25.1,
tsdown 0.23.8, Vite 8.4.1, Vitest 5.1.2, Biome 2.6.9, TypeScript 7.0.2,
less 4.9.1, jsdom 31.0.1, bumpp 12.3.0, publint 0.3.25.

## Proposal

Toolchain and layout only. Runtime dependencies keep their current version
lines (React 16, mobx 6, mobx-react 7, Fusion 1.x); upgrading React is a
separate task.

1. Layout

   ```text
   packages/
     designer/ editor-core/ editor-skeleton/ engine/ shell/ types/ utils/
     workspace/ plugin-command/ plugin-designer/ plugin-outline-pane/
     tsconfig/            private shared presets (base / react / node)
   docs/                  task, plan, architecture.md, changelog.md
   tmp/                   official checkout (ignored)
   ```

   Remove the React renderer packages, `ignitor`, `modules/`, the Docusaurus
   site, `deploy-space/`, `abc.json`, lerna, f2elint, husky, commitlint and the
   inherited workflows.

2. Package names: `@alilc/lowcode-*` -> `@cdlab996/lowcode-*` (same suffixes),
   since `@alilc` cannot be published by us. The runtime contract stays:
   UMD global `window.AliLowCodeEngine`, its `common.designerCabin` /
   `editorCabin` / `skeletonCabin` shape, and the `window.AliLowCodeEngineExt`
   setter global, so the official plugins keep working.

3. Workspace: root `package.json` (`type: module`, `packageManager:
   pnpm@12.25.1`, `engines.node >=24.15`), `pnpm-workspace.yaml` with catalogs
   (`dev`, `react`, `shared`), committed `pnpm-lock.yaml`.

4. Builds:
   - every package: tsdown, ESM `dist/index.mjs` + `.d.mts`, `exports` map,
     less compiled and shipped as `dist/*.css`; `engine` keeps
     `engine-core.ts` as its entry.
   - engine UMD: Vite library build (IIFE/UMD) `dist/js/engine-core.js` and
     `dist/css/engine-core.css` with the same externals and global name;
     `VERSION_PLACEHOLDER` from `package.json` instead of the git branch.
   - legacy decorators through the oxc transform (`decorator.legacy`), as
     engine-ext-vue already does; `emitDecoratorMetadata` dropped.

5. TypeScript 7 with the shared presets; package `lint:type` scripts and a
   root `lint:type`, as in the Vue repository. Type errors that TypeScript 7
   reports in untouched code are fixed only where needed to pass, or listed
   as follow-up tasks.

6. Tests: Vitest projects per package with jsdom; `jest.*` -> `vi.*`; the
   Enzyme test rewritten with @testing-library/react 12 (the last line for
   React 16); snapshots regenerated and reviewed.

7. Lint: Biome with the Vue repository's configuration (React classic JSX
   runtime); formatting applied in one separate commit.

8. Release and CI: bumpp with one version, `release.yml` on `v*` tags
   (trusted publishing), `ci.yml` (lint, type check, test, publint, build) on
   Node 24 and 26, Dependabot with React 16 / Fusion majors ignored.

9. Docs: `AGENTS.md` (+ `CLAUDE.md` pointing to it), `CONTRIBUTING.md`,
   `README.md` rewritten (what it is, where it comes from, packages),
   `docs/architecture.md`, `docs/changelog.md`. `LICENSE` keeps Alibaba's MIT
   notice and adds our copyright line.

Verification: `pnpm install` from scratch; `pnpm build`; `pnpm test` (at least
the current 653 passing tests); `pnpm lint`, `pnpm lint:type`,
`pnpm check:publint`; the UMD bundle loads in the Vue designer in place of
`@alilc/lowcode-engine` (local check, no change committed there).

## Risks

- mobx legacy decorators under oxc: semantics must match Babel's legacy
  plugin with `useDefineForClassFields`; covered by the designer tests, which
  exercise observable models heavily.
- The UMD bundle differs from the webpack one (chunking, CSS order, Fusion
  theme handling). Mitigation: load it in the Vue designer and run its E2E
  suite locally.
- TypeScript 7 is stricter than 4.6; the number of new type errors is unknown
  until tried. Fixes stay type-only.
- Renaming every `@alilc/lowcode-*` import touches most files; it is
  mechanical but makes the diff large. It is done in its own commit.
- Snapshot regeneration can hide real rendering changes; snapshots are
  reviewed, not blindly updated.
- The published 1.3.3 / 1.3.4 contain changes without public source; they are
  not part of this plan (separate task).

## Scope

Whole repository: about 600 source files touched by the rename and lint
formatting, around 50 configuration files added or removed, the 11 kept
packages' manifests and build configs, the test setup, CI and docs. Expected
commits: removals, rename, toolchain, tests, formatting, docs.

## Alternatives

- Keep `@alilc/*` names: smaller diff, but packages could never be published
  and would clash with the official ones in a consumer's tree.
- Stabilize the old toolchain first (lockfile, fix `shell`), migrate later:
  safer step, but the old toolchain is discarded anyway; the existing tests
  give the same safety net for a direct migration.
- Vite library mode for every package instead of tsdown: one tool, but the
  Vue repository uses tsdown for packages and Vite only for pages and bundles.

## Annotations

- 2026-12-03: approved. No husky or commitlint; the official Docusaurus site is removed.
- Result: type check not in CI yet (377 inherited errors, follow-up task); class fields use define semantics, not `false` as proposed; import sorting off.
