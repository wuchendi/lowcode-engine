# lowcode-engine - Plan Index

> Updated: 2026-12-21

## Usage

Each plan is a single line linking to its detail file. All detailed information lives in `docs/plan/<timestamp>-<feature-slug>.md`.

### Format

- [d] [**20260907-1440-add-endpoint Add endpoint**](20260907-1440-add-endpoint.md) `YYYY-MM-DD`

### Status Markers

| Marker | Meaning                                   |
| ------ | ----------------------------------------- |
| `[ ]`  | Draft / Pending review                    |
| `[-]`  | Approved / Implementing                   |
| `[x]`  | Completed                                 |
| `[~]`  | Rejected / Abandoned                      |
| `[d]`  | Deleted detail file; index entry retained |

### Rules

- Only update the checkbox marker; never delete the line or change its other content. If the detail file is deleted, mark the entry `[d]`.
- Record change history and deletion reasons in `docs/changelog.md`; update affected task and plan references.
- New plans append to the end.
- See each `<timestamp>-<feature-slug>.md` for full details, except `[d]` entries whose files have been deleted; consult `docs/changelog.md` for their history.

---

## Plans

- [d] [**20261114-0001-create-lowcode-scaffold Re-introduce the create-lowcode scaffold**](20261114-0001-create-lowcode-scaffold.md) `2026-11-14`
- [d] [**20261114-0118-simulator-incremental-assets Support incremental assets in the simulator renderer**](20261114-0118-simulator-incremental-assets.md) `2026-11-14`
- [d] [**20261114-0209-dev-watch Rebuild workspace packages during designer development**](20261114-0209-dev-watch.md) `2026-11-14`
- [d] [**20261114-0320-type-check-coverage Type-check tests and build configs**](20261114-0320-type-check-coverage.md) `2026-11-14`
- [d] [**20261114-0334-tsconfig-package Shared tsconfig package**](20261114-0334-tsconfig-package.md) `2026-11-14`
- [d] [**20261114-0403-composition-api-source Composition API in the source panel**](20261114-0403-composition-api-source.md) `2026-11-14`
- [d] [**20261114-0437-vue-code-generator Vue code generation (phases 1-3)**](20261114-0437-vue-code-generator.md) `2026-11-14`
- [d] [**20261114-0548-page-management Multi-page management in the designer**](20261114-0548-page-management.md) `2026-11-14`
- [d] [**20261114-0633-codegen-cli Code generation CLI**](20261114-0633-codegen-cli.md) `2026-11-14`
- [d] [**20261114-0633-designer-locale Designer Chinese / English switch**](20261114-0633-designer-locale.md) `2026-11-14`
- [d] [**20261114-0633-blocks Blocks (reusable snippets)**](20261114-0633-blocks.md) `2026-11-14`
- [d] [**20261114-0633-lowcode-components Low-code components**](20261114-0633-lowcode-components.md) `2026-11-14`
- [d] [**20261114-0812-material-metas-docs Align the material metas with the component docs**](20261114-0812-material-metas-docs.md) `2026-11-14`
- [d] [**20261114-1022-material-screenshots Component screenshots for the materials**](20261114-1022-material-screenshots.md) `2026-11-14`
- [d] [**20261114-1419-audit-fixes Audit fixes: Leaf marker, Dependabot, release order, editor types, builds**](20261114-1419-audit-fixes.md) `2026-11-14`
- [d] [**20261114-1419-repo-scripts-e2e Material scripts and E2E tests in the repository and CI**](20261114-1419-repo-scripts-e2e.md) `2026-11-14`
- [d] [**20261114-1419-designer-self-host Designer without third-party CDN**](20261114-1419-designer-self-host.md) `2026-11-14`
- [d] [**20261114-1419-designer-storage Designer storage interface and project export / import**](20261114-1419-designer-storage.md) `2026-11-14`
- [d] [**20261114-1419-engine-ext-tests Tests for engine-ext-vue and no global switches**](20261114-1419-engine-ext-tests.md) `2026-11-14`
- [d] [**20261114-1419-schema-semantics Shared schema semantics for the renderer and the code generator**](20261114-1419-schema-semantics.md) `2026-11-14`
- [d] [**20261114-1419-renderer-without-leaf Render nodes without the Leaf wrapper**](20261114-1419-renderer-without-leaf.md) `2026-11-14`
- [d] [**20261203-0232-modern-toolchain Rebuild the toolchain after lowcode-engine-vue**](20261203-0232-modern-toolchain.md) `2026-12-03`
- [d] [**20261203-0420-fix-type-errors Fix the inherited type errors and type-check in CI**](20261203-0420-fix-type-errors.md) `2026-12-03`
- [d] [**20261203-0640-merge-vue-repo Move lowcode-engine-vue into this repository**](20261203-0640-merge-vue-repo.md) `2026-12-03`
- [d] [**20261203-0820-react-app React designer app and engine-first docs**](20261203-0820-react-app.md) `2026-12-03`
- [d] [**20261203-1100-react-antd-roadmap React 18, Ant Design 6, React 19**](20261203-1100-react-antd-roadmap.md) `2026-12-03`
- [d] [**20261203-1130-react-18 React 18, our code ready for React 19**](20261203-1130-react-18.md) `2026-12-03`
- [d] [**20261203-1300-designer-ui-antd Designer UI on Ant Design 6 and Tailwind**](20261203-1300-designer-ui-antd.md) `2026-12-03`
- [d] [**20261204-0047-redundancy-cleanup Remove deprecated APIs, compatibility branches and duplicated code**](20261204-0047-redundancy-cleanup.md) `2026-12-04`
- [d] [**20261204-0153-react-source-panel Source panel for the React designer**](20261204-0153-react-source-panel.md) `2026-12-04`
- [d] [**20261204-0300-react-designer-parity Bring the React designer to the features of the Vue designer**](20261204-0300-react-designer-parity.md) `2026-12-04`
- [d] [**20261204-0300-dev-watch Rebuild the engine, renderers and plugins in `pnpm dev`**](20261204-0300-dev-watch.md) `2026-12-04`
- [d] [**20261204-0400-react-function-source Function component syntax in the React source panel**](20261204-0400-react-function-source.md) `2026-12-04`
- [d] [**20261204-0600-designer-chrome-antd Designer chrome on antd components**](20261204-0600-designer-chrome-antd.md) `2026-12-04`
- [d] [**20261204-0800-react-codegen React project generation**](20261204-0800-react-codegen.md) `2026-12-04`
- [d] [**20261204-0820-single-designer One designer for Vue 2.7, Vue 3 and React**](20261204-0820-single-designer.md) `2026-12-04`
- [d] [**20261204-1300-deps-latest Every dependency on its latest version**](20261204-1300-deps-latest.md) `2026-12-04`
- [x] [**20261209-0203-runtime-fixes Runtime and engine defects before 4.0**](20261209-0203-runtime-fixes.md) `2026-12-09`
- [x] [**20261211-0734-project-context Keep and use the project utils and constants**](20261211-0734-project-context.md) `2026-12-11`
- [x] [**20261213-0120-deps-latest Every dependency on its latest version**](20261213-0120-deps-latest.md) `2026-12-13`
- [x] [**20261214-0320-incremental-history Incremental undo history**](20261214-0320-incremental-history.md) `2026-12-14`
- [x] [**20261214-0344-v4-architecture 4.0: layered engine on an own reactive layer**](20261214-0344-v4-architecture.md) `2026-12-14`
- [x] [**20261214-0930-v4-runtime 4.0 phase 3: renderer-core, three adapters, createApp**](20261214-0930-v4-runtime.md) `2026-12-14`
- [x] [**20261214-1058-v4-vue-runtime 4.0 phase 3, step 3: Vue on the shared runtime, computed and watch**](20261214-1058-v4-vue-runtime.md) `2026-12-14`
- [x] [**20261215-0230-v4-engine-core 4.0 phase 4: engine-core, services, createEngine**](20261215-0230-v4-engine-core.md) `2026-12-15`
- [x] [**20261215-0531-v4-canvas-workbench 4.0 phase 5: canvas protocol, host split, workbench**](20261215-0531-v4-canvas-workbench.md) `2026-12-15`
- [x] [**20261215-0928-v4-plugin-api 4.0 phase 6: plugin and setter interfaces, migration guide, release**](20261215-0928-v4-plugin-api.md) `2026-12-15`
- [-] [**20261221-0714-docs-site Documentation site for 4.x**](20261221-0714-docs-site.md) `2026-12-21`
- [ ] [**20261221-1010-page-protocol-2 Protocol 2: the page code is the source of the page logic**](20261221-1010-page-protocol-2.md) `2026-12-21`
