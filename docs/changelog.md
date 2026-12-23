# Changelog

Decisions and pitfalls that still apply, plus a short summary of each
period's progress. Step-by-step progress logs were removed on 2026-12-04;
`git log` holds them.

## 2026-11-14 00:00 [progress]

Summary of the lowcode-engine-vue work (2026-11-13 to 2026-11-16, merged
into this repository on 2026-12-03): create-lowcode scaffold, incremental
assets in the Vue simulator, `pnpm dev` on a development build, type-check
coverage and the shared tsconfig package, Composition API source panel, Vue
code generation and its CLI, multi-page management, designer locale switch,
blocks, low-code components, regenerated material metas and screenshots,
rendering without the Leaf wrapper, shared schema semantics with a
conformance suite, designer storage / export / import, JSONP data sources,
runtime materials, `v-loading` on Vue 3, duplication cleanup.

## 2026-11-14 00:11 [decision]

Generated projects pin TypeScript 5.9: `vue-tsc` 3.3 does not run on
TypeScript 7. Vue 2.7 projects use `@vitejs/plugin-vue2` 2.3.4 outside its
declared Vite range (builds with Vite 8, needs esbuild); the template allows
esbuild's install script and the peer range in `pnpm-workspace.yaml`.

## 2026-11-14 03:01 [pitfall]

The designer's Vite dev server does not work with the page globals
(`optimizeDeps.exclude` drops subpaths; no CJS interop for the global
modules outside pre-bundling). Development uses a development build of the
designer served by `vite preview` instead.

## 2026-11-14 03:31 [pitfall]

The Vue core was type-checked against Vue 3 only: it resolves `vue` to its
own Vue 3 dev dependency, also through the Vue 2 distribution. The renderer
tsconfigs map `vue` per version.

## 2026-11-14 05:30 [pitfall]

Generated projects: pnpm 11 rejects ranges only a release from the last day
satisfies (`minimumReleaseAge`, e.g. `vue-router@^5.5.1` the day after its
release) and fails on unapproved dependency build scripts (core-js); the
generator writes range floors and `strictDepBuilds: false`. Vue 3's template
compiler rejects multi-line `function () {}` handlers; they become arrow
functions.

## 2026-11-14 06:00 [pitfall]

Generated projects are `"type": "module"`, so Vite follows Node's interop: a
default import of a CommonJS module (`element-ui/lib/loading`) is its
`module.exports`, with the ES exports on `.default`.

## 2026-11-14 06:30 [pitfall]

Code reading `componentsTree[0]` or importing the whole project assumes one
page: with several pages it edits the first page, and a schema import
deletes the others. Plugins edit the current document (`currentRoot`).

## 2026-11-14 07:10 [pitfall]

The engine's `createIntl` parses messages as ICU: an HTML tag in a message
(`<br>`) throws `UNCLOSED_TAG` when the module loads, and the designer does
not start.

## 2026-11-14 07:35 [pitfall]

`project.exportSchema()` writes `{ devMode: 'lowCode', componentName }`
entries into `componentsMap` for every component without a package,
including `Component`, `Page` and native tags: a consumer must not take them
for schemas or imports.

## 2026-11-14 10:02 [pitfall]

Vue 3 event props of a meta are camelCase (`onExpandChange`): a kebab-case
name (`onExpand-change`) never fires. The old hand-written metas also had
swapped names and titles and events of the wrong library version, which is
why the metas are generated from the versioned docs and tested against the
installed components.

## 2026-11-14 19:40 [pitfall]

A component vnode carrying slots (even `{}`) or new hook functions is
updated on every parent render; inject does not see a provide of the same
component (the renderer passes its context to `useLeaf`).

## 2026-11-15 00:30 [pitfall]

tsdown `copy` takes `to` as a directory.

## 2026-11-15 12:00 [decision]

`@cdlab996/lowcode-vue-core` is published; vue2 / vue3 and the code
generator depend on it (`workspace:*`) instead of inlining it; only the UMD
bundles inline it. Every public package shares one version: `pnpm release`
(bumpp, `bump.config.ts`, also updating the scaffold templates' material
builder range) tags `v<version>`, and `release.yml` publishes all packages
from that tag. `pnpm check:publint` runs in CI and before publishing.

