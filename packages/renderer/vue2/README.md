# @cdlab996/lowcode-vue2

LowCode Engine renderer and designer simulator for **Vue 2.7**: the Vue 2.7
adapter on top of [`@cdlab996/lowcode-vue-core`](../vue-core), re-exporting the
core API with the adapter installed. Same API as `@cdlab996/lowcode-vue3`;
only the peer Vue and vue-router versions differ.

```bash
pnpm add @cdlab996/lowcode-vue2 vue vue-router@3
```

## Entries

| Entry                   | Content                                                                |
| ----------------------- | ---------------------------------------------------------------------- |
| `.`                     | full API, including the designer simulator (needs vue-router)          |
| `./runtime`             | renderer only, no vue-router                                           |
| `./designer`            | `setupDesignerEnvironment` for the designer page (no Vue import)       |
| `dist/renderer.umd.js`  | browser bundle of `./runtime` as `window.LCVueRenderer`, no vue-router |
| `dist/simulator.umd.js` | designer canvas bundle, vue-router 3.6 included                        |
| `dist/simulator.css`    | canvas styles                                                          |

Both UMD bundles inline the core and read Vue from `window.Vue`.

## Render a schema

```ts
import {
  buildComponents,
  getAdapter,
  Renderer,
} from '@cdlab996/lowcode-vue2/runtime'

// libraryMap: package name -> UMD global (`packages[].library` of the assets)
// componentsMap: component name -> its entry in the schema's `componentsMap`
const components = buildComponents(libraryMap, componentsMap)

getAdapter().mount(
  Renderer,
  // schema: a Page / Block / Component root
  { schema, components, app: { locale: () => 'zh-CN' } },
  document.getElementById('app')!,
)
```

`buildComponents` reads the libraries from `window`, so load the material
scripts first (`AssetLoader` of `@cdlab996/lowcode-protocol` does it from
the asset `urls`).
[`apps/designer/src/preview/vue.ts`](../../../apps/designer/src/preview/vue.ts) is a
complete preview page.

Renderer props: `schema`, `components`, `app` (`locale()`, `messages`,
`utils`, `constants`, `requestHandlers`), `props` (of a block or component
root) and `design` (the canvas).

## Designer

- Designer page: `setupDesignerEnvironment(project, { vue: '<Vue 2.7 runtime URL>' })`
  from `@cdlab996/lowcode-vue2/designer`, then give the engine
  `dist/simulator.umd.js` and `dist/simulator.css` as `simulatorUrl`.
- Preview page: load Vue and `dist/renderer.umd.js`; the API is
  `window.LCVueRenderer`.

## Peer dependencies

`vue` ^2.7.16 and `vue-router` ^3.6.5 (the simulator's in-memory router; the
`./runtime` entry does not import it).

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
