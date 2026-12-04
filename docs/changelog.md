# Changelog

## 2026-11-13 23:58 [progress]

Initialized PMA tracking (`docs/task`, `docs/plan`, `docs/architecture.md`, this changelog).

## 2026-11-14 00:11 [progress]

20261113-2358-create-lowcode-scaffold (plan 20261114-0001-create-lowcode-scaffold):
added `@cdlab996/create-lowcode` (`packages/tools/create-lowcode`), a
scaffold for Vue 2.7 / Vue 3 material projects built with the material
builder, replacing the removed Vue CLI based `create-lowcode2.7`. The
material builder now also maps `vue/dist/vue.runtime.esm.js` (the alias of
`@vitejs/plugin-vue2`) to `window.Vue`. Verified: unit tests, generated
projects install / lint / type-check / build from packed tarballs, and their
`XButton` renders in the designer for both Vue versions.

## 2026-11-14 00:11 [decision]

Generated projects pin TypeScript 5.9: `vue-tsc` 3.3 does not run on
TypeScript 7. Vue 2.7 projects use `@vitejs/plugin-vue2` 2.3.4 outside its
declared Vite range (builds with Vite 8, needs esbuild); the template allows
esbuild's install script and the peer range in `pnpm-workspace.yaml`.

## 2026-11-14 00:11 [pitfall]

`material.loadIncrementalAssets()` fails: the Vue simulator renderer has
no `load`. Tracked as 20261114-0009-simulator-incremental-assets.

## 2026-11-14 01:26 [progress]

20261114-0009-simulator-incremental-assets (plan
20261114-0118-simulator-incremental-assets): the Vue simulator implements
`load` and `loadAsyncLibrary`, so `material.loadIncrementalAssets()` works;
nodes read the renderer's component map at render time, so a node rendered
before its component was available updates once the map changes. Verified by
tests on both Vue versions and in the designer with a create-lowcode
material.

## 2026-11-14 01:26 [progress]

Added 20261114-0117-dependency-security-alerts: Dependabot security updates
fail (transitive dependencies pinned by parents; Vue 2 alerts have no patched
release).

## 2026-11-14 03:01 [progress]

20261114-0208-dev-watch (plan 20261114-0209-dev-watch): `pnpm dev`
(`scripts/dev.mjs`) runs the designer as a development build in watch mode
served by `vite preview` through nsl, plus watch builds of the renderer UMD
bundles; `--watch <names>` adds materials, engine-ext-vue or vue-code-editor.
Pages reload after each written build.

## 2026-11-14 03:01 [pitfall]

The designer's Vite dev server does not work with the CDN globals
(`optimizeDeps.exclude` drops subpaths; no CJS interop for the global
modules outside pre-bundling). Development uses the designer build instead.

## 2026-11-14 03:31 [progress]

20261114-0320-type-check-coverage (plan 20261114-0320-type-check-coverage):
`lint:type` now checks tests and build configs (renderer per Vue version
with the test module mapping, plugins, tools, root `tsconfig.node.json`);
the errors it found are fixed by typing (no `any` / `@ts-expect-error`),
Biome warnings are cleared, and the leftover `backup` directories of
element-ui / vant2 and `meta copy.ts` of antd-vue1 are deleted.

## 2026-11-14 03:31 [pitfall]

The core was type-checked against Vue 3 only: it resolves `vue` to its own
Vue 3 dev dependency, also through the Vue 2 distribution. The renderer
tsconfigs now map `vue` per version.

## 2026-11-14 03:39 [progress]

20261114-0334-tsconfig-package (plan 20261114-0334-tsconfig-package): added
`packages/tsconfig` (`@cdlab996/lowcode-tsconfig`, private, config only),
modelled on the projects monorepo's `@cdlab/tsconfig`: `base`, `vue`,
`react` and `node` presets. Every workspace tsconfig extends a preset instead
of the root file by relative path; effective compiler options and checked
files are unchanged.

## 2026-11-14 03:54 [progress]

20261114-0346-vue-version-switch: the designer top bar has a Vue 2.7 / Vue 3
switch (segmented buttons next to the logo); it saves the current schema and
reloads with the other `?vue=`.

## 2026-11-14 04:13 [progress]

20261114-0402-composition-api-source (plan 20261114-0403-composition-api-source):
the source panel defaults to the Composition API: new pages start with
`setup()`, the bindings it returns are recorded in `meta.setupBindings` and
listed by the variable and event binding dialogs and the expression setter,
event handlers created from the designer go into `setup()` and its returned
object, and the sample schemas use `setup()`. Options API pages keep
working. Fixed the `emits` fall-through into `methods` in the parser.

## 2026-11-14 05:30 [progress]

20261114-0435-vue-code-generator (plan 20261114-0437-vue-code-generator):
Vue code generation. `@cdlab996/lowcode-code-generator`
(`packages/tools/code-generator`) turns a project schema into a Vite + Vue
2.7 / Vue 3 project: a file per page and block, router for several pages,
the source panel's code as the script, and a small runtime for data sources,
`utils`, `constants` and i18n. The material builder writes a `codegen`
manifest (component exports, styles, versions) into `assets.json`. The
designer's 出码 button (`@cdlab996/lowcode-plugin-code-generator`) previews
the files and the warnings and downloads a zip. Verified: unit tests; E2E in
the designer for both versions; the downloaded projects and a multi-page
fixture (data source, i18n, utils, Options API page) install, build and
render like the canvas in both versions.

## 2026-11-14 05:30 [pitfall]

Generated projects: pnpm 11 rejects ranges only a release from the last day
satisfies (`minimumReleaseAge`, e.g. `vue-router@^5.5.1` the day after its
release) and fails on unapproved dependency build scripts (core-js); the
generator writes range floors and `strictDepBuilds: false`. Vue 3's template
compiler rejects multi-line `function () {}` handlers; they become arrow
functions.

## 2026-11-14 06:00 [progress]