## 2026-11-15 14:30 [pitfall]

`material.setAssets()` is asynchronous: not awaited, it replaced the assets
the project materials had merged meanwhile (their packages missed from the
saved project, so the preview could not render them).

## 2026-11-15 18:00 [pitfall]

A Vue 2 library script can register directives by itself (`window.Vue`); a
Vue 3 one cannot, and the apps of the canvas and the preview are created by
the adapter: materials export `directives`, registered through
`VueAdapter.registerDirective`. The Vue 3 adapter used to skip an unresolved
`v-<name>` prop with only Vue's console warning, so the setting silently did
nothing.

## 2026-11-15 19:00 [pitfall]

Vue 3 patches the directives of a vnode by index (compiled templates never
change them): a rendered node that gained `v-loading` in the designer threw
"Cannot read properties of undefined (reading 'value')" in
`invokeDirectiveHook` when a parent's directives were merged with it
(a Vant tab pane), and broke the canvas. The Vue 3 adapter adds the
directive keys to the vnode key, so such a node is replaced instead of
patched.

## 2026-11-16 12:00 [pitfall]

In the engine's hotkey map `command` is the Meta key: a `command+s` binding
leaves Ctrl+S on Windows / Linux to the browser's "save page" dialog. Use
`mod+s` (⌘ on macOS, Ctrl elsewhere).

## 2026-11-28 10:00 [pitfall]

vue-router 5.5.3 reads the `__VUE_OPTIONS_API__` build flag. The UMD bundles
inline its esm-bundler build and only defined `__VUE_PROD_DEVTOOLS__`, so
the Vue 3 canvas threw "**VUE_OPTIONS_API** is not defined" and rendered
nothing. Unit tests do not load the bundles: only the E2E checks showed it.
Dependabot splits a dependency of the root and of the scaffold templates
into one pull request per directory, and `versions.test.ts` fails each of
them alone.

## 2026-12-03 00:00 [progress]

Summary of 2026-12-03: the repository was created from the official engine
sources, moved to the lowcode-engine-vue toolchain, cleared of its inherited
type errors, merged with lowcode-engine-vue, given a React designer with the
official React renderers, data source engine and plugins, moved to React 18,
and its designer UI moved from Fusion to antd 6 and Tailwind.

## 2026-12-03 02:32 [decision]

Repository created without upstream history from the official LowCode Engine
`release/1.3.3-beta` merged with `develop` (the newest public source; npm
1.3.3 / 1.3.4 were published without public source). Forking was dropped since
upstream is no longer maintained. The designer shell stays
React. The official checkout is kept in `tmp/lowcode-engine` for reference.

## 2026-12-03 03:25 [decision]

Class fields use define semantics (`useDefineForClassFields: true`): the
official build kept fields without initializer (`this.x = void 0`), and the
models rely on a declared field existing when MobX annotates the instance;
TypeScript's `false` drops such fields.

## 2026-12-03 03:25 [pitfall]

- Sorting imports reordered `export *` in barrels and broke initialization
  ("Logger is not a constructor") while packages imported each other in
  cycles. The cycles are gone and Biome sorts imports everywhere; a new
  package cycle can bring the error back.
- Rolldown externals leave `require()` of bundled CommonJS dependencies
  (mobx-react, the JSX runtime) in a UMD bundle; the page-globals plugin
  resolves them to `module.exports = window.X` instead.
- Vitest does not invalidate its transform cache when a tsconfig changes:
  clear its cache after changing compiler options.
- Vitest constructs `vi.fn()` mocks with `new` only from function
  implementations, not arrow functions; jsdom scripts run in jsdom's own
  window (`globalThis.jsdom.window`), not the test's global.

## 2026-12-03 08:00 [decision]

Engine packages export their sources under the `source` condition and their
`dist` by default. Under the Vue packages' compiler options the engine
sources do not type-check, so the Vue packages and the plugins consume the
built engine like any npm consumer (`customConditions: []`), while the
engine packages (`customConditions: ["source"]`), their tests and the UMD
build read sources.

## 2026-12-03 08:00 [pitfall]

