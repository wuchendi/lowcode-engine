# lowcode-engine - Task List

> Updated: 2026-12-21

## Usage

Each task is a single line linking to its detail file. All detailed information lives in `docs/task/<timestamp>-<feature-slug>.md`.

### Format

- [d] [**20260907-1428-add-endpoint Add endpoint**](20260907-1428-add-endpoint.md) `P1`

### Status Markers

| Marker | Meaning                                   |
| ------ | ----------------------------------------- |
| `[ ]`  | Pending                                   |
| `[-]`  | In progress                               |
| `[x]`  | Completed                                 |
| `[~]`  | Closed / Won't do                         |
| `[d]`  | Deleted detail file; index entry retained |

### Priority: P0 (blocking) > P1 (high) > P2 (medium) > P3 (low)

### Rules

- Only update the checkbox marker; never delete the line or change its other content. If the detail file is deleted, mark the entry `[d]`.
- Record change history and deletion reasons in `docs/changelog.md`; update affected dependency and plan references.
- New tasks append to the end.
- See each `<timestamp>-<feature-slug>.md` for full details, except `[d]` entries whose files have been deleted; consult `docs/changelog.md` for their history.

---

## Tasks

- [d] [**20261113-2358-create-lowcode-scaffold Re-introduce the create-lowcode scaffold**](20261113-2358-create-lowcode-scaffold.md) `P1`
- [d] [**20261114-0009-simulator-incremental-assets Support incremental assets in the simulator renderer**](20261114-0009-simulator-incremental-assets.md) `P2`
- [d] [**20261114-0117-dependency-security-alerts Resolve the open Dependabot security alerts**](20261114-0117-dependency-security-alerts.md) `P2`
- [d] [**20261114-0208-dev-watch Rebuild workspace packages during designer development**](20261114-0208-dev-watch.md) `P1`
- [d] [**20261114-0320-type-check-coverage Type-check tests and build configs; clear editor errors and lint warnings**](20261114-0320-type-check-coverage.md) `P1`
- [d] [**20261114-0334-tsconfig-package Shared tsconfig package**](20261114-0334-tsconfig-package.md) `P2`
- [d] [**20261114-0346-vue-version-switch Vue version switch in the designer top bar**](20261114-0346-vue-version-switch.md) `P2`
- [d] [**20261114-0402-composition-api-source Composition API in the source panel**](20261114-0402-composition-api-source.md) `P1`
- [d] [**20261114-0435-vue-code-generator Vue code generation (Vue 2.7 / Vue 3)**](20261114-0435-vue-code-generator.md) `P1`
- [d] [**20261114-0547-page-management Multi-page management in the designer**](20261114-0547-page-management.md) `P1`
- [d] [**20261114-0632-codegen-cli Code generation CLI**](20261114-0632-codegen-cli.md) `P2`
- [d] [**20261114-0632-designer-locale Designer Chinese / English switch**](20261114-0632-designer-locale.md) `P2`
- [d] [**20261114-0632-blocks Blocks (reusable snippets)**](20261114-0632-blocks.md) `P2`
- [d] [**20261114-0632-lowcode-components Low-code components**](20261114-0632-lowcode-components.md) `P2`
- [d] [**20261114-0812-material-metas-docs Align the material metas with the component docs**](20261114-0812-material-metas-docs.md) `P1`
- [d] [**20261114-1022-material-screenshots Component screenshots for the materials**](20261114-1022-material-screenshots.md) `P1`
- [d] [**20261114-1419-audit-fixes Audit fixes: Leaf marker, Dependabot, release order, editor types, builds**](20261114-1419-audit-fixes.md) `P2`
- [d] [**20261114-1419-repo-scripts-e2e Material scripts and E2E tests in the repository and CI**](20261114-1419-repo-scripts-e2e.md) `P2`
- [d] [**20261114-1419-designer-self-host Designer without third-party CDN**](20261114-1419-designer-self-host.md) `P2`
- [d] [**20261114-1419-designer-storage Designer storage interface and project export / import**](20261114-1419-designer-storage.md) `P3`
- [d] [**20261114-1419-engine-ext-tests Tests for engine-ext-vue and no global switches**](20261114-1419-engine-ext-tests.md) `P3`
- [d] [**20261114-1419-schema-semantics Shared schema semantics for the renderer and the code generator**](20261114-1419-schema-semantics.md) `P2`
- [d] [**20261114-1419-renderer-without-leaf Render nodes without the Leaf wrapper**](20261114-1419-renderer-without-leaf.md) `P1`
- [d] [**20261115-1200-public-core-unified-release Public core package and one version for all packages**](20261115-1200-public-core-unified-release.md) `P2`
- [d] [**20261115-1500-docs-refresh Refresh the repository and package docs**](20261115-1500-docs-refresh.md) `P3`
- [d] [**20261115-1600-history-migration-docs History and migration docs**](20261115-1600-history-migration-docs.md) `P3`
- [d] [**20261115-1800-vue3-directives v-loading has no effect on Vue 3**](20261115-1800-vue3-directives.md) `P1`
- [d] [**20261115-2000-duplication-cleanup Remove duplicated functionality and dead code**](20261115-2000-duplication-cleanup.md) `P1`
- [d] [**20261128-1000-dependency-upgrade Upgrade the dependencies to their latest versions**](20261128-1000-dependency-upgrade.md) `P2`
- [d] [**20261203-0232-modern-toolchain Rebuild the toolchain after lowcode-engine-vue**](20261203-0232-modern-toolchain.md) `P1`
- [d] [**20261203-0320-fix-type-errors Fix the inherited type errors and type-check in CI**](20261203-0320-fix-type-errors.md) `P2`
- [d] [**20261203-0320-react-18 Upgrade the designer shell to React 18**](20261203-0320-react-18.md) `P2`
- [d] [**20261203-0320-sync-npm-releases Bring in the changes of the npm releases 1.3.3 and 1.3.4**](20261203-0320-sync-npm-releases.md) `P3`
- [d] [**20261203-0640-merge-vue-repo Move lowcode-engine-vue into this repository**](20261203-0640-merge-vue-repo.md) `P1`
- [d] [**20261203-0820-react-app React designer app and engine-first docs**](20261203-0820-react-app.md) `P1`
- [d] [**20261203-1000-plugins-strict Type-check the official plugins in strict mode**](20261203-1000-plugins-strict.md) `P3`
- [d] [**20261203-1030-tailwind Tailwind CSS for the designer UI, one style pipeline**](20261203-1030-tailwind.md) `P2`
- [d] [**20261203-1100-designer-ui-antd Designer UI from Fusion to Ant Design 6**](20261203-1100-designer-ui-antd.md) `P2`
- [d] [**20261203-1100-antd-materials Ant Design 6 materials for the React designer**](20261203-1100-antd-materials.md) `P2`
- [d] [**20261203-1100-react-19 React 19**](20261203-1100-react-19.md) `P3`
- [d] [**20261204-0047-redundancy-cleanup Remove deprecated APIs, compatibility branches and duplicated code**](20261204-0047-redundancy-cleanup.md) `P1`
- [d] [**20261204-0153-react-source-panel Source panel for the React designer**](20261204-0153-react-source-panel.md) `P2`
- [d] [**20261204-0153-antd-meta-quality Fix setters, defaults and titles of the generated antd metas**](20261204-0153-antd-meta-quality.md) `P1`
- [d] [**20261204-0300-react-designer-parity Bring the React designer to the features of the Vue designer**](20261204-0300-react-designer-parity.md) `P1`
- [d] [**20261204-0300-dev-watch Rebuild the engine, renderers and plugins in `pnpm dev`**](20261204-0300-dev-watch.md) `P2`
- [d] [**20261204-0330-react-codegen Code generation for the React designer**](20261204-0330-react-codegen.md) `P2`
- [d] [**20261204-0400-react-function-source Function component syntax in the React source panel**](20261204-0400-react-function-source.md) `P1`
- [d] [**20261204-0400-designer-ui-consistency Designer chrome on antd defaults and antd icons**](20261204-0400-designer-ui-consistency.md) `P1`
- [d] [**20261204-0600-designer-chrome-antd Designer chrome on antd components**](20261204-0600-designer-chrome-antd.md) `P1`
- [d] [**20261204-0820-single-designer One designer for Vue 2.7, Vue 3 and React**](20261204-0820-single-designer.md) `P1`
- [d] [**20261204-1300-deps-latest Every dependency on its latest version**](20261204-1300-deps-latest.md) `P1`
- [d] [**20261204-1910-interaction-bugfixes Interaction and lifecycle defects found by the audit**](20261204-1910-interaction-bugfixes.md) `P1`
- [d] [**20261204-1910-protocol-core Protocol package and one data source core**](20261204-1910-protocol-core.md) `P1`
- [d] [**20261204-1910-engine-legacy-removal Remove the inherited engine layers and upstream residue**](20261204-1910-engine-legacy-removal.md) `P1`
- [d] [**20261204-1910-package-consolidation Merge packages by responsibility and watch builds in dev**](20261204-1910-package-consolidation.md) `P2`
- [d] [**20261204-1910-test-overhaul Rebuild the test suites**](20261204-1910-test-overhaul.md) `P2`
- [d] [**20261204-1910-docs-rewrite Rewrite the docs for the new architecture**](20261204-1910-docs-rewrite.md) `P3`
- [d] [**20261204-2200-codegen-parity Generated code matches the renderers on the remaining node forms**](20261204-2200-codegen-parity.md) `P2`
- [d] [**20261205-0630-upstream-residue No CDN defaults and no upstream identifiers**](20261205-0630-upstream-residue.md) `P2`
- [d] [**20261205-0630-engine-vue-fixes Vue 2 generated code and two engine API defects**](20261205-0630-engine-vue-fixes.md) `P2`
- [d] [**20261205-0630-ui-locale User-facing texts in locale files, logs in English**](20261205-0630-ui-locale.md) `P2`
- [d] [**20261206-1000-material-meta-i18n Material metas in Chinese and English**](20261206-1000-material-meta-i18n.md) `P2`
- [d] [**20261206-1400-event-binding-source Event bindings read from the node's props**](20261206-1400-event-binding-source.md) `P1`
- [d] [**20261206-1430-workbench-layout Responsive top bar and resizable panes**](20261206-1430-workbench-layout.md) `P1`
- [d] [**20261206-2340-visual-setters Icon and list values edited visually**](20261206-2340-visual-setters.md) `P1`
- [d] [**20261206-2340-material-gaps Missing components and better setters in the materials**](20261206-2340-material-gaps.md) `P1`
- [d] [**20261206-2340-base-elements The same basic and media elements on every runtime**](20261206-2340-base-elements.md) `P2`
- [d] [**20261206-2340-preset-blocks Preset business blocks**](20261206-2340-preset-blocks.md) `P2`
- [d] [**20261207-0452-element-plus-icons Element Plus icons chosen from a list**](20261207-0452-element-plus-icons.md) `P2`
- [d] [**20261207-0730-canvas-interaction Drops and clicks on the canvas hit what is under the mouse**](20261207-0730-canvas-interaction.md) `P1`
- [d] [**20261207-0730-page-data Viewing a page never changes it, exporting never loses data**](20261207-0730-page-data.md) `P1`
- [d] [**20261207-0809-pin-keeps-edits Pinning a pane keeps the canvas and the unsaved edits**](20261207-0809-pin-keeps-edits.md) `P0`
- [x] [**20261209-0203-runtime-fixes Runtime and engine defects before 4.0**](20261209-0203-runtime-fixes.md) `P1`
- [x] [**20261209-0203-project-context Keep and use the project utils and constants**](20261209-0203-project-context.md) `P1`
- [x] [**20261213-0120-deps-latest Every dependency on its latest version**](20261213-0120-deps-latest.md) `P2`
- [x] [**20261214-0320-incremental-history Incremental undo history**](20261214-0320-incremental-history.md) `P1`
- [x] [**20261214-0344-v4-reactivity 4.0 phase 1: own reactive layer instead of MobX**](20261214-0344-v4-reactivity.md) `P1`
- [x] [**20261214-0930-v4-runtime 4.0 phase 3: renderer-core, three adapters, createApp**](20261214-0930-v4-runtime.md) `P1`
- [x] [**20261214-1058-v4-vue-runtime 4.0 phase 3, step 3: Vue on the shared runtime, computed and watch**](20261214-1058-v4-vue-runtime.md) `P1`
- [x] [**20261215-0230-v4-engine-core 4.0 phase 4: engine-core, services, createEngine**](20261215-0230-v4-engine-core.md) `P1`
- [x] [**20261215-0531-v4-canvas-workbench 4.0 phase 5: canvas protocol, host split, workbench**](20261215-0531-v4-canvas-workbench.md) `P1`
- [x] [**20261215-0928-v4-plugin-api 4.0 phase 6: plugin and setter interfaces, migration guide, release**](20261215-0928-v4-plugin-api.md) `P1`
- [x] [**20261216-0830-v4-review-fixes 4.0: fix the defects found by the review**](20261216-0830-v4-review-fixes.md) `P0`
- [x] [**20261220-1130-v4-cleanup 4.0 cleanup: findings of the audit after 4.0**](20261220-1130-v4-cleanup.md) `P1`
- [x] [**20261221-0200-deps-latest Every dependency on its latest version**](20261221-0200-deps-latest.md) `P2`
- [-] [**20261221-0714-docs-site Documentation site for 4.x**](20261221-0714-docs-site.md) `P1`
- [ ] [**20261221-1010-page-protocol-2 Protocol 2: the page code is the source of the page logic**](20261221-1010-page-protocol-2.md) `P1`