20261114-0435-vue-code-generator follow-up: code generation warns about data
sources with URLs relative to the designer (the sample's `/mock/info.json`),
and registers `v-loading` in the generated app from Element UI (Vue 2.7) or
Element Plus (Vue 3). Verified in the browser for both versions (build and
dev).

## 2026-11-14 06:00 [pitfall]

Generated projects are `"type": "module"`, so Vite follows Node's interop: a
default import of a CommonJS module (`element-ui/lib/loading`) is its
`module.exports`, with the ES exports on `.default`.

## 2026-11-14 06:30 [progress]

20261114-0547-page-management (plan 20261114-0548-page-management): the
designer manages several pages. A 页面 panel adds (route path, validated),
switches and deletes pages; every page is loaded and saved; the preview
renders the current page (`?page=`) with links to the others; the source
panel follows the current page. Verified by unit tests and an E2E on both Vue
versions (add, edit, switch, save, reload, preview, code generation, delete).

## 2026-11-14 06:30 [pitfall]

The official data source pane and schema pane assume one page: they read
`componentsTree[0]` and import the whole project, so with several pages they
edit the first page and the schema pane deletes the others. The designer
registers them with a project scoped to the current page. The source panel
read the page once on mount and saved it into whatever page was current.

## 2026-11-14 06:55 [progress]

20261114-0632-codegen-cli (plan 20261114-0633-codegen-cli): `lowcode-codegen`
in `@cdlab996/lowcode-code-generator` generates a project from a project or
root schema file into a directory or a zip, resolving the material manifests
from an assets JSON (`--base` for relative package URLs). `materialPackages`
moved from the designer plugin into the generator; components missing from
`componentsMap` are found by name in the manifests. Verified by unit tests
and by running it on the designer assets (both versions) and building the
output.

## 2026-11-14 07:10 [progress]

20261114-0632-designer-locale (plan 20261114-0633-designer-locale): the
designer switches between Chinese and English (`@alilc/lowcode-plugin-zh-en`).
The designer app, the code generator, vue-code-editor, set-doc-url,
directive-loading, manual and engine-ext-vue (setters, variable and event
binding dialogs) take their texts from the engine locale. Material titles are
not translated. Verified by a locale-file test (same keys, English without
Chinese, valid ICU) and an E2E in English on both Vue versions.

## 2026-11-14 07:10 [pitfall]

The engine's `createIntl` parses messages as ICU: an HTML tag in a message
(`<br>`) throws `UNCLOSED_TAG` when the module loads, and the designer does
not start. Fusion components keep their own Chinese defaults (dialog OK /
Cancel, empty table) unless given texts.

## 2026-11-14 07:25 [progress]

20261114-0632-blocks (plan 20261114-0633-blocks): blocks in the designer. A
node toolbar action saves the selected node tree as a named block (without
node ids, in `localStorage` per Vue version); a 区块 panel inserts a copy by
drag or click and deletes blocks. Verified by unit tests (store, id removal)
and an E2E on both Vue versions (save, click and drag insertion on another
page, reload, delete).

## 2026-11-14 07:35 [progress]

20261114-0632-lowcode-components (plan 20261114-0633-lowcode-components):
low-code components. The pages panel creates `Component` documents; each is
registered as a `devMode: 'lowCode'` component of the components pane and
refreshed when edited, so pages drop and configure it like a material
component. The renderer accepts engine-assets project schemas in the
component map and exports a runtime `lowCodeComponent` (used by the
simulator and the preview). Verified by renderer and designer unit tests and
an E2E on both Vue versions (create, use with a prop, edit, reload, preview,
code generation, build and run the generated project).

## 2026-11-14 07:35 [pitfall]

`project.exportSchema()` writes `{ devMode: 'lowCode', componentName }`
entries into `componentsMap` for every component without a package,
including `Component`, `Page` and native tags: a consumer must not take them
for schemas or imports.

## 2026-11-14 10:02 [progress]

20261114-0812-material-metas-docs (plan 20261114-0812-material-metas-docs):
the six materials cover every documented component of their library at a
pinned version (element-ui 2.15.14, vant 2.13.9, ant-design-vue 1.7.8 for
Vue 2.7; element-plus 2.14.8, vant 4.10.2, ant-design-vue 4.2.6 for Vue 3;
559 metas), generated from the versioned docs and checked by a per-material
test against the installed components. Vue and vue-router are pinned too
(catalogs, scaffold templates, generated projects). The Vue 2 renderer gives
components their real parent in `$parent` / `$children`; the material
builder and code generator handle sub-component exports.

## 2026-11-14 10:02 [pitfall]

The old metas had prop names in Chinese (name and title swapped), Vue 3
events written in kebab-case (`onExpand-change` never fires for
`expandChange`), Vant 2 events on Vant 4, dead Gitee Pages doc links, and
ant-design-vue 1.x metas written for the React / 3.x API. In the designer,
libraries that walk `$parent` (Element UI) or read child vnodes (Ant Design
Vue) see the renderer's Leaf wrapper between parent and child.

## 2026-11-14 12:20 [progress]

20261114-1022-material-screenshots (plan 20261114-1022-material-screenshots):
every material component shows a thumbnail in the components pane: rendered
from its snippet in the canvas and shipped under `screenshots/` (393 WebP,
fallback SVG for modals and sub-components). The material builder copies
`screenshots/` into the output and resolves `./` snippet screenshots against
the meta script URL. Titles no longer carry the notes in parentheses of the
doc navigation. Snippets of text components no longer show the container
placeholder.

## 2026-11-14 12:20 [pitfall]

The designer development server served runtime files other than CSS as
`text/javascript`: browsers sniff WebP and PNG but not SVG. Libraries that
read or clone the vnodes of their children (Element UI Tabs, Ant Design Vue
Tabs / Steps / Collapse) see the renderer's Leaf wrapper and render wrong in
the canvas.

## 2026-11-14 14:40 [progress]

20261114-1419-audit-fixes: Leaf is recognised by the `__lowcodeLeaf` option
in the Vue 2 parent mixin; Dependabot ignores per-target majors; releases
check that dependencies on other groups are published; the editor reads the
installed Vue 3 / vue-router 4 typings at build time and the designer
self-hosts Monaco 0.52.2; material builds copy the `.min` files when the
plain output is already minified.

## 2026-11-14 14:40 [pitfall]

The CDN Monaco 0.31 of `@alilc/lowcode-plugin-base-monaco-editor` bundles
TypeScript 4.4, which cannot read Vue 3.5 typings. Monaco workers need an
absolute `vs` path.

## 2026-11-14 15:30 [progress]

20261114-1419-repo-scripts-e2e: the material meta generator, docs fetcher
and screenshot capture live in `scripts/materials`; Playwright E2E checks
of the designer (`e2e/`, `pnpm test:e2e`) run in CI. Fixed the generator
building Element Plus ElTable from the config-provider page.

## 2026-11-14 15:30 [pitfall]

Element Plus components are registered under their unprefixed names as weak
entries; anything keyed by "main page of a component" must also look up
the prefixed export.

## 2026-11-14 16:20 [progress]

20261114-1419-designer-self-host: the designer serves the engine, React,
Fusion, its theme, lodash and moment from npm and keeps the alicdn fonts,
images and icon scripts in `public/vendor` (URLs rewritten by file name).
An E2E check fails on any third-party request.

## 2026-11-14 16:20 [decision]

Third-party asset URLs are localized by file name in the designer only
(build transform and served runtime files); published packages keep their
URLs.

## 2026-11-14 16:50 [progress]

20261114-1419-designer-storage: the designer saves through a
`ProjectStorage` interface (localStorage implementation) and exports /
imports the project as a versioned JSON file per Vue version.

## 2026-11-14 17:10 [progress]

20261114-1419-engine-ext-tests: engine-ext-vue has unit tests (utils,
style utils) and jsdom tests (event binding dialog, basic setters); the
`window.lowcodeSetterSwitch` global and the tip it showed are removed.

## 2026-11-14 18:00 [progress]

Code generator follows the renderer on: a `children` prop overriding node
children, `onUpdateXxx` handlers (`@update:xxx`), literal `v-model` values
(plain props), slots without content (left out) and the global data source
`dataHandler`. E2E: canvas selection, setter edit and undo; CI's
`webServer` path and the antd1 docs scraper verified; upload-artifact v7.

## 2026-11-14 18:40 [progress]

20261114-1419-schema-semantics: the renderer and the code generator read
node schemas through `@cdlab996/lowcode-vue-core/schema`; a conformance
suite (both Vue versions) compares the rendered and the generated output
and data sources. Fixed on the way: inline text children in generated
templates, Vue 2 `v-model:arg` (`.sync`), default GET for renderer data
sources, 204 / error bodies in the generated runtime.

## 2026-11-14 19:40 [progress]

20261114-1419-renderer-without-leaf: nodes render as their component
vnodes (no Leaf wrapper); `Leaf`, `LEAF_MARKER`, `useCurrentNode` and the
Vue 2 `$parent` mixin are removed. Vue 2 passes default slot content as
children. The antd child components are back in the components pane.

## 2026-11-14 19:40 [pitfall]

A component vnode carrying slots (even `{}`) or new hook functions is
updated on every parent render; inject does not see a provide of the same
component (the renderer passes its context to `useLeaf`).

## 2026-11-15 00:30 [progress]

Designer size: the deploy output went from 43 MB / 635 files to 32 MB / 522
files (only the Monaco languages the editors use and the material files the
designer loads are copied), and the first load from 3.5-3.9 MB to 2.6-3.0 MB
gzipped: Monaco loads when an editor first opens (the editors' CDN path is
rewritten to the self-hosted copy) instead of before `init()`. Fixed on the
way: `dist/simulator.css` of the renderer packages was a directory (the
production canvas had no styles); the components pane loaded a card
screenshot from a third-party host.

## 2026-11-15 00:30 [pitfall]

tsdown `copy` takes `to` as a directory. The designer's development preview
served the core's `simulator.css`, so only production builds lacked it.

## 2026-11-15 12:00 [progress]

From the official demo: canvas context menu (`enableContextMenu`), canvas
locale switch, preview in the canvas locale with the project messages and
locale links, and a reset to the sample project (`ProjectStorage.clear`).
Fixed: the canvas never received the project messages (the simulator read
them from the injection instead of the host's `i18nConsumer`), and saved
projects did not restore their `i18n`.

## 2026-11-15 12:30 [pitfall]

`@alilc/lowcode-plugin-base-monaco-editor` pins `@monaco-editor/loader`
1.3.0, which injects Monaco's AMD loader again on every `init()` while
Monaco loads ("Identifier '_amdLoaderGlobal' has already been declared").
Hidden while the designer preloaded Monaco; with Monaco on demand it showed
when editors mounted during the load. Overridden to ^1.7.0 (one copy); the
code generator E2E delays Monaco to cover it.

## 2026-11-15 14:30 [progress]

JSONP data sources (renderer handler, generated runtime, data source pane
type with `jsonpCallback` / `jsonpCallbackFunction`, conformance-tested);
materials added at runtime by their `assets.json` URL (designer 物料 panel,
saved with the project); Vue 3 targets on vue-router 5.5 (renderer bundles,
code editor typings, generated projects).

## 2026-11-15 14:30 [pitfall]

`material.setAssets()` is asynchronous: not awaited, it replaced the assets
the project materials had merged meanwhile (their packages missed from the
saved project, so the preview could not render them).

## 2026-11-15 12:00 [decision]

20261115-1200-public-core-unified-release: `@cdlab996/lowcode-vue-core` is
published. vue2 / vue3 and the code generator depend on it (`workspace:*`)
instead of inlining it; only the UMD bundles still inline it. Inside the
repository it exports its sources, `publishConfig` points the published
package at its tsdown `dist`. Every public package now shares one version
(1.2.0): `pnpm release` (bumpp, `bump.config.ts`, also updating the
scaffold templates' material builder range) tags `v<version>`, and
`release.yml` publishes all packages from that tag. The per-group tags and
`scripts/check-release-deps.mjs` are removed. `pnpm check:publint` runs in
CI and before publishing; it made vue-code-editor ESM only (its CJS types
were wrong; not yet on npm). Verified: lint, type-check, 483 unit tests,
publint, packed core / vue2 / vue3 / code generator installed in Vue 2.7 and
Vue 3 projects (types and one shared adapter), 29 E2E tests.

## 2026-11-15 15:00 [progress]

20261115-1500-docs-refresh: the README now starts with the designer links, a
screenshot, a "which package" table and a render example; the contributor
content (scripts, tests, catalogs, material metas, CI, release, deploy)
moved to `CONTRIBUTING.md`. `docs/architecture.md` is an overview (package
graph, how one designer serves two Vue versions, schema consumers,
materials). The six material READMEs are generated by
`scripts/materials/readme.cjs` (pinned version, meta count, UMD global) and
the `materials` tests fail when one is stale. The directive-loading, manual
and set-doc-url READMEs are rewritten; the vue2 / vue3, designer and
engine-ext-vue READMEs and the unified-renderer note are corrected
(vue-router in the UMD bundles, `dev:bare`, rendering without Leaf). The
designer's help button opens the usage guide
(`/posts/lowcode-engine-vue-guide/`). Verified: lint, type-check, 483 unit
tests; E2E not run (no behaviour change besides the help link).

## 2026-11-15 16:00 [progress]

20261115-1600-history-migration-docs: `docs/history.md` records the lineage
(KNXCloud's renderer, the Vue 2.7 fork of 2023, eight repositories), the
problems of the old packages (the 31 findings of the renderer audit, two
renderers drifting, the wrapper per node, hand-written metas, CDN) and what
answers each. `docs/migration.md` maps the old packages to the new ones and
lists the API and rendering differences with the steps to move over. The
README links both under "Background". Docs only.

## 2026-11-15 17:00 [progress]

Docs: `docs/history.md` gains a measurement of the published Vue 2.7
renderer 1.0.0 against the core (1000-row loop under jsdom: 3001 -> 4
expression compilations per mount, 3000 -> 0 per update, 3006 -> 2004
component instances, mount 149 -> 84 ms, update 95 -> 47 ms). The old
repositories and packages stay available, frozen, with a notice pointing
here (`docs/history.md`, `docs/migration.md`, README). `docs/architecture.md`
describes the canvas protocol.

## 2026-11-15 18:00 [progress]

20261115-1800-vue3-directives: `v-loading` works on Vue 3. Materials can
export `directives`; `buildComponents` registers them through the new
`VueAdapter.registerDirective`, and the Element Plus material exports
`{ loading: vLoading }`. Verified: unit tests on both Vue versions (adapter,
library directives, manifest parser), a new E2E check on both versions, the
whole E2E suite (31 tests).

## 2026-11-15 18:00 [pitfall]

A Vue 2 library script can register directives by itself (`window.Vue`); a
Vue 3 one cannot, and the apps of the canvas and the preview are created by
the adapter. The Vue 3 adapter skipped an unresolved `v-<name>` prop with
only Vue's console warning, so the setting silently did nothing.

## 2026-11-15 19:00 [pitfall]

Vue 3 patches the directives of a vnode by index (compiled templates never
change them): a rendered node that gained `v-loading` in the designer threw
"Cannot read properties of undefined (reading 'value')" in
`invokeDirectiveHook` when a parent's directives were merged with it
(a Vant tab pane), and broke the canvas. The Vue 3 adapter now adds the
directive keys to the vnode key, so such a node is replaced instead of
patched. Found only once the directive resolved at all; covered by an
adapter test and an E2E check (33 E2E tests, 491 unit tests).

## 2026-11-15 20:00 [progress]

20261115-2000-duplication-cleanup, after an audit for duplicated
functionality and dead code:

- `CIconSetter` moved from the designer app into `lowcode-engine-ext-vue`
  (the materials referenced a setter only the app registered). It takes the
  icon set as a `library` prop instead of reading `?client=h5`, and bundles
  the fonts (the Element one pointed at a path that did not exist). The
  Element Plus metas use `StringSetter` for `icon`: Element Plus takes
  components, not the Element UI class names.
- The expression, class name and events setters and the variable / event
  binding dialogs read the current document (`currentRoot`) instead of
  `componentsTree[0]`, the first page of the project.
- The designer no longer overrides `ExpressionSetter` (its copy ignored the
  bindings of `setup()`).
- Core: route guards are implemented once (`VueAdapter.onRouteGuards` is
  gone), `slotChildren` and `listenersAsProps` exist once, dead simulator
  helpers (`check-node`, `logger`, a second `isObject`) and
  `baseRendererPropKeys` are removed.
- Unused dependencies removed (lodash / react / less in three materials,
  `@alifd/next` peers of three plugins, two dependencies of vue2 / vue3
  that the core already brings); the material scripts share one library
  table; commented-out code removed from engine-ext-vue; unused Vue shims
  removed from the materials.

Verified: lint, type-check, 491 unit tests, publint, 35 E2E tests.

## 2026-11-16 12:00 [pitfall]

The designer's save shortcut was bound to `command+s`: in the engine's
hotkey map `command` is the Meta key, so Ctrl+S on Windows / Linux opened
the browser's "save page" dialog instead. It is `mod+s` now (⌘ on macOS,
Ctrl elsewhere), covered by an E2E check pressing `ControlOrMeta+s`
(36 E2E tests).

## 2026-11-28 10:00 [progress]

20261128-1000-dependency-upgrade: Biome 2.6.9, Playwright 1.65.1,
@types/node 26.6.11, Vite 8.4.0, Vitest 5.1.2, intl-messageformat 12.2.1,
Vue 3.5.46, vue-router 5.5.3, @babel/types 8.1.3, in the catalogs, the
scaffold templates, the versions of generated projects and the source panel
typings. The pinned lines are unchanged. `@babel/types` is no longer a
dependency: the source panel used it for one type cast of acorn's result,
which acorn types itself. Verified: lint, type-check, 491
unit tests, publint, 36 E2E tests.

## 2026-11-28 10:00 [pitfall]

vue-router 5.5.3 reads the `__VUE_OPTIONS_API__` build flag. The UMD bundles
inline its esm-bundler build and only defined `__VUE_PROD_DEVTOOLS__`, so
the Vue 3 canvas threw "**VUE_OPTIONS_API** is not defined" and rendered
nothing. Unit tests do not load the bundles: only the E2E checks showed it.
Dependabot splits a dependency of the root and of the scaffold templates
into one pull request per directory, and `versions.test.ts` fails each of
them alone.

## 2026-12-03 02:32 [decision]

Repository created without upstream history from the official LowCode Engine
`release/1.3.3-beta` merged with `develop` (the newest public source; npm
1.3.3 / 1.3.4 were published without public source). Forking was dropped since
upstream is no longer maintained; `feat/runtime-2.0` was rejected as a base (an
unfinished rewrite whose designer does not compile). The designer shell stays
React. The official checkout is kept in `tmp/lowcode-engine` for reference.

## 2026-12-03 03:25 [progress]

20261203-0232-modern-toolchain: the toolchain follows lowcode-engine-vue.
pnpm 12 workspace with catalogs and a committed lockfile on Node >= 24.15,
tsdown builds (ESM, `.d.mts`, `index.css` from Less / Sass), the engine's UMD
bundle (`dist/js/engine-core.js`, `dist/css/engine-core.css`, global
`AliLowCodeEngine`) built with Vite, Vitest projects in jsdom, Biome,
TypeScript 7 through the private `@cdlab996/lowcode-tsconfig`, publint, bumpp
with one version (2.0.0-alpha.0), CI and release workflows, Dependabot.
Packages are renamed `@alilc/lowcode-*` -> `@cdlab996/lowcode-*`; React,
ReactDOM and Fusion are peers. Removed: the React renderers, `ignitor`,
`modules/` (code generator, material parser), the Docusaurus site, lerna,
Babel, Jest, Enzyme, f2elint, husky, commitlint and the official workflows.
Verified from a clean install: build, 685 tests passed / 24 skipped (as
before), lint, publint; the bundle swapped into lowcode-engine-vue's designer
passes its 36 E2E tests. Runtime dependencies keep their lines.

## 2026-12-03 03:25 [decision]

Class fields use define semantics (`useDefineForClassFields: true`): the
official build kept fields without initializer (`this.x = void 0`), and the
tests rely on a declared field existing when `makeAutoObservable(this)` runs;
TypeScript's `false` drops such fields. Biome's import sorting is off: barrels
re-export in an order that initialization depends on (packages import their
own entry and each other in cycles). The setter registry reads
`window.AliLowCodeEngineExt` instead of `require('@alilc/lowcode-engine-ext')`,
which webpack used to map to that global. `pnpm lint:type` is not in CI until
the inherited type errors are fixed (20261203-0320-fix-type-errors).

## 2026-12-03 03:25 [pitfall]

- Sorting imports reordered `export *` in barrels and broke initialization
  ("Logger is not a constructor"); the original order was restored from the
  official sources.
- Rolldown externals leave `require()` of bundled CommonJS dependencies
  (mobx-react, the JSX runtime) in a UMD bundle; the engine resolves the page
  globals to `module.exports = window.X` instead.
- Vitest does not invalidate its transform cache when a tsconfig changes:
  clear `node_modules/.vitest-cache` after changing compiler options.
- Vitest constructs `vi.fn()` mocks with `new` only from function
  implementations, not arrow functions; jsdom scripts run in jsdom's own
  window (`globalThis.jsdom.window`), not the test's global.

## 2026-12-03 04:10 [progress]

Repository files aligned with lowcode-engine-vue: the same `.gitignore`, a
`clean.sh` driven by a directory list, repository metadata in the root
`package.json`, and a copy of `LICENSE` published with every package. Biome
also sorts `package.json` keys (`useSortedPackageJson`).

## 2026-12-03 06:10 [progress]

20261203-0320-fix-type-errors: `pnpm lint:type` reports no errors (from 378)
and runs in CI and the release workflow; Biome reports no warnings (38
`noImplicitAnyLet`). Type-only changes; the engine bundle still passes the 36
E2E checks of the lowcode-engine-vue designer. Public type corrections in
`@cdlab996/lowcode-types`: component hooks take the DOM `MouseEvent`, a
component's `schema` may be a project schema (low-code components),
`IPublicTypeJSSlot.visible`, a window `icon` may be a component, a PanelDock's
`content` may be a panel config without `type`, a panel's `description` takes
`TipContent`. `editor-core` drops `strict-event-emitter-types`;
`plugin-designer` depends on `@cdlab996/lowcode-types`. The engine's
`vite.config.ts` is type-checked with the Node preset (`lib: ES2023`).

## 2026-12-03 06:10 [pitfall]

`ISettingField` was `typeof SettingField` (the constructor) since upstream
`develop` commit `dc98670c3` replaced the interface with it; 121 of the 378
type errors came from it. It is now the instance type.

## 2026-12-03 08:00 [progress]

20261203-0640-merge-vue-repo: the code of lowcode-engine-vue (renderer,
plugins, materials, tools, designer app, E2E, scripts, docs, tasks and
plans) is part of this repository, copied without its history. Engine
packages moved to `packages/engine/*`. One workspace, Biome, Vitest and
Playwright config, merged `tsconfig` presets (the engine's `react.json` is
now `engine.json`), merged CI, release, deploy and Dependabot, lockfile from
scratch. The Vue packages use `@cdlab996/lowcode-types`, `-utils`,
`-designer`, `-engine` instead of the `@alilc` packages (peers
`workspace:^`), and the designer serves the engine built here. Every public
package is at 2.0.0; the next release (2.1.0) publishes the engine for the
first time. Checks: build, lint, lint:type, 1176 unit tests, publint, the
designer build and its 36 E2E checks.

## 2026-12-03 08:00 [decision]

Engine packages export their sources under the `source` condition and their
`dist` by default. Under the Vue packages' compiler options the engine
sources do not type-check (legacy decorators, JSX runtime), so the Vue
packages consume the built engine like any npm consumer, while the engine
packages (`customConditions: ["source"]`), their tests and the UMD build keep
reading sources.

## 2026-12-03 08:00 [pitfall]

Biome's `useSortedPackageJson` moves the `types` condition first in
`exports`, ahead of a custom condition. The dev `exports` of the engine
packages therefore have no `types` entry: TypeScript finds `index.d.mts`
next to the `default` `index.mjs`.

## 2026-12-03 10:00 [progress]

20261203-0820-react-app: the repository presents the engine first and the
React and Vue renderers as adapters, with a designer for each.
`packages/renderer/core` is now `vue-core`, `apps/designer` is now
`apps/designer-vue`, and `apps/designer-react` is new (React canvas, Fusion
materials from `@alilc/lowcode-materials`, page saved in `localStorage`,
preview with the React renderer). Brought in from the official repositories
(no history): the React renderer core, React renderer and React simulator
(`packages/renderer/react-core`, `react`, `react-simulator`, Jest tests moved
to Vitest), the data source types and engine (`packages/engine/datasource-*`,
ava tests run through a small adapter on Vitest), and the nine official
designer plugins (`packages/plugins/*`); both designers use them, and no
`@alilc` package is left in the lockfile. `@alilc/lowcode-test-mate` became two
helpers in the designer tests. Checks: lint, lint:type, 1310 unit tests,
publint, both designer builds, 41 E2E checks (36 Vue, 5 React).

## 2026-12-03 10:00 [decision]

Four official plugins (base-monaco-editor, components-pane, schema, inject)
keep `strict: false`, as upstream compiled them; datasource-pane too (its
xstate and Formily typings fail under strict). The plugins type-check
against the built engine (`customConditions: []`). Tightening them is a
follow-up task.

## 2026-12-03 10:00 [pitfall]

Biome's safe fixes rewrite `@ts-ignore` to `@ts-expect-error` (which fails
when unused) and its unsafe fixes rewrite `delete obj.key` to
`obj.key = undefined`, which changed the React renderer's output (a snapshot
caught it). Brought-in code is fixed with safe fixes only; deletes that must
remove a key keep `delete` with a `biome-ignore`.

## 2026-12-03 10:00 [pitfall]

`renderer-core`'s `jsonp()` never resolved (`.then` without `return`), so
JSONP data sources always failed in the React renderer. Fixed with a test.

## 2026-12-03 11:00 [decision]

Roadmap (plan 20261203-1100-react-antd-roadmap): React 18 with our code
ready for 19; the designer UI moves from Fusion to Ant Design 6 together
with Tailwind; antd 6 materials replace the Fusion materials of the React
designer; then React 19. Fusion's `lib` calls `findDOMNode` (removed in
React 19) in 43 files and has no maintained line, which is why it goes. The
official `feat/runtime-2.0` branch is not a base (empty engine entry and
React simulator); its React runtime and protocol types are candidates to
take later. Tailwind (task 20261203-1030-tailwind) also removes UnoCSS from
vue-code-editor.

