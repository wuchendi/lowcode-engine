# @cdlab996/lowcode-engine

The LowCode Engine: wires the designer, the editor core, the skeleton, the
shell API and the built-in plugins (outline pane, commands, canvas) into one
designer, and exposes its public API (`init`, `destroy`, `plugins`,
`project`, `skeleton`, `setters`, `material`, `event`, `hotkey`,
`config`, `common`, `commonUI`, `canvas`, `logger`, `command`,
`version`). This is the package applications and plugins use.

```bash
pnpm add @cdlab996/lowcode-engine antd react react-dom
```

Peer dependencies: `antd` ^6.7.2, `react` ^19.3.1, `react-dom` ^19.3.1.

## Entries

- `.`: the public API (ESM, `dist/index.mjs`)
- `./dist/*`: the browser files below

| File                       | Content                                                 |
| -------------------------- | ------------------------------------------------------- |
| `dist/js/engine-core.js`   | UMD bundle of the engine as `window.LowCodeEngine`      |
| `dist/css/engine-core.css` | styles of the engine                                    |
| `dist/js/react.js`         | `window.React` for designer pages (React 19 has no UMD) |
| `dist/js/react-dom.js`     | `window.ReactDOM`, reading `window.React`               |

The UMD bundle reads its dependencies from page globals: `React`,
`ReactDOM`, `antd`, `icons` (`@ant-design/icons`), `dayjs`, `moment`
and `_` (lodash).

## Usage

```ts
import { init, plugins } from '@cdlab996/lowcode-engine'
import type {
  IPublicModelPluginContext,
  IPublicTypePlugin,
} from '@cdlab996/lowcode-types'

const HelloPlugin: IPublicTypePlugin = (ctx: IPublicModelPluginContext) => ({
  init() {
    ctx.logger.info('designer ready')
  },
})
HelloPlugin.pluginName = 'HelloPlugin'

await plugins.register(HelloPlugin)
await init(document.getElementById('lce-container')!, {
  // the canvas renderer: e.g. the simulator bundle of a renderer package
  simulatorUrl: ['/js/react-simulator-renderer.js'],
})
```

[`apps/designer/src/editor.ts`](../../../apps/designer/src/editor.ts) is a
complete designer page.

Part of [lowcode-engine](https://github.com/wuchendi/lowcode-engine).

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
