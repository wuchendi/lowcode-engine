# @cdlab996/lowcode-react

React 19 runtime of the LowCode Engine, on
[`@cdlab996/lowcode-renderer-core`](../core): renders a Page, Block or
Component schema with the given components. Each node's element carries its
evaluated props, and each is a computed of `@vue/reactivity`: a state change
re-renders the nodes that read it. The `./simulator` entry is the designer
canvas for React materials: importing it installs `window.SimulatorRenderer`,
which the engine's simulator host looks for.

```bash
pnpm add @cdlab996/lowcode-react react react-dom
```

Peer dependencies: `react` ^19.3.1, `react-dom` ^19.3.1.

## Entries

| Entry                          | Content                                                     |
| ------------------------------ | ----------------------------------------------------------- |
| `.`                            | `Renderer`                                                  |
| `./simulator`                  | the designer canvas renderer (default export)               |
| `./index.css`                  | canvas styles                                               |
| `dist/js/react.js`             | UMD bundle of `.` as `window.LowCodeReact`                  |
| `dist/js/react-simulator.js`   | UMD bundle of `./simulator` for the engine's `simulatorUrl` |
| `dist/css/react-simulator.css` | canvas styles                                               |

The UMD bundles read `React`, `ReactDOM` and `_` (lodash) from page
globals.

## Usage

```ts
import { Renderer } from '@cdlab996/lowcode-react'
import { buildComponents } from '@cdlab996/lowcode-utils'
import { createElement } from 'react'
import { createRoot } from 'react-dom/client'

// libraryMap: package name -> UMD global (`packages[].library` of the assets)
// componentsMap: component name -> its entry in the schema's `componentsMap`
const components = buildComponents(libraryMap, componentsMap)

createRoot(document.getElementById('app')!).render(
  createElement(Renderer, {
    schema, // a root schema
    components,
    app: { locale: () => 'zh-CN', messages, utils, constants },
  }),
)
```

`buildComponents` reads the libraries from `window`, so load the material
scripts first (`AssetLoader` of `@cdlab996/lowcode-utils`).
[`apps/designer/src/preview/react.ts`](../../../apps/designer/src/preview/react.ts)
is a complete preview page.

Part of [lowcode-engine](https://github.com/wuchendi/lowcode-engine).

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