## 2026-12-03 12:30 [progress]

20261203-0320-react-18: React, ReactDOM and react-is 18.3.1 (types 18),
@testing-library/react 16, mobx-react 9; peer ranges `^18.0.0`. Our code no
longer uses what React 19 removes: `createRoot` (inside `flushSync` where
the engine relied on a synchronous mount: the workbench, the React canvas),
a fiber lookup instead of `findDOMNode` (`findDOMNode` in
`@cdlab996/lowcode-utils`, the React simulator's DOM lookup without fallback),
`UNSAFE_` for the remaining legacy lifecycles, tests on `createRoot`,
`React.act` and Testing Library's `fireEvent`. `react-dom/client` maps to the
`ReactDOM` global (React 18's UMD build carries `createRoot`).
datasource-pane drops the unused `@xstate/react`; Formily's array components
get peer rules for React 18. Type changes of `@types/react` 18 (no implicit
`children`, `ReactNode` without `{}`, `this.context` as `unknown`): explicit
`children` props, `declare context`, casts where a title or tip config is
rendered. Two React renderer snapshots changed (an empty text child
serializes as a self-closing element). Checks: lint, lint:type, 1310 unit
tests (no React warnings in the output), publint, both designers on React
18.3.1 with 41 E2E checks.

## 2026-12-03 14:30 [decision]

antd 6's UMD build does not export `StyleProvider`, so antd's runtime
styles cannot go into a cascade layer. antd stays unlayered; Tailwind
(`@cdlab996/lowcode-style`, prefix `tw`, no preflight) covers layout and
spacing and does not override antd components. Static `message` / `Modal`
get the engine theme through `ConfigProvider.config({ holderRender })`.
antd modals sit 100px from the top by default: use `centered` (the E2E
check of the new page dialog expects a centered dialog).

## 2026-12-03 14:30 [progress]

20261203-1100-designer-ui-antd phases 0 and 1 (plan
20261203-1300-designer-ui-antd): antd 6, @ant-design/icons 6, dayjs and
Tailwind 4 on the designer pages; the engine mounts its workbench inside
antd's `ConfigProvider` / `App`; the designers' app shells use antd and
Tailwind. Fusion stays loaded until phase 5. Checks: lint, build,
lint:type, tests, 41 E2E; screenshots compared.

## 2026-12-03 18:00 [pitfall]

The tsdown-built plugins (components pane, data source pane, simulator
select, zh-en, inject, base Monaco editor) emitted `dist/index.css` but their
JS never imported it, and no designer imported it either: their styles were
missing in both designers since they were brought in. tsdown's
`css.inject: true` keeps the import in the output. A plugin using Tailwind
builds its CSS with `transformer: 'postcss'` and `@tailwindcss/postcss`;
tsdown's PostCSS mode needs `postcss-import`, which tsdown does not declare
(dev catalog). antd 6's tabs render `ant-tabs-body-holder` /
`ant-tabs-body` / `ant-tabs-content`, not the 5.x `-content-holder` /
`-tabpane` names.

## 2026-12-03 18:00 [progress]

20261203-1100-designer-ui-antd phase 2 (plugins): every plugin outside
engine-ext-vue runs on antd; UnoCSS, Less, Sass and Formily left the
plugins. BREAKING (datasource-pane): a data source type's `schema` is read
as JSON Schema by the pane's own antd form (`type`, `title`, `required`,
`default`, `enum`, `readOnly`, `x-display`, `x-component`,
`x-component-props`, `x-expression`); Formily features (`x-reactions`,
`x-decorator`, other components) are not supported, and params rows are no
longer sortable. The codegen E2E check fails about 1 run in 12 on a
`Canceled` page error from Monaco disposing an editor with a pending task
(the preview remounts its editor per file).

## 2026-12-03 20:00 [pitfall]

engine-ext.js loads in the page head: anything creating DOM at module load
fails (`document.body` is null). antd's `createFromIconfontCN` adds a script
to the body, so the custom icon component creates it on first render. In
jsdom, antd needs `ResizeObserver` and `matchMedia`
(`packages/plugins/engine-ext-vue/tests/dom-setup.ts`), and without the
engine's `ConfigProvider` antd spaces out two-character Chinese button
labels (`确 定`). The designers' `vite preview` serves engine-ext from the
copy made by the designer build: rebuild the designer to see a change.

## 2026-12-03 20:00 [progress]

20261203-1100-designer-ui-antd phase 3 (engine-ext-vue): the setters and the
event / variable binding dialogs run on antd, no Less or Sass left in the
package; the React designer's workbench fills the window (its settings pane
was hidden). Checks: lint, lint:type, 1315 unit tests, 46 E2E.

