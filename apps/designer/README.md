# Designer

LowCode Engine designer for the renderers of this repository. One app
serves three runtimes, switched in the top bar (the project is saved, then
the designer reloads with the other runtime):

- `/?runtime=react` (default) — React canvas
  (`@cdlab996/lowcode-react-simulator-renderer`) with the antd 6 materials
- `/?runtime=vue3` — Vue 3 canvas with the element-plus, vant4 and
  antd-vue4 materials
- `/?runtime=vue2` — Vue 2.7 canvas with the element-ui, vant2 and
  antd-vue1 materials

The designer itself is a React app and is the same for all: the parameter
picks the renderer and simulator bundles (`/runtime/{vue2,vue3,react}/`),
the materials, the sample project, the storage keys and the source panel
syntax (`src/runtime.ts`, `src/project.ts`). Vue-only: the `v-loading`
setting and code generation. Add `client=pc` for the desktop Vue canvas
(mobile by default).

Using it is described in the
[usage guide](https://wcd.pages.dev/posts/lowcode-engine-vue-guide/) (Chinese),
which the help button of the left bar opens.

## Run

```bash
pnpm dev    # from the repository root (needs nsl)

# without nsl: a watch build, and `vite preview` of it on port 5577
pnpm -C apps/designer dev:build
pnpm -C apps/designer dev:bare
```

## Self-hosted runtime

The designer loads nothing from a CDN. The engine (the UMD bundle of
`@cdlab996/lowcode-engine`, built in this repository), React, antd, dayjs,
lodash are served from their packages under `/runtime/vendor/` and the Vue
setters under `/runtime/engine-ext/`; `index.html` loads them as scripts and
`vite.config.mts` maps their imports to those globals. The fonts, images and
icon scripts of these packages and the plugins live in the package that uses
them and are bundled with it. The
renderer bundles of `packages/renderer/vue{2,3}/dist`, the React renderer and
simulator and the material builds
are served under `/runtime/` and `/materials/` (copied into the output on
build), so rebuild a package and reload to see a change.

Monaco is bundled from its ESM build (`src/monaco.ts`, with its workers) and
loads when a code editor first opens: `src/editor.ts` registers it with
`setMonacoLoader` of `@cdlab996/lowcode-plugin-base-monaco-editor`, so the
editors of engine-ext and the plugins share it. Only the languages the
editors use ship: add one to `src/monaco.ts` when an editor starts using it.
Only the material files the designer loads (`index.js`, `index.css`,
`meta.js`, screenshots) are served and copied (`isPublished` in
`vite.config.mts`).

## Pages

The **页面** panel adds, switches and deletes pages; each page has a route
path (`/`, `/about`) used by the canvas, the preview and code generation. The
data source and schema panels edit the current page.

## Low-code components

The same panel creates **low-code components** (`新建组件`, a PascalCase
name): a component is a `Component` document edited like a page, with props
declared in the source panel (`props`, saved as `initProps`). Every component
document is registered as a `devMode: 'lowCode'` component of the components
pane (refreshed when it changes; not droppable into itself), so pages use it
like a material component; the preview and code generation
(`src/components/<Name>.vue`) include it.

Pages, low-code components, blocks, materials, the canvas locale and the top
bar actions come from `@cdlab996/lowcode-plugin-project` (configured in
`src/project.ts`), the same for every runtime.

## Blocks

**Save as block** in the toolbar of a selected node stores its node tree (in
`localStorage` per runtime); the **区块** panel inserts a copy by drag or
click (after the selected node, or at the end of the page) and deletes blocks.

## Designer language

The globe button at the bottom of the left bar switches the designer between
Chinese and English (`@cdlab996/lowcode-plugin-zh-en`; the engine stores the
choice, and defaults to the browser language). The designer and the plugins
of this repository take their texts from `locale/{zh-CN,en-US}.json` through
the engine's `createIntl`; texts are ICU messages, so no HTML in them. The
titles of the material components stay as the metas give them.

## Saving, export / import and preview

Saving stores the project (the schema of every page and component, and the
material packages) through a `ProjectStorage` (`load` / `save` / `clear`;
the `localStorage` one per runtime by default, `storage` in
`src/project.ts` to save to a backend). **导出** downloads the project as a
JSON file (`lowcode-project-<runtime>.json`); **导入** replaces the project
with such a file of the same runtime and reloads; **重置** forgets the saved project and starts again from the sample.
**Preview** opens `preview.html` with the same runtime, the current page
(`?page=/about`) and the canvas locale (`?locale=en-US`), which renders the
saved schema with the runtime's renderer and links the other pages and
locales.

## Project messages and the canvas locale

The project messages (`i18n` of the project schema, used as
`this.i18n('key')`) show in the locale the top bar selects for the canvas
(中文 / English, independent of the designer language).

The sample project is the same in every runtime (`src/sample.ts`): a
welcome page with a counter and `/about`, their texts from the project
messages. The welcome page's code is written in the runtime's framework (a
React function component with `useState`, a Vue `defineComponent` with
`setup`) and turned into the schema by the source panel's transform, so the
source panel shows it as written; component names follow the runtime's
materials (antd, antd-vue 4, antd-vue 1 with native text tags).

Right-clicking a canvas node opens the engine's node menu (select, copy,
paste, delete).

## Data sources

Data sources are `fetch` or `jsonp` (`jsonpCallback`: the callback query
parameter, `callback` by default; `jsonpCallbackFunction`: a fixed function
name, as `public/mock/info.jsonp.js` needs).

## Materials added at runtime

The **物料** panel adds a material by the URL of its `assets.json` (as the
material builder writes it; relative URLs inside resolve against it): its
components join the components pane at once. The URLs are part of the
project (`ProjectRecord.materials`, saved, exported and imported with it)
and load again before the pages when the designer opens; a removed
material leaves once the project is saved and the designer reloaded.
