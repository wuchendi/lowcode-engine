# 20261203-1300-designer-ui-antd Designer UI on Ant Design 6 and Tailwind

- **status**: completed
- **createdAt**: 2026-12-03 13:00
- **approvedAt**: 2026-12-03 13:10
- **relatedTask**: 20261203-1100-designer-ui-antd, 20261203-1030-tailwind

## Context

Step 2 of plan 20261203-1100-react-antd-roadmap, on React 18 (done).

Fusion (`@alifd/next`) in the designer UI, files importing it:

| Area                                                                                                               | Files |
| ------------------------------------------------------------------------------------------------------------------ | ----- |
| engine-ext-vue (setters, binding panels)                                                                           | 36    |
| datasource-pane (forms through `@formily/next`, Formily's Fusion binding)                                          | 14    |
| Vue designer app                                                                                                   | 6     |
| engine: editor-skeleton 5, utils 2, outline pane 2, designer 2, editor-core, shell (`commonUI` API), types, engine | 15    |
| other plugins: inject 3, components-pane 2, vue-code-editor 2, undo-redo, simulator-select, schema, code-generator | 11    |
| React designer app                                                                                                 | 1     |

Styles also target Fusion's markup: 173 `.next-*` selectors in 28 style
files, `next-*` class names in 53 source files; the E2E checks use
`.next-dialog` selectors (4 specs). The shell's `commonUI` API hands Fusion
components to plugins (`IPublicApiCommonUI`). The React renderer's Fusion
`ConfigProvider` and the Fusion materials stay on the canvas until task
20261203-1100-antd-materials; they load Fusion inside the canvas iframe,
not on the designer page.

Ant Design 6.7.2's UMD build reads `React`, `ReactDOM` and `dayjs` globals;
`@ant-design/icons` 6 has a UMD build too. Tailwind 4.3 runs as a PostCSS
plugin, which `@tsdown/css` supports (`transformer: 'postcss'`).
`@formily/antd-v5` (Formily's antd binding) requires antd 5.

## Approach

### Foundation (phase 0)

- Dependencies: `antd` 6, `@ant-design/icons` 6, `dayjs`; `tailwindcss` 4,
  `@tailwindcss/postcss`.
- Page globals: the designers serve `antd.min.js`, the icons UMD build and
  `dayjs.min.js`; `antd` -> `window.antd`, `@ant-design/icons` ->
  `window.icons`, `dayjs` -> `window.dayjs` in the globals maps of the
  designers, the engine bundle, engine-ext-vue and the plugins. Fusion stays
  loaded until phase 5.
- Theme: the engine wraps its workbench in antd's `ConfigProvider` (tokens
  from the engine's CSS variables, e.g. `colorPrimary` from
  `--color-brand`) and `App` (context for `message` / `modal`);
  `ConfigProvider.config({ holderRender })` gives the static `message` /
  `Modal` methods the same theme. antd's styles stay unlayered: the UMD
  build does not export `StyleProvider`, so its CSS-in-JS cannot be put in
  a cascade layer; Tailwind is used for layout and spacing, not to restyle
  antd components.
- Tailwind: a private package `@cdlab996/lowcode-style` with the shared
  entry (layer order `theme, base, components, utilities`, no
  preflight, prefix `tw`, theme tokens mapped to the engine's CSS
  variables). A package using Tailwind imports it from its CSS entry and
  builds with tsdown's PostCSS transformer; its `index.css` carries the
  utilities it uses. Never inside the canvas iframe.

### Migration (phases 1-4), each phase a reviewable step

1. App shells (pilot): the two designers' buttons, dialogs, messages, the
   Vue designer's pages / blocks / materials panels and version switch.
2. Plugins: undo-redo, simulator-select, schema, components-pane (CSS
   modules -> Tailwind), inject, code-generator, vue-code-editor (UnoCSS
   removed). datasource-pane last: its forms drop Formily for antd's `Form`
   (`@formily/antd-v5` needs antd 5; Formily also leaves the dependencies).
3. engine-ext-vue: the setters and the event / variable binding panels.
4. Engine: skeleton (panels, widgets, settings pane, popups), title / tip,
   context menu, outline pane, designer widgets; the shell's `commonUI` API
   exposes antd components (breaking for plugins written for Fusion).

Per component: Fusion -> antd (`Icon type` -> `@ant-design/icons`, `Dialog`
-> `Modal`, `Select` `dataSource` -> `options`, `Balloon` -> `Tooltip` /
`Popover`, `NumberPicker` -> `InputNumber`, `Collapse` / `Tabs` / `Menu` ->
`items`, `Message` -> `App.useApp().message`), its `.next-*` style overrides
removed, its Less / Sass moved to Tailwind or plain CSS, the class names that
are customization hooks (`lc-*`) kept.

### Cleanup (phase 5)

- Fusion leaves the designer pages: no `next.js` / theme on the page, no
  `Next` global, `@alifd/next` and `@alifd/theme-lowcode-light` out of the
  engine and plugin dependencies (the canvas keeps Fusion for the Fusion
  materials until the materials task).
- Less and Sass leave the repository; `less-variables.less` becomes a CSS
  variables file.

## Steps

0. Foundation -> verify: build, lint:type, tests, 41 E2E (nothing visible
   changes yet).
1. App shells -> verify: E2E (selectors updated), screenshots of both
   designers compared before / after.
2. Plugins -> verify: tests, E2E, screenshots of each plugin's panel.
3. engine-ext-vue -> verify: its tests, E2E (setters, binding dialogs),
   screenshots of the setters.
4. Engine -> verify: tests, E2E, screenshots of the settings pane, outline,
   panels, context menu.
5. Cleanup -> verify: no `@alifd/next` import outside the canvas renderers,
   no `.less` / `.scss` file, full checks, designer load time measured.

Phases 0-1 come back for review before phase 2 starts.

## Progress

- Phase 0 done: dependencies, page globals (`react-dom/client`, `antd`,
  `@ant-design/icons`, `dayjs`), the engine's `ConfigProvider` mount,
  `@cdlab996/lowcode-style`, `@tailwindcss/vite` in both designers. Checks:
  lint, build, lint:type, 1310 unit tests, 41 E2E.
- Phase 1 done: both designers' toolbar actions, the Vue designer's version
  switch (`Segmented`), canvas locale (`Select`), pages / blocks / materials
  panels and logo (Tailwind, `logo.less` removed, `editor.less` ->
  `editor.css`); modals `centered` like Fusion's dialogs; E2E dialog
  selectors match `.next-dialog, .ant-modal`. Checks: lint, build,
  lint:type, tests, 41 E2E, screenshots before / after. Load time (median of
  3, ms): Vue 3 designer 1029 -> 1100, React designer 762 -> 751.
- Phase 2 done: undo-redo, simulator-select (antd icons replace the alicdn
  iconfont), zh-en, schema, components-pane (CSS modules -> Tailwind),
  inject, code-generator, base-monaco-editor, vue-code-editor (UnoCSS ->
  Tailwind, Fusion tabs -> antd), datasource-pane (Formily dropped: its form
  is an antd `Form` built from the data source type's JSON Schema, see the
  package README). The tsdown-built plugins keep the import of their CSS
  (`css.inject`): their styles had never reached the designers. Less, Sass
  and UnoCSS are out of the plugins; `@formily/*` and `unocss` out of the
  lockfile. Checks: lint, lint:type, 1315 unit tests (new: datasource form
  schema), publint, 43 E2E (new: create a data source in the pane, the
  components pane is styled), screenshots of each plugin's panel.
- Phase 3 done: engine-ext-vue's setters and binding dialogs on antd; its
  Less / Sass compiled to plain CSS, the `.next-*` overrides replaced by
  antd selectors or dropped (the global Fusion button / input / radio size
  overrides of `index.css` are gone); the style setter's sections are antd
  `Collapse`, its boxes borderless antd inputs; date setters keep ISO
  strings through dayjs. `IconSetter` (Fusion icon names) still draws the
  Fusion icon font until the antd materials task. The React designer gets
  the full-window workbench style the Vue designer had (its settings pane
  was not visible). Checks: lint, lint:type, 1315 unit tests (setter and
  event dialog tests on antd), 46 E2E (new: bind an event, bind a variable,
  set a style), screenshots of the settings pane, the style setter, the
  event menu and both binding dialogs.
- Phase 4 done: the engine has no Fusion import. String icons draw the
  engine's own icon font (`lc-icon lc-icon-<name>`, the glyphs of the
  lowcode theme's iconfont, in `utils/src/icon-font.css`), so
  `icon: 'zujianku'` keeps working without Fusion. Settings pane: antd
  `Breadcrumb` and `Tabs`; the setter popup (object / array setters) an antd
  `Popover` beside the settings pane; the canvas parent selector an antd
  `Popover`; the context menu an antd `Menu` opened by `createContextMenu`
  (items from `parseContextMenuAsItems`); outline filter, loading, dividers,
  panel buttons and messages antd. `commonUI` exposes antd components and an
  `Icon` of the engine icon font. The engine's `ConfigProvider` passes antd's
  `zh_CN` / `en_US` by the engine locale. Monaco loads once per page across
  the copies of base-monaco-editor (a shared promise on `window`); this also
  removed the `_amdLoaderGlobal` / `Canceled` page errors seen in the E2E.
  TypeScript 7 includes no `@types` by default: the Node types came in
  through Fusion's typings, now `types: ["node"]` in the engine preset and
  the Vue renderer configs. Checks: lint, lint:type, 1318 unit tests (new:
  `createIcon`, the shared Monaco load), 46 E2E (setters and codegen also 5
  times each, all passing), screenshots of the outline and its filter, the
  settings pane, the parent selector, the array setter popup and the
  context menu.
- Phase 5 done: the designer pages load no Fusion, no Fusion theme and no
  moment (`window.Next` / `window.moment` are undefined); the React designer
  still serves Fusion and moment for its canvas (assets.json) and preview
  page. Every Less / Sass file was compiled to the equivalent CSS
  (`less-variables.less` / `theme.less` resolved into `workbench.css`'s
  `:root` variables); `less` and `sass` left the dependencies, the
  `plugins` catalog left the workspace. The engine icon font got the
  Fusion base glyphs it lacked since phase 4 (`close`, `help`, `arrow-*`,
  ...: blank icons). engine-ext's Fusion theme variables (`--s-1`, ...) are
  inlined. Unused `font_2896595` (old simulator-select icons) removed from
  `public/vendor`. Load time (median of 3, ms): Vue 3 designer 1029 (before
  phase 1) -> 937, React designer 762 -> 678. Checks: lint, lint:type, 1321
  unit tests, publint, 46 E2E, screenshots.

## Risks

- Look and behaviour change everywhere in the designer: the E2E checks
  cover flows, not looks; each phase adds screenshots for a visual check.
- antd's CSS-in-JS injects styles at runtime: measure the designer load time
  before phase 1 and after phase 5.
- Fusion and antd on one page during the migration (two overlay systems,
  z-index order); kept short by the phase order.
- `commonUI` and the `Next` global change for third-party plugins
  (product-development stage: no compatibility shims).
- datasource-pane's forms are rewritten without Formily: the largest single
  piece, last in phase 2.