## 2026-12-03 22:00 [decision]

BREAKING (engine, phase 4 of plan 20261203-1300-designer-ui-antd):
`commonUI` exposes antd 6 components under their antd names (`Modal`,
`Tabs`, `Spin`, `Popover`, `Tooltip`, `Steps`, `message`, ...) and an `Icon`
of the engine icon font; the Fusion ones (`Balloon`, `Dialog`, `Loading`,
`Message`, `Overlay`, `Search`, `SplitButton`, `Step`, `Tab`) are gone.
`parseContextMenuAsReactNode` became `parseContextMenuAsItems` (antd `Menu`
items) and `createContextMenu` takes those items. String icons render
`<i class="lc-icon lc-icon-<name>">` (same glyph names as before). The
setter popup ignores `hasMask` / `safeNode` (removed from `PopupExtProps`).

## 2026-12-03 22:00 [pitfall]

TypeScript 7 includes no `@types/*` package unless `types` lists it. The
engine and the Vue renderer tests type-checked against Node's `events` /
`process` only because Fusion's typings referenced `node`; removing Fusion
broke them. The engine preset and the Vue renderer configs list
`types: ["node"]`. Two copies of `@monaco-editor/loader` (designer app and
engine-ext bundles) each inject the AMD loader when they start loading at
the same time (`_amdLoaderGlobal` redeclared): base-monaco-editor shares
one loading promise on `window`.