Biome's `useSortedPackageJson` moves the `types` condition first in
`exports`, ahead of a custom condition. The dev `exports` of the engine
packages therefore have no `types` entry: TypeScript finds `index.d.mts`
next to the `default` `index.mjs`.

## 2026-12-03 10:00 [pitfall]

Biome's safe fixes rewrite `@ts-ignore` to `@ts-expect-error` (which fails
when unused) and its unsafe fixes rewrite `delete obj.key` to
`obj.key = undefined`, which changed the React renderer's output (a snapshot
caught it). Brought-in code is fixed with safe fixes only; deletes that must
remove a key keep `delete` with a `biome-ignore`.

## 2026-12-03 11:00 [decision]

Roadmap: React 18 with our code ready for 19; the designer UI moves from
Fusion to antd 6 together with Tailwind; antd 6 materials replace the Fusion
materials of the React designer; then React 19. Fusion's `lib` calls
`findDOMNode` (removed in React 19) in 43 files and has no maintained line,
which is why it went.

## 2026-12-03 12:30 [decision]

Our code avoids what React 19 removes: `createRoot` inside `flushSync` where
the engine relies on a synchronous mount (the workbench, the React canvas),
a fiber lookup instead of `findDOMNode` (`findDOMNode` in
`@cdlab996/lowcode-utils`), tests on `createRoot`, `React.act` and Testing
Library's `fireEvent`.

## 2026-12-03 14:30 [decision]

antd 6's UMD build does not export `StyleProvider`, so antd's runtime
styles cannot go into a cascade layer. antd stays unlayered; Tailwind
(`@cdlab996/lowcode-style`, prefix `tw`, no preflight) covers layout and
spacing and does not override antd components. Static `message` / `Modal`
get the engine theme through `ConfigProvider.config({ holderRender })`.
antd modals sit 100px from the top by default: use `centered` (the E2E
check of the new page dialog expects a centered dialog).

## 2026-12-03 18:00 [decision]

BREAKING (datasource-pane): a data source type's `schema` is read as JSON
Schema by the pane's own antd form (`type`, `title`, `required`, `default`,
`enum`, `readOnly`, `x-display`, `x-component`, `x-component-props`,
`x-expression`); Formily features (`x-reactions`, `x-decorator`, other
components) are not supported, and params rows are not sortable.

## 2026-12-03 18:00 [pitfall]

The tsdown-built plugins emitted `dist/index.css` but their JS never
imported it, and no designer imported it either: their styles were missing.
tsdown's `css.inject: true` keeps the import in the output. A plugin using
Tailwind builds its CSS with `transformer: 'postcss'` and
`@tailwindcss/postcss`; tsdown's PostCSS mode needs `postcss-import`, which
tsdown does not declare (dev catalog).

## 2026-12-03 20:00 [pitfall]

The setters bundle (`LowCodeEngineExt`) loads in the page head: anything
creating DOM at module load fails (`document.body` is null). antd's
`createFromIconfontCN` adds a script to the body, so the custom icon
component creates it on first render. In jsdom, antd needs `ResizeObserver`
and `matchMedia` (`packages/plugins/setters/tests/dom-setup.ts`), and
without the engine's `ConfigProvider` antd spaces out two-character Chinese
button labels (`确 定`).

## 2026-12-03 22:00 [decision]

BREAKING (engine): `commonUI` exposes antd 6 components under their antd
names (`Modal`, `Tabs`, `Spin`, `Popover`, `Tooltip`, `Steps`, `message`,
...) and an `Icon` of the engine icon font; the Fusion ones are gone.
`parseContextMenuAsItems` returns antd `Menu` items and `createContextMenu`
takes those items. String icons render `<i class="lc-icon lc-icon-<name>">`.

## 2026-12-03 22:00 [pitfall]

TypeScript 7 includes no `@types/*` package unless `types` lists it. The
engine and the Vue renderer tests type-checked against Node's `events` /
`process` only because Fusion's typings referenced `node`; removing Fusion
broke them. The engine preset and the Vue renderer configs list
`types: ["node"]`.

## 2026-12-04 00:00 [progress]

