# @cdlab996/lowcode-react-renderer

React 19 renderer of the LowCode Engine: renders a Page, Block or Component
schema with the given components. The `./simulator` entry is the designer
canvas for React materials: importing it installs `window.SimulatorRenderer`,
which the engine's simulator host looks for. Importing the main entry sets
`window.React` and `window.ReactDom`.

```bash
pnpm add @cdlab996/lowcode-react-renderer react react-dom
```

Peer dependencies: `react` ^19.3.1, `react-dom` ^19.3.1.

## Entries

| Entry                                   | Content                                                     |
| --------------------------------------- | ----------------------------------------------------------- |
| `.`                                     | the renderer component (default export)                     |
| `./simulator`                           | the designer canvas renderer (default export)               |
| `./index.css`                           | renderer styles                                             |
| `dist/js/react-renderer.js`             | UMD bundle of `.` as `window.LowCodeReactRenderer`          |
| `dist/css/react-renderer.css`           | its styles                                                  |
| `dist/js/react-simulator-renderer.js`   | UMD bundle of `./simulator` for the engine's `simulatorUrl` |
| `dist/css/react-simulator-renderer.css` | canvas styles                                               |

The UMD bundles read `React`, `ReactDOM` and `_` (lodash) from page
globals.

## Usage

```ts
import ReactRenderer from '@cdlab996/lowcode-react-renderer'
import { buildComponents } from '@cdlab996/lowcode-utils'
import { createElement } from 'react'
import { createRoot } from 'react-dom/client'

// libraryMap: package name -> UMD global (`packages[].library` of the assets)
// componentsMap: component name -> its entry in the schema's `componentsMap`
const components = buildComponents(libraryMap, componentsMap)

createRoot(document.getElementById('app')!).render(
  createElement(ReactRenderer, { schema, components }), // schema: a root schema
)
```

`buildComponents` reads the libraries from `window`, so load the material
scripts first (`AssetLoader` of `@cdlab996/lowcode-utils`).
[`apps/designer/src/preview/react.ts`](../../../apps/designer/src/preview/react.ts)
is a complete preview page.

Part of [lowcode-engine](https://github.com/wuchendi/lowcode-engine).

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