## 2026-12-04 00:00 [progress]

20261203-1100-designer-ui-antd and 20261203-1030-tailwind completed (plan
20261203-1300-designer-ui-antd phase 5): the designer pages run without
Fusion, its theme and moment; no Less or Sass left in the repository (all
compiled to the equivalent CSS). The engine icon font now carries Fusion's
base glyphs too (phase 4 missed them: close / help / arrow icons were
blank). Designer load time (median of 3): Vue 3 1029 ms -> 937 ms, React
762 ms -> 678 ms. Checks: lint, lint:type, 1321 unit tests, publint, 46 E2E.

## 2026-12-04 02:00 [decision]

BREAKING (React designer and renderers, task 20261203-1100-antd-materials):
the React designer uses `@cdlab996/lowcode-materials-antd` (antd 6, antd's
own component names: `Button`, `Typography.Text`); `@alilc/lowcode-materials`
and every Fusion package are gone. The React renderer's adapter has no
`setConfigProvider` / `getConfigProvider` and wraps no ConfigProvider; the
design-mode overlay wrapper applies to `Modal` and `Drawer`. The canvas
passes container children as React children (one child is not an array).
engine-ext-vue drops `IconSetter` (Fusion icon names, no material uses it).
The canvas click guard ignores antd form controls (`.ant-*`) instead of
Fusion's. Deprecated antd components (`List`, the children forms of `items`
/ `options` / `treeData`) and render-prop / context components get no meta.