Summary of 2026-12-04: Fusion removed from the designer pages, antd 6
materials for React, removal of deprecated APIs and compatibility paths,
React source panel (function component syntax), one project plugin and one
designer for Vue 2.7, Vue 3 and React, designer chrome on antd components,
every dependency on its latest release (React 19, MobX 7), the repository
audit and its follow-up (interaction fixes, protocol package and one data
source core, engine legacy removal, React code generation, package
consolidation).

## 2026-12-04 02:00 [decision]

BREAKING (React designer and renderers): the React designer uses
`@cdlab996/lowcode-materials-antd` (antd 6, antd's own component names:
`Button`, `Typography.Text`); every Fusion package is gone. The React
renderer's adapter wraps no ConfigProvider; the design-mode overlay wrapper
applies to `Modal` and `Drawer`. The canvas click guard ignores antd form
controls (`.ant-*`). Deprecated antd components (`List`, the children forms
of `items` / `options` / `treeData`) and render-prop / context components
get no meta.

## 2026-12-04 02:00 [pitfall]

The React canvas handed every container its children as an array, so antd
components using `React.Children.only` (`Dropdown`) failed; and dropping the
third `createElement` argument let a `children` of the props through to void
elements (`input`): pass the children as arguments, `undefined` when there
are none. The code generator preview remounted its Monaco editor per file
(`key`), and a disposed editor with a pending task threw `Canceled`: it
keeps one editor with one model per file (`path`).

## 2026-12-04 02:30 [decision]

Breaking for third-party plugins (accepted in the product-development
stage): the engine registers no setters (register
`LowCodeEngineExt.plugin`), `common.*Cabin` and all deprecated members are
gone, the plugins' `./pane`, `./editor` and `./locale` entries are removed.
`setters.createSetterContent` stays public: the mixed setter renders setters
through it.

## 2026-12-04 02:50 [decision]

The source panel's package and plugin names changed
(`@cdlab996/lowcode-plugin-vue-code-editor` / `vueCodeEditor` ->
`@cdlab996/lowcode-plugin-code-editor` / `codeEditor`) and `{ vue: 2 | 3 }`
became `{ framework }`; no alias is kept.

## 2026-12-04 03:40 [decision]

Project files are `lowcode-engine-project` with `runtime: 'react' | 'vue2' |
'vue3'` (was `lowcode-engine-vue-project` with `vue`); old Vue files are not
read.

## 2026-12-04 09:00 [decision]

The designer deploys to the Cloudflare Pages project `lowcode-engine`
(`https://lowcode-engine.pages.dev/`, created on the first deploy;
`CLOUDFLARE_PAGES_PROJECT` overrides it). The `lowcode-vue` and
`lowcode-react` projects are no longer deployed.

## 2026-12-04 09:10 [decision]

The designer opens the React runtime by default (`?runtime=` absent);
`?runtime=vue3` / `?runtime=vue2` open the Vue ones.

## 2026-12-04 09:50 [pitfall]

