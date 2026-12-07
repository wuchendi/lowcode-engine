# @cdlab996/lowcode-material-builder

Builds LowCode Engine component materials with Vite: Vue 2.7, Vue 3 and
React libraries (every material package of this repository builds with it).

## Install

```bash
pnpm add -D @cdlab996/lowcode-material-builder vite
```

Peer dependency: `vite` (`^8.0.0`). Exports:

- `.`: `lowcodeMaterial` (the Vite plugin that declares the options) and the
  types `LowcodeMaterialOptions`, `LowcodeAssetsConfig`,
  `LowcodeBuiltinAssets`, `LowcodeMaterialPlugin`, `LowcodeNpmInfo`.
- `./globals`: `globals(map, { prebundle? })`, a Vite plugin that reads
  modules from page globals, and `PAGE_GLOBALS` (`react`, `react-dom`,
  `react-dom/client`, `lodash`).
- bin `lowcode-material`.

## Usage

`vite.config.ts`:

```ts
import { lowcodeMaterial } from '@cdlab996/lowcode-material-builder'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    lowcodeMaterial({
      // entry: 'src/index.ts',
      // metaDir: 'src',
      // sourceMap: true,
      // assetsConfig: { baseUrl: 'https://example.com/{name}@{version}' },
    }),
  ],
})
```

Add other Vite plugins (for example a Vue SFC plugin) and CSS options to the
same config; the builder uses it for every output.

```text
Usage:
  lowcode-material build [--clean] [--mode <mode>]
  lowcode-material dev [--host <host>] [--port <port>] [--mode <mode>]
```

`--clean` empties the output directory first; `dev` serves on `127.0.0.1`
port `9000` by default; `-h` / `--help` prints the usage.

By default `assets.json` addresses the files relative to itself
(`./index.js`, `./meta.js`), so a material works wherever its output
directory is served. To load it from a CDN instead, set
`assetsConfig.baseUrl` to the URL of the published package; the output
directory's path is appended (`{name}`, `{version}` and `{origin}` are
replaced; one URL per mode with an object, a mode without an entry keeps the
relative default).

## Output

`build` writes to `build.outDir` (default `dist`):

| File                                | Content                                                                                         |
| ----------------------------------- | ----------------------------------------------------------------------------------------------- |
| `index.js` / `index.min.js` (+ css) | Component library, assigned to `window[library]`.                                               |
| `meta.js` / `meta.min.js`           | `{ components }` from every `meta.*` / `*.meta.*` file, assigned to `window[library + 'Meta']`. |
| `assets.json` / `assets.min.json`   | Assets description for the engine, URLs relative to it unless `assetsConfig.baseUrl` is set.    |

`library` defaults to a PascalCase form of the package name
(`@cdlab996/lowcode-materials-vant2` -> `Cdlab996LowcodeMaterialsVant2`).
A meta file may export one meta or an array of metas; metas without `npm` get
`exportName` / `subName` from `componentName` (`Select.Option`).

When the material entry re-exports components from packages
(`export { Button as VanButton } from 'vant'`), the package entry of
`assets.json` also gets a `codegen` manifest for code generation: the export
of each component, the bare style imports of the entry and the versions of
those packages.

A component of the material's own that stands for many exports of a library,
one of which a prop names (an icon component), is declared in a `codegen.json`
next to the entry; `exportNames` lists the exports the prop can name:

```json
{
  "Icon": {
    "package": "some-icons",
    "exportProp": "type",
    "exportNames": ["Moon", "Star"]
  }
}
```

The entry exports the component (`export { Icon } from './icon'`), which
renders in the canvas; generated code imports `Star` from `some-icons` for
`<Icon type="Star" />`. The library must be a dependency of the material.

A material can bring directives for `v-<name>` props: export them from the
entry as `directives`, and the renderer registers them when it loads the
library (on Vue 3 nothing else would: a library script cannot register a
directive globally there).

```ts
import { vLoading } from 'element-plus'

export const directives = { loading: vLoading } // v-loading
```

Snippet screenshots can ship with the material: files under `screenshots/`
are copied into the output, and a snippet `screenshot` starting with `./`
(`./screenshots/button.webp`) is resolved against the URL of `meta.js` when
the meta script runs.

`dev` watches the sources, writes `assets.json` with local URLs and serves the
output directory with CORS enabled.

`vue`, `@cdlab996/lowcode-vue2` / `@cdlab996/lowcode-vue3`, `react` and
`react-dom` are read from the page globals (`Vue`, `LCVueRenderer`, `React`,
`ReactDOM`); add more with `externals` (module id -> global name).

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