## 2026-12-04 02:00 [pitfall]

The React canvas handed every container its children as an array, so antd
components using `React.Children.only` (`Dropdown`) failed; and dropping the
third `createElement` argument let a `children` of the props through to void
elements (`input`): pass the children as arguments, `undefined` when there
are none. The code generator preview remounted its Monaco editor per file
(`key`), and a disposed editor with a pending task threw `Canceled`: it
keeps one editor with one model per file (`path`).

## 2026-12-04 02:00 [progress]

20261203-1100-antd-materials completed: `@cdlab996/lowcode-materials-antd`
with 102 component metas generated from the antd 6.7.2 docs
(`scripts/materials`, `antd6`), prop and event names type-checked against
antd (`tests/props.ts`), snippets, 91 screenshots, README; the React
designer, its preview and the React renderers on it, renderer tests on
library-free stand-in components; unused vendor files of both designers
removed. Checks: lint, lint:type, unit tests, publint, 47 E2E (new: every
antd snippet renders).

## 2026-12-04 02:30 [progress]

20261204-0047-redundancy-cleanup (plan 20261204-0047-redundancy-cleanup):
removed every `@deprecated` engine member with its implementation, the
engine cabins (`common.*Cabin`; plugins use `commonUI.Title` / `Tip` /
`createSettingFieldView` / `PopupContext` and `common.utils` locale
functions), the deprecated type guards and enums of `@cdlab996/lowcode-types`,
and the compatibility paths for old engines and platforms: Legao schema
conversion, Vision transducers / `prototype` / `isFromVC`, advanced
`autoruns` / `initials` / `filters` / `isTopFixed`, node addons, the
`componentList` assets protocol, numeric transform stages, the React
renderer's legacy i18n / variable props, inject's `__inject*` URL flags,
components-pane's old-engine branches. Deleted `docs/history.md`,
`docs/migration.md` and the README background. Setters are registered once,
by `AliLowCodeEngineExt.plugin`; the schema, data source and components
plugins edit the current document and are registered directly by both
designers; datasource-pane lost its dead and duplicated components. The page
globals plugin and the designer runtime helpers live in `scripts/vite/`.
Verified: lint, lint:type, 1267 unit tests, publint, 47 E2E.

## 2026-12-04 02:30 [decision]

Breaking for third-party plugins (accepted in the product-development
stage): the engine registers no setters (register `AliLowCodeEngineExt.plugin`),
`common.*Cabin` and all deprecated members are gone, the plugins' `./pane`,
`./editor` and `./locale` entries are removed. `setters.createSetterContent`
stays public: the mixed setter renders setters through it.

## 2026-12-04 02:50 [progress]

20261204-0153-antd-meta-quality: the material generator reads the backtick
literal unions of the antd 5+ docs (`` `a` \| `b` ``, `Cascader.SHOW_*` as
their values), keeps boolean / number defaults of props with several setters
and drops `true` / `false` defaults of props without a boolean setter, and
titles props without generic openings ("语法糖", "设置"). Regenerated the antd
metas: 59 components with radio / select setters (was 21), no string
booleans (Button `loading` no longer spins).

## 2026-12-04 02:50 [progress]

20261204-0153-react-source-panel (plan 20261204-0153-react-source-panel):
`vue-code-editor` is now `@cdlab996/lowcode-plugin-code-editor` with
`framework: 'react' | 'vue2' | 'vue3'`; the React designer gets a source panel
(page class: `state` field, page methods, renderer lifecycles; plain
JavaScript, JSX refused) on the same editor, CSS tab and save flow.
Verified: lint, lint:type, 1275 unit tests, publint, 49 E2E.

## 2026-12-04 02:50 [decision]

The source panel's package and plugin names changed
(`@cdlab996/lowcode-plugin-vue-code-editor` / `vueCodeEditor` ->
`@cdlab996/lowcode-plugin-code-editor` / `codeEditor`) and `{ vue: 2 | 3 }`
became `{ framework }`; no alias is kept.

## 2026-12-04 03:40 [progress]

20261204-0300-react-designer-parity (plan 20261204-0300-react-designer-parity):
the project features of the Vue designer (pages, low-code components, blocks,
materials, canvas locale, save / export / import / reset / preview, logo,
project storage) are now `@cdlab996/lowcode-plugin-project`, used by both
designers. The React designer gains them plus inject and set-doc-url, a
two-page sample and a preview by page and locale with low-code components.
The React simulator now routes documents whose file names are route paths.
Verified: lint, lint:type, 1276 unit tests, publint, 54 E2E.

## 2026-12-04 03:40 [decision]

Project files are `lowcode-engine-project` with `runtime: 'react' | 'vue2' |
'vue3'` (was `lowcode-engine-vue-project` with `vue`); old Vue files are not
read. React code generation is a separate task (20261204-0330-react-codegen).

## 2026-12-04 04:40 [progress]

20261204-0400-designer-ui-consistency: the designer UI uses antd's default
radius (the theme no longer sets `borderRadius: 3`; the engine's boxed controls
follow at 6px) and `@ant-design/icons` for its chrome: left / top bars, panel
headers, outline tree, canvas node toolbar, settings fields, setter actions
and plugin panels. Removed the hand-written SVG icons of the designer,
outline pane, skeleton and plugins and `SVGIcon`; `createIcon` sizes element
and component icons by font size. The style setter keeps its icon font.

## 2026-12-04 04:40 [progress]

20261204-0400-react-function-source (plan 20261204-0400-react-function-source):
the React source panel edits `export default function Page(props)` with
`useState`, one mount `useEffect` (its cleanup on unmount), `usePage()` for
the page context and functions; saved as the `state` / `lifeCycles` /
`methods` the class-based renderer runs, page names rewritten to
`this.<name>` (scope-aware), and written back the same way. Verified: lint,
lint:type, 1275 unit tests, publint, 54 E2E.

## 2026-12-04 05:00 [progress]

Top bar and panel header alignment: undo / redo are two standard buttons
(spaced like the other top bar buttons, not a compact group); the pin and
close buttons of a panel are centred on its title line; the schema panel's
save button is a primary button in a toolbar of the panel instead of being
positioned over the panel header.

## 2026-12-04 05:30 [progress]

