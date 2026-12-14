# @cdlab996/lowcode-code-generator

Generates a Vite + Vue project (Vue 2.7 or Vue 3) or a Vite + React project
from a LowCode Engine project schema. Runs in the browser (the export button
of [`@cdlab996/lowcode-plugin-code-generator`](../../plugins/code-generator))
and in Node (the `lowcode-codegen` CLI).

## Install

```bash
pnpm add @cdlab996/lowcode-code-generator
```

No peer dependencies. Exports:

- `.`: `generateProject`, `toZip`, `materialPackages`, `reactInitialCode`
  and the types `AssetPackage`, `CodegenManifest`, `FrameworkOptions`,
  `GeneratedProject`, `GenerateOptions`, `MaterialPackage`, `VueVersion`.
- `./source`: `reactInitialCode` alone (no prettier, no zip), for editors.

## Usage

```ts
import { generateProject, toZip } from '@cdlab996/lowcode-code-generator'

const { files, warnings } = await generateProject(schema, {
  framework: 'vue',
  vue: 3, // or { framework: 'react' }
  packages, // asset packages with their `codegen` manifests
  name: 'my-app',
  format: true,
})
const zip = toZip(files) // Uint8Array
```

| Option      | Description                                                    |
| ----------- | -------------------------------------------------------------- |
| `framework` | `'vue'` or `'react'`.                                          |
| `vue`       | With `framework: 'vue'`: `2` (Vue 2.7) or `3`.                 |
| `packages`  | `{ package, codegen }` of each material package.               |
| `name`      | Package name of the generated project (default `lowcode-app`). |
| `format`    | Format the files with prettier 3 (loaded on demand).           |

`warnings` lists what is not exported as is (components missing from the
manifests, directives to register, data source URLs relative to the
designer, ...).

## CLI

```text
Usage: lowcode-codegen <schema.json> --framework <vue|react> [options]

Options:
  --vue <2|3>          Vue version (with --framework vue)
  --assets <file|url>  assets JSON of the materials (component imports)
  --base <url>         base URL of relative package URLs in the assets
  --name <name>        package name (default lowcode-app)
  --out <dir>          output directory (default ./<name>)
  --zip <file>         write a zip instead of a directory
  --no-format          do not format the files with prettier
```

`-h` / `--help` prints it. Examples:

```bash
lowcode-codegen schema.json --framework vue --vue 3 --assets assets.json --base https://example.com/materials/ --out my-app
lowcode-codegen page.json --framework vue --vue 2 --assets https://example.com/materials/assets.json --zip my-app.zip
lowcode-codegen schema.json --framework react --assets assets.json --base https://example.com/materials/ --out my-app
```

The schema is a project schema (`componentsTree`) or a single root schema.
`--assets` is the engine assets JSON of the materials; packages without a
`codegen` manifest get it from the `assets.json` next to their script, whose
relative URLs resolve against `--base` (default: the assets URL; a local
assets file with relative URLs needs `--base`). Warnings go to stderr; the
output directory must be empty.

Components missing from the schema's `componentsMap` are looked up by name
in the manifests.

`materialPackages(packages, fetch?, base?)` is the manifest lookup the CLI
and the designer plugin use.

## Output (Vue)

- `src/pages/<fileName>.vue` per `Page` root and `src/components/<fileName>.vue`
  per `Block` / `Component` root. The template mirrors the renderer
  (`condition`, `loop` / `loopArgs`, slots, events, i18n texts); the script is
  the source panel's Composition API code (`meta.originCode`), or the code
  written from the schema (`state`, `computed`, `watch`, `methods`,
  `lifeCycles`, `meta.props`), with the component imports added; the root
  `css` becomes a `<style>` block.
- `setup()` creates the page with `usePage` of `src/lowcode`: its data
  sources, `state` (the data source results and, bound before the `return`,
  the refs and reactive objects), `setState`, `props` and the context
  (`dataSourceMap`, `reloadDataSource`, `utils`, `constants`, `i18n`). The
  source's `usePage()` is that page; the page names the template reads
  (`state.x`, `i18n(...)`) are returned.
- `src/lowcode/`, when a page uses it: `data-source.js` is the data source
  core of `@cdlab996/lowcode-protocol` (the renderer's), `index.js` the page
  over it, `project.js` the project's utils, constants and messages.
- `v-loading`, which the designer canvas gets from the material libraries, is
  registered in `src/main.js` from Element UI (Vue 2.7) or Element Plus
  (Vue 3).
- `package.json`, `vite.config.js`, `index.html`, `src/main.js`, `src/App.vue`,
  `README.md`, `pnpm-workspace.yaml`, and `src/router.js` (vue-router 3 / 5,
  hash history) when there are several pages. The project installs with npm
  and pnpm: for Vue 2.7, `package.json` and `pnpm-workspace.yaml`
  allow `@vitejs/plugin-vue2` with Vite 8 (`overrides` for npm,
  `peerDependencyRules` for pnpm).

## Output (React)

- `src/pages/<fileName>.jsx` per `Page` root and
  `src/components/<fileName>.jsx` per `Block` / `Component` root: function
  components, from the source panel's code (`meta.originCode`) or written
  from `state` / `methods` / `lifeCycles`, with the component imports,
  `useState` / `usePage` of `src/lowcode` and the JSX of the node tree; the
  root `css` becomes a `<fileName>.css` file next to it.
- `src/lowcode/`: `data-source.js` (the data source core of
  `@cdlab996/lowcode-protocol`, as for Vue), `project.js` (utils, constants,
  messages) and `index.js` with the page hooks: `useState(initial)`, whose
  `setState` merges a partial state (or what an updater returns) like the
  renderer's, and `usePage({ dataSource }, { state, setState, props })`,
  which returns `dataSourceMap`, `reloadDataSource`, `utils`, `constants`
  and `i18n`, writes loaded data through `setState` and loads the `isInit`
  data sources on mount (data source functions run with that page as
  `this`).
- `package.json` (React 19, `react-router` when there are several pages, the
  libraries of the used components), `vite.config.js`
  (`@vitejs/plugin-react`), `index.html`, `README.md`, `pnpm-workspace.yaml`
  and `src/main.jsx` (the routes of the
  page file names, hash history). antd 6 needs no style import; styles of
  other libraries are imported in `src/main.jsx`.

Both outputs render node forms like the renderers: a `Fragment` with children
renders them inline (with its condition and loop), a falsy literal `loop` is
no loop, any other non-array loop value renders nothing, and a missing i18n
message is empty.

Lower-case component names are native tags. The built-in `HtmlContent`
becomes `<iframe sandbox="">` with its `html` as `srcdoc` (`srcDoc` in React);
of its other props only presentation attributes (`class`, `style`, `id`,
`title`, `width`, `height`, `data-*`, `aria-*`) and event handlers are kept.

Component imports come from the `codegen` manifest that
`@cdlab996/lowcode-material-builder` writes into `assets.json`:

```json
{
  "exports": { "VanButton": { "package": "vant", "exportName": "Button" } },
  "styles": ["vant/lib/index.css"],
  "dependencies": { "vant": "^4.8.10" }
}
```

An entry with `exportProp` and `exportNames` instead of `exportName` is a
component standing for many exports of a library: with
`"Icon": { "package": "some-icons", "exportProp": "type", "exportNames": ["Star"] }`
the node `Icon` with `type: 'Star'` becomes `<Star />`, imported from
`some-icons` (`LcStar` when the file has another `Star`). A node whose prop is
missing, a variable or not in `exportNames` is left out, with a warning.

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