`.lc-title` (editor-core `title.css`) sets `line-height: initial
!important`: inside an antd row whose height comes from its line height
(the outline's `Tree` rows), a title container shrinks to the text and sits
at the top. The outline gives its row titles the tree's title height
(`--ant-tree-title-height`).

## 2026-12-04 10:20 [pitfall]

Setter CSS written against the engine's old field DOM
(`.lc-block-field > .lc-field-body`) silently stops matching when the
field renders through antd (`.ant-collapse-body > .lc-field-body`). After
changing a field's markup, grep the setters' CSS for the old selectors.

## 2026-12-04 10:50 [pitfall]

`pnpm dev` writes a development build into `apps/designer/dist` (no
`/runtime/` copies; its preview serves them). An E2E preview of the same
directory breaks while it runs: build the E2E copy elsewhere
(`vite build --outDir ../../.tmp/e2e-dist`, `vite preview --outDir ...`).

## 2026-12-04 11:15 [pitfall]

antd 6.7 renamed the Tabs internals: `.ant-tabs-content-holder` is
`.ant-tabs-body-holder > .ant-tabs-body > .ant-tabs-content`, and there is
no `.ant-tabs-tabpane`. CSS written for the old names silently stops
matching: the components pane lost its scroll container. Fixed (also the
search results list), with an E2E that scrolls both.

## 2026-12-04 14:30 [pitfall]

CI forbids `.only` in tests (`CI` set), local runs do not: a leftover
`.only` passes locally and fails CI. Run `CI=1 pnpm test` before pushing.
The toolchain (oxc in Vite / rolldown / tsdown / vitest) does not compile
TC39 decorators: they reach the output untransformed.

## 2026-12-04 15:20 [decision]

MobX annotations are declared without decorators (`makeObservable(this,
annotations)`, `observer(Class)`): MobX 7 supports TC39 decorators only and
the oxc-based toolchain does not compile them. Engine plugins that used
`@obx` / `@computed` / `@action` legacy decorators must do the same.

## 2026-12-04 15:50 [pitfall]

The Vue renderer renders no i18n value given as `children`: the sample
writes project messages as `this.i18n('key')` expressions.

## 2026-12-04 19:10 [decision]

Repository audit recorded in `docs/audit/20261204-1900-repo-audit.md`
(architecture, compatibility layers, three data source implementations,
copied protocol helpers, confirmed defects shared with open upstream issues,
tests, dependencies, upstream residue). Split into tasks:
20261204-1910-interaction-bugfixes, -protocol-core, -engine-legacy-removal,
-package-consolidation, -test-overhaul, -docs-rewrite; 20261204-0330-react-codegen
now depends on protocol-core. Closed: sync-npm-releases (no longer following
upstream), plugins-strict and dependency-security-alerts (folded into
engine-legacy-removal / package-consolidation), dev-watch (folded into
package-consolidation). No external consumers: nothing is kept for
compatibility.

## 2026-12-04 21:30 [pitfall]

Biome's organize-imports breaks `packages/renderer/react/src/core/utils/common.ts`:
the file has a statement starting with `;(window as any)`, and reordering
the imports moves the ASI-guarding semicolon into a parse error. Its imports
are ordered by hand.

## 2026-12-04 22:00 [decision]

Batch 2 of the audit follow-up: package-consolidation (now also the vant
font self-hosting, the two ArraySetter defects and lazy loading of the code
generator in its plugin), 20261204-2200-codegen-parity (missing i18n
messages, Fragment / Text / non-array loops in generated code), then
test-overhaul and docs-rewrite once the packages are consolidated.

## 2026-12-04 23:45 [decision]

The renderers and the code generator read node schemas through
`@cdlab996/lowcode-protocol` (children, slots, loops, node validity), and a
conformance suite per renderer compares the rendered and the generated
output: a `children` prop replaces the node children instead of being
appended, nodes without `props` render, a `children` slot with params is a
render function, the root carries `lce-<file name>` (`fileClassNameOf`), and
a missing i18n message is empty. Generated React routes use `react-router`
8 (there is no `react-router-dom` 8).

## 2026-12-04 23:55 [decision]

The React renderer keeps one data source manager per renderer instance: it
is replaced only when the schema's `dataSource` changes by value
(`dataSourceKeyOf`, sorted-key JSON), so re-renders keep
`this.dataSourceMap.<id>` status, data and error and do not re-request. A
replaced or unmounted manager's results do not reach `setState`.

## 2026-12-04 23:59 [decision]

Deleted the detail files of every finished or abandoned plan and task (all
plans; every task except the open 20261204-1910-docs-rewrite): they described
work that is done and code that has since changed. Their index lines stay,
marked `[d]`; their history is in `git log`, and this changelog keeps the
decisions and pitfalls that still apply.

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

## 2026-12-05 02:30 [decision]

Audit follow-up complete (both batches): every task of
`docs/audit/20261204-1900-repo-audit.md` is done. Open follow-up
candidates are listed at the end of that file.

## 2026-12-06 16:00 [decision]

Event bindings have one source: the node's event props. The events setter
derives the bound events from JSFunction event props (and root lifecycles
from `lifeCycles`); the separate `__events` prop is gone.

## 2026-12-06 18:00 [decision]

Material metas are bilingual and generated: English comes from the
libraries' English docs, missing English falls back to the English title or
the identifier, never to Chinese. Snippet page content stays in Chinese (it
is page data copied into the user's schema, not designer UI).

## 2026-12-07 01:04 [decision]

`HtmlContent` always renders in an iframe with an empty `sandbox`; its node
props pass an allow list shared by the renderers and the generators
(`htmlContentProps` in the protocol package). Markdown is left out: it needs
a parser dependency.

## 2026-12-07 03:49 [decision]

Materials: what a library offers and what its components hold is data with a
test (`scripts/materials/coverage.cjs`, `containers.cjs`), not a rule of
thumb. An icon component bundles its whole icon set on the canvas, since the
name is only known at run time; generated projects import the icons they use.

## 2026-12-07 08:53 [pitfall]

antd's Splitter keys its panels by index: rendering one conditionally before
another remounts the latter. With the canvas in it, that reloaded the frame
and lost unsaved edits. Keep the number of panels fixed and give a hidden one
size 0.

## 2026-12-07 10:47 [decision]

A meta's `defaultValue` is shown, never written: what a component does without
a prop is the library's business, so a default in a meta only describes it.

## 2026-12-07 03:24 [decision]

The license is AGPL-3.0-only. `LICENSE` lives at the root only: `pnpm pack`
copies it into a package that has no license file of its own.

## 2026-12-09 06:20 [decision]

On Vue, the condition of a loop node is evaluated for each item, with the loop
arguments in scope, as on React; generated templates nest the `v-if` in the
`v-for`. The refs of a loop hold the shown items in order, without holes.
React evaluates expressions and functions with the protocol evaluator, which
takes `thisRequired` (`thisRequiredInJSE`): without the `with` block, scope
members such as `location` do not shadow the globals.

## 2026-12-09 06:20 [pitfall]

E2E outside the Playwright image (a headless shell with downloaded libraries
and fonts): 11 checks of `material-locale`, `material-setters` and
`element-plus-icons` time out looking up settings fields by title, on
`6086235` as well. Compare with the base build before blaming a change.

## 2026-12-11 08:23 [decision]

A project's utils and constants live in its schema only: the designer keeps
every field of a saved or imported project (shell `project.set` / `get`), and
the canvases, the previews and the code generator read `utils` the same way
(`buildUtils` in the protocol package). The engine's `appHelper` still adds
its own. The `utils` of the assets and the React canvas's `legaoBuiltins` are
gone.

## 2026-12-11 08:23 [pitfall]

Two `vite preview` of one app directory fail on Vite's command lock: serve a
second build from another checkout (a worktree).

## 2026-12-13 01:50 [progress]

Dependencies on their latest releases (antd 6.7.3, react-router 8.5.4,
vue-router 5.7.1, Playwright 1.66.0, pnpm 12.29.0, the tooling). Kept on
purpose: the Vue 2 line, monaco-editor, and TypeScript 5.9 in the Vue
templates (vue-tsc needs the TypeScript JS API, which TypeScript 7 lacks).

## 2026-12-15 03:51 [decision]

An engine is created (`createEngine`), not imported, and a page can have
several. Page-wide on purpose: the locale, the clipboard, the cursor and the
native selection during a drag, and antd's static configuration. The keyboard
belongs to the engine last clicked or focused. antd's static calls
(`Modal.confirm`) render outside the workbench, where `useEngine()` does not
work: give them the engine as an argument. Load materials from a plugin or
after `start()`: the built-in plugins complete the component metas.

## 2026-12-15 07:36 [decision]

A canvas and the designer know each other only through
`@cdlab996/lowcode-shared/canvas`: no renderer depends on `designer` or
`utils`. A canvas reads designer state inside `host.effect`, as its frame has
its own copy of the reactive layer. The areas of the workbench are the table
`AREAS` in `packages/engine/workbench/src/areas.ts`; the plugin-facing names
(`skeleton`, `simulatorHost`) and the CSS classes are unchanged so far.

## 2026-12-15 07:36 [pitfall]

antd's dialog zooms in, and Playwright can take its first frame for a stable
position: the click then misses the button, which grows under the pointer.
E2E checks click in a dialog with `clickInDialog`.

## 2026-12-16 03:50 [decision]

4.0 has no 3.x interface left: `definePlugin` and `defineSetter`, typed
`events`, `ctx.workbench` and `ctx.canvas`, type names without `IPublic`.
What a plugin registers through its context goes with the plugin. Breaking
changes go into `docs/migration-4.0.md` with the commit that makes them. The
versions are already 4.0.0: to release, tag `v4.0.0`; `pnpm release` would
bump them again.

## 2026-12-20 12:30 [progress]

Cleanup after the audit of 4.0 (`docs/audit/20261220-1100-v4-audit.md`, task
`20261220-1130-v4-cleanup`): the event switch of imports belongs to each
document, schema guards exist only in `@cdlab996/lowcode-protocol`, files and
exports without users are gone with their tests, and so
are the accessor methods of the node, the `IX extends X {}` aliases, the
ESLint comments and the dependencies nothing imports.

## 2026-12-20 12:30 [pitfall]

A guard of `@cdlab996/lowcode-protocol` narrows only to the protocol's type:
an engine type that should be narrowed by it has to extend that type
(`I18nData` of `@cdlab996/lowcode-types` does). `scripts/materials/generate.cjs`
runs on `require`, so what other files share with it lives in its own module
(`native-attrs.cjs`).

## 2026-12-21 03:00 [progress]

Dependencies on their latest releases (TypeScript 7.1.2, vite 8.4.4, antd
6.7.4, element-plus 2.14.10, vue 3.5.48, vue-router 5.7.6,
intl-messageformat 13, short-uuid 7, Playwright 1.66.1, pnpm 12.30.1). Kept
on purpose: the Vue 2 line, monaco-editor, TypeScript 5.9 in the templates.

## 2026-12-21 03:00 [pitfall]

A dependency no source file imports can still be needed: the declaration of
`export default definePlugin(...)` names `Plugin` of
`@cdlab996/lowcode-types`. Without the package TypeScript 7.0 wrote `any`
into the declaration and said nothing; 7.1 reports TS2883. Before removing a
dependency, read what the package's `dist/*.d.mts` imports.

## 2026-12-21 04:00 [decision]

The migration guide is `docs/migration-4.md` (it was `migration-4.0.md`):
from 3.x to 4.0 as released, then one section per later 4.x release that
breaks something ("From 4.0 to 4.1"). A breaking change made after a release
goes into the section of the next one, not into the part of a version that is
already published. The link of 4.0.0 (`v4.0.0/docs/migration-4.0.md`) stays
valid by its tag.

## 2026-12-21 07:40 [progress]

`apps/docs` is the documentation site for users: 22 written pages in Chinese,
a reference generated from `packages/engine/types`, and samples that are
type-checked or run through the page code readers. The quick start was
followed from an empty directory with the published 4.1.0 packages, and a
material made by `create-lowcode` loads in the deployed designer. Not
deployed yet; the help button and the READMEs do not link to it yet.

## 2026-12-21 07:40 [pitfall]

`globals()` of the material builder does not work with the Vite dev server in
an application's own sources either: the browser gets CommonJS modules and
reports "does not provide an export". The quick start uses `vite build
--watch` with `vite preview`.

## 2026-12-21 07:40 [pitfall]

Chrome asks before a page on a public address may load from `127.0.0.1`. A
headless browser cannot answer, so assets of a local material fail there with
a CORS error; Playwright needs the `local-network-access` permission.

## 2026-12-21 07:40 [pitfall]

Biome's Markdown formatter breaks the nested YAML of a VitePress home page:
`apps/docs/index.md` is excluded in `biome.json`.

## 2026-12-21 08:40 [progress]

Documentation site: new navigation and home page, one page per panel of the
designer, and three tutorials (table with search, dialog form, list to
detail), 34 written pages in all. `apps/docs/screenshots` follows the
tutorials in a running designer, checks the results and takes the images, so
a step that no longer works fails there.

## 2026-12-21 08:40 [pitfall]

The text of an antd button or tag is a child node without a field: only the
schema panel changes it. The tutorials do it there.

## 2026-12-21 09:00 [progress]

Documentation site: the 26 setters (seven pages; the screenshot run enters a
value in most of them and compares what the page stores), tutorials of a
plugin and of a material (both built and loaded into the designer by the
run), and deeper pages about setters, the workbench and metas. 43 written
pages.

## 2026-12-21 09:00 [pitfall]

Found while following the pages, not fixed:

- `SetterType` does not take names in a list of setters, the engine does.
- `descendantWhitelist`, `descendantBlacklist`, `ancestorWhitelist` and
  `onDblClickHook` are in the types only.
- `document.nodesMap` is not reactive: an `observer` walks `root.children`.

## 2026-12-21 09:10 [progress]

Three bugs found by the documentation pages are fixed, with tests:

- `SelectSetter` lists the options of a group (antd reads `options`, it was
  given `children`).
- `ExpressionSetter` completes `this.state.count`, and the data sources as
  `this.state.<id>`; it offered `this.count`, which the scope does not have.
- A `right` panel with a `title` covers the settings like one without, and
  the `bottom` area is 240px high unless `--bottom-area-height` says
  otherwise (E2E: `workbench-layout.spec.ts`).

## 2026-12-21 10:00 [progress]

Documentation site: 15 API pages in Chinese (`apps/docs/api`). A page names a
member in a table below a `<!-- members: Type -->` marker; the parameters and
the type come from the sources at build time (`.vitepress/api-types.ts`), and
an unknown name fails the build. `tests/api.test.ts` fails when a member of an
API or model is missing. The generated English reference stays below them.

## 2026-12-21 10:00 [pitfall]

The comments of the types are wrong or silent in places; the pages say what
the code does. Not fixed:

- `canvas.dragon.boost()` throws for `DragObjectType.NodeData`, which its type
  allows: it maps `nodes`. `from()` works.
- `project.importSchema()` without a page throws, though its parameter is
  optional.
- `node.insertBefore(node, ref)` and `insertAfter()` insert into the children
  of the node, not next to it as their comments say.
- `children.delete()` returns `false` always; `history.isSavePoint()` is
  `true` when there are unsaved changes.
- `project.exportSchema()` is of the `Render` stage without an argument, which
  is not for saving.

## 2026-12-21 10:10 [progress]

Documentation site: design principles (`apps/docs/design`), the protocol
(`apps/docs/protocol`) and a FAQ. The field tables of the protocol use the
markers of the API pages, and `tests/api.test.ts` fails when a field of a
schema type is missing. The example project
(`snippets/protocol/project.json`) runs in the designer in
`screenshots/protocol.spec.ts`.

## 2026-12-21 10:10 [pitfall]

Found while checking the protocol pages, not fixed:

- The React code generator leaves `this` in a nested `function` as it is,
  without a warning: the generated code fails where the renderer works.
- In the types only, read by nothing: `css`, `dataSource`, `id` and `meta` of
  a project, `defaultProps` of a root, `ignore` and `locked` of a node,
  `visible` of a slot, `isCors` of a data source (the pane has a switch for
  it).
- The loop key of the settings (`props.key`) works in React only: the Vue
  renderer keys the items by their index.
- With the development build of Vue 3 a component that throws takes the whole
  page with it (Vue rethrows); the production build leaves out the component.

Biome's Markdown formatter also breaks the frontmatter of a page with a
single key: it becomes a rule and a heading.

## 2026-12-21 10:50 [progress]

Documentation site: descriptions, canonical addresses, link cards, a sitemap
and `robots.txt` for `lowcode-engine-docs.pages.dev` (`.vitepress/seo.ts`),
images that zoom, the date of the last commit on each page (`docs.yml` fetches
the whole history for it) and a footer.

## 2026-12-21 11:30 [progress]

The help button and the callback options of a JSONP data source are there for
every canvas; both were Vue only without a reason. The help button and the
READMEs link to the documentation site.

## 2026-12-22 01:00 [progress]

The rows of `ArraySetter` grow with their controls: a fixed height of 28px
cut 2px off the top and the bottom of the 32px antd inputs. Checked on the
settings of every material component of the three canvases: no other control
is cut.

## 2026-12-23 09:00 [progress]

The documentation site is closed (task `20261221-0714-docs-site`): it is
online with 240 pages, and the designer, the READMEs and the blog link to it.
The deployment steps of `docs.yml` have not run yet; the first `v*` tag or a
run by hand will show whether they work.