Designer panels: content aligned with the panel title at 16px (pages, blocks,
materials, data source, components, source panel; title padding 16px);
Tailwind spacing and text sizes in px in `@cdlab996/lowcode-style` (the
engine's 12px root font size shrank the rem-based utilities by a quarter);
the components pane's group tabs are antd `Tabs`; the data source pane drops
its duplicated title, "新建" is primary and the other actions default buttons;
the save buttons of the source and schema panels are both small primary
buttons, the source panel's tabs line tabs.

## 2026-12-04 06:50 [progress]

20261204-0600-designer-chrome-antd, phases 1 and 2: the designer chrome
uses antd components instead of the engine's hand-written widgets: tooltips
(the `Tip` system, `data-tip` and `commonUI.Tip` removed), the settings
popup, the context menu (now a `Dropdown` with the designer theme), the node
selector, the docks, block / accordion fields (`Collapse`), the components
pane (`Collapse`, `Card.Grid`), the simulator size switch (`Segmented`), the
outline filter and the event / variable binding dialogs. Verified: lint,
lint:type, 1275 unit tests, publint, 54 E2E.

## 2026-12-04 07:20 [progress]

Small fixes: the material generator reads the setters of a prop from the
members of its union only (`boolean | { delay: number, icon: ReactNode }` is
a boolean or an object: Button `loading` is a switch), and the string a
ReactNode allows comes after the declared types; inline setting labels are
one line (`Title` `ellipsis`, antd `Typography`), a cut label shows in full
in its tooltip. Task `add-endpoint` marked deleted (no detail file).

## 2026-12-04 07:50 [progress]

20261204-0600-designer-chrome-antd, phase 3: the outline tree renders with
antd `Tree`; the engine's drag and drop and drop line work on its flat rows.
Added outline E2E (select, hide / show, drag reorder). Verified: lint,
lint:type, 1276 unit tests, publint, 57 E2E.

## 2026-12-04 08:50 [progress]

20261204-0820-single-designer: `apps/designer-vue` and `apps/designer-react`
are one app, `apps/designer`, whose top bar switches the canvas between
Vue 2.7, Vue 3 and React (`?runtime=vue2|vue3|react`, default `vue3`; the
switch saves the project and reloads, each runtime keeps its own project).
`pnpm dev` (nsl name `lowcode`) and `pnpm build:designer` replace the per-app
scripts; Playwright runs every project against one server (5577); the
deploy publishes one Pages project. `?vue=2|3` is gone. Verified: lint,
lint:type, 1276 unit tests, publint, 58 E2E.

## 2026-12-04 09:00 [decision]

The designer deploys to the Cloudflare Pages project `lowcode-engine`
(`https://lowcode-engine.pages.dev/`, created on the first deploy;
`CLOUDFLARE_PAGES_PROJECT` overrides it). The `lowcode-vue` and
`lowcode-react` projects are no longer deployed.

## 2026-12-04 09:10 [decision]

The designer opens the React runtime by default (`?runtime=` absent);
`?runtime=vue3` / `?runtime=vue2` open the Vue ones.

## 2026-12-04 09:20 [progress]

Undo / redo in the top bar: one antd `Space.Compact` button group.

## 2026-12-04 09:30 [progress]

Panel pin / close buttons: antd icon-only buttons (`icon`), square 24px;
the workbench CSS no longer sets their height to `auto`.

## 2026-12-04 09:40 [progress]

Outline pane spacing: no rule between the filter and the tree; the filter
sits under the panel title (`0 16px 16px`), the tree below it with 12px
sides.

## 2026-12-04 09:50 [pitfall]

`.lc-title` (editor-core `title.css`) sets `line-height: initial
!important`: inside an antd row whose height comes from its line height
(the outline's `Tree` rows), a title container shrinks to the text and sits
at the top. The outline gives its row titles the tree's title height
(`--ant-tree-title-height`).

## 2026-12-04 10:20 [progress]

Designer chrome alignment pass (scripted: every icon / text of the chrome
against the vertical center of its antd row, in the three runtimes, every
dock panel and settings tab; plus screenshots of the panes and dialogs):
group fields (antd `Collapse`) line up with the inline fields (16px sides);
the mixed setter's rules follow the `Collapse` DOM again (its variable
switch overflowed the pane in block fields); the events setter loses its
own 10px inset; the style setter's icon radios are centered; the variable
dialog's list fits its labels; Monaco editors show no current-line box or
overview ruler marks unless focused.

## 2026-12-04 10:20 [pitfall]

Setter CSS written against the engine's old field DOM
(`.lc-block-field > .lc-field-body`) silently stops matching when the
field renders through antd (`.ant-collapse-body > .lc-field-body`). After
changing a field's markup, grep the setters' CSS for the old selectors.

## 2026-12-04 10:50 [progress]

The React runtime declares the `Page` meta (style and className supports)
like the Vue assets: the page has its 样式 tab again. E2E: the page's style
tab, and no horizontal overflow in any settings tab (it failed before the
group-field fix).

## 2026-12-04 10:50 [pitfall]

`pnpm dev` writes a development build into `apps/designer/dist` (no
`/runtime/` copies; its preview serves them). An E2E preview of the same
directory breaks while it runs: build the E2E copy elsewhere
(`vite build --outDir ../../.tmp/e2e-dist`, `vite preview --outDir ...`).

## 2026-12-04 11:00 [progress]

Settings group headers (block / accordion fields) on the tinted background
with top and bottom rules, like the components pane's categories; their
variable switch is centered in the 38px header.

## 2026-12-04 11:15 [pitfall]

antd 6.7 renamed the Tabs internals: `.ant-tabs-content-holder` is
`.ant-tabs-body-holder > .ant-tabs-body > .ant-tabs-content`, and there is
no `.ant-tabs-tabpane`. CSS written for the old names silently stops
matching: the components pane lost its scroll container. Fixed (also the
search results list), with an E2E that scrolls both.

## 2026-12-04 11:40 [progress]

One look for the designer's collapsible groups: `lc-group-collapse`
(editor-skeleton field CSS: tinted header between rules, arrow first, 16px
sides) on the setting groups, the components pane categories (their card
flat under the header) and the style setter's sections (spanning the pane).
Scrollbars of the designer chrome and its popups are thin
(`scrollbar-width: thin`, as on ant.design). The style setter's margin box
side inputs fit the pane (40px, centered on their strip).

## 2026-12-04 11:55 [progress]

Group headers: no rounded corner (antd rounds the last item's header with
a more specific selector; the rule doubles its class), and single rules:
the first group under a tab bar drops its top rule, the components grid's
top line covers its category's bottom rule, and between categories the
header's top rule takes the grid's last line.

## 2026-12-04 12:40 [progress]

20261204-0600-designer-chrome-antd, phase 4 (done): the style setter's
editors on antd: rows on the settings pane's field grid, one value per row,
input prefixes for multi-value rows, full-width radio groups, antd
`ColorPicker` (as the prefix of a free-text input; also the color setter,
`react-color` dropped), button grids for the background position and the
border sides, a framed CSS editor. Verified: lint, lint:type, 1276 unit
tests, publint, 64 E2E (new style setter E2E).

## 2026-12-04 14:30 [progress]

20261204-1300-deps-latest, batches 1-4 (see the plan): Playwright 1.65.2,
Vue 3.5.47, vue-router 5.6.1, element-plus 2.14.9, pnpm 12.26.0, ajv 8,
xstate 5, react-dnd 16, react-error-boundary 6, React 19 (the engine
package builds the page's `React` / `ReactDOM` globals), react-router 8,
history 5, monaco-editor 0.58, intl-messageformat 12. Peer dependencies
name the versions in use (react / react-dom ^19.3.1, antd ^6.7.2,
@ant-design/icons ^6.3.4, vue ^3.5.47, vue-router ^5.6.1, tailwindcss
^4.3.5). CI ran the engine tests without `.only` (two leftovers from the
official tests): `insertNode` with a text or an expression inserts a
Leaf node, as its type allows. Verified: lint, lint:type, 1291 unit tests
(CI=1), publint, 64 E2E.

## 2026-12-04 14:30 [pitfall]

CI forbids `.only` in tests (`CI` set), local runs do not: a leftover
`.only` passes locally and fails CI. Run `CI=1 pnpm test` before pushing.
The toolchain (oxc in Vite / rolldown / tsdown / vitest) compiles legacy
decorators only: TC39 decorators reach the output untransformed.

## 2026-12-04 15:20 [progress]

20261204-1300-deps-latest, batch 5 (done): MobX 7 and mobx-react 10
without decorators: models call `makeObservable(this, { ... })` with
`observable` / `observableRef` / `observableShallow` / `computed` /
`action`, React class components are `observer(Class)`;
`experimentalDecorators` removed. Biome 2.6.10, Prettier 3.10.2. Every
dependency is on its latest release except the Vue 2.7 line. Verified:
lint, lint:type, 1291 unit tests (CI=1), publint, 64 E2E.

## 2026-12-04 15:20 [decision]

MobX annotations are declared without decorators (`makeObservable(this,
annotations)`, `observer(Class)`): MobX 7 supports TC39 decorators only and
the oxc-based toolchain does not compile them. Engine plugins that used
`@obx` / `@computed` / `@action` legacy decorators must do the same.

## 2026-12-04 15:50 [progress]

One sample project for the three runtimes (`apps/designer/src/sample.ts`):
`/` with the page state and two buttons, `/about` with a title and a
paragraph, the texts from one `i18n.json`; component names follow each
runtime's materials (Vue 2.7 texts are native `span` / `h3` / `p`, whose
metas the Vue 2 assets now declare). Project messages are written as
`this.i18n('key')`: the Vue renderer renders no i18n value given as
`children`.

## 2026-12-04 16:30 [progress]

The sample is a welcome page (title, intro, a counter card) and `/about`,
the same in every runtime; its code is the runtime's own (React function
component with `useState`, Vue `defineComponent` + `setup`), turned into
the schema by the code editor's transform (`getFramework`, now exported by
`@cdlab996/lowcode-plugin-code-editor`) and kept as the page's source. The
React preview no longer falls back to the sample (it renders the saved
project, like the Vue one). Fixed: the Vue canvas starts on the `phone`
device the top bar selects (it was `mobile`, unknown to the switch); the
device switch has no 80px side margins (the top bar overflowed in Vue);
the designer build filters rolldown's "use client" directive notice.

## 2026-12-04 16:45 [progress]

The canvas width input is filled (`variant="filled"`) like the device switch beside it.

## 2026-12-04 19:10 [decision]

Repository audit recorded in `docs/audit/20261204-1900-repo-audit.md`
(architecture, compatibility layers, three data source implementations,
copied protocol helpers, confirmed defects shared with open upstream issues,
tests, dependencies, upstream residue). Split into tasks:
20261204-1910-interaction-bugfixes, -protocol-core, -engine-legacy-removal,
-package-consolidation, -test-overhaul, -docs-rewrite; 20261204-0330-react-codegen
now depends on protocol-core (plan revised). Closed: sync-npm-releases (no
longer following upstream), plugins-strict and dependency-security-alerts
(folded into engine-legacy-removal / package-consolidation), dev-watch (folded
into package-consolidation). No external consumers: nothing is kept for
compatibility.

## 2026-12-04 19:10 [pitfall]

Monaco 0.58's `editor.main.js` appends `editor.main.css` and resolves without
waiting for it: an editor created right after `loader.init()` renders
unstyled (visible textarea, raw text) until the stylesheet arrives.

## 2026-12-04 20:15 [progress]

20261204-1910-interaction-bugfixes: Monaco is created after `editor.main.css`
has loaded; ArraySetter addresses items by their current position; shell
skeleton `on*` listeners return working disposers; removing a page purges
the document (History reaction, emitter, React schema style); pinning a panel
keeps its content mounted; the source panel follows outside document changes.

## 2026-12-04 21:30 [progress]

20261204-1910-engine-legacy-removal: Rax adapter, UNSAFE_ lifecycles,
propTypes (inference, checks, page global, prop-types / react-is), vision
layer, legacyIssues, config.dep, duplicate setter registry and the
workspace package are gone; no package cycles; ric-shim, store, events,
debug, power-di replaced by native code; globals renamed to
LowCodeEngine / LowCodeEngineExt / LowCodeReactRenderer (`lowcode-config`
preference key); fonts, images and Monaco (ESM) bundled in their packages;
strict mode for the remaining plugins; Biome import sorting in the engine.

## 2026-12-04 21:30 [pitfall]

Biome's organize-imports breaks `react-core/src/utils/common.ts`: the file
has a statement starting with `;(window as any)`, and reordering the
imports moves the ASI-guarding semicolon into a parse error. Its imports are
ordered by hand.

## 2026-12-04 23:30 [progress]

20261204-0330-react-codegen (plan 20261204-0800-react-codegen): the React
designer registers 出码 with `{ framework: 'react' }` (shared dialog, preview
and zip). E2E: `e2e/react/codegen.spec.ts`, and `e2e/react-codegen-app.sh`
(Playwright image) downloads the sample project, installs it with npm, builds
it with Vite and checks its served page renders and the counter increments.
Routes use `react-router` 8, not `react-router-dom` (no v8).
20261204-1910-protocol-core is complete; the React conformance suite is
pending.

## 2026-12-04 23:45 [progress]

20261204-0800-react-codegen R3: the React renderer reads children, slots,
loops and node validity through `@cdlab996/lowcode-protocol` (a `children`
prop replaces the node children instead of being appended, nodes without
`props` render, a `children` slot with params is a render function); the
root carries `lce-<file name>` in the generated code too
(`fileClassNameOf`); i18n values pass their params; generated React i18n is
empty for a missing message, like the renderer. `react-core/tests/conformance`
renders fixture pages with the renderer and with the generated page modules.

## 2026-12-04 23:55 [progress]

The React renderer keeps one data source manager per renderer instance
(`__initDataSource`): it is replaced only when the schema's `dataSource`
changes by value (`dataSourceKeyOf`, sorted-key JSON), so re-renders keep
`this.dataSourceMap.<id>` status, data and error and do not re-request.
A replaced or unmounted manager's results no longer reach `setState`.

## 2026-12-04 22:00 [decision]

Batch 2 of the audit follow-up: package-consolidation (now also the vant
font self-hosting, the two ArraySetter defects and lazy loading of the code
generator in its plugin), 20261204-2200-codegen-parity (missing i18n
messages, Fragment / Text / non-array loops in generated code), then
test-overhaul and docs-rewrite once the packages are consolidated.

## 2026-12-04 23:40 [progress]

20261204-1910-package-consolidation: @cdlab996/lowcode-react-renderer
(core + simulator), @cdlab996/lowcode-plugin-essentials (six small plugins),
@cdlab996/lowcode-setters (was engine-ext-vue, no js-beautify), no version
banners, ArraySetter zero-height loop and purge fixed, vant materials without
the alicdn font fallback, code generator loaded lazily by its plugin, one
page-globals plugin in the material builder, `pnpm dev` on turbo watch.

## 2026-12-05 00:00 [decision]

20261204-2200-codegen-parity: a falsy literal `loop` (0, false, '', null,
undefined) means no loop; any other non-array loop value renders nothing; a
Fragment with children renders them inline with its condition and loop in
every runtime and generator; a missing i18n message is '' everywhere.

## 2026-12-05 01:30 [decision]

Contract tests are the gate for engine lifecycles: every shell `on*`
returns a working disposer (a guard test fails for a new one without a
case), the outline tree releases its nodes and subscriptions, history import
keeps modal visibility, shell document events are scoped to their document.
