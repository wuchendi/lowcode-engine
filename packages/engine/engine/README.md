# @cdlab996/lowcode-engine

The LowCode Engine: wires the designer, the engine core, the skeleton, the
shell API and the built-in plugins (outline pane, commands, canvas) into one
designer. This is the package applications and plugins use:

- `createEngine({ container, id?, config?, plugins? })` returns an engine: its
  APIs (`plugins`, `project`, `skeleton`, `setters`, `material`, `event`,
  `hotkey`, `config`, `common`, `commonUI`, `canvas`, `logger`, `command`),
  `start()` and `dispose()`. A page can have several; `id` tells their
  stored layouts apart.
- `useEngine()` and `EngineContext` give a React component the engine whose
  workbench it is in.
- `createIntl`, `intl`, `getLocale`, `setLocale`, `onChangeLocale`: the locale
  is the page's, not an engine's.
- `Title`, `PopupContext`, `createSettingFieldView`: parts for setters.
- `version`.

```bash
pnpm add @cdlab996/lowcode-engine antd react react-dom
```

Peer dependencies: `antd` ^6.7.3, `react` ^19.3.1, `react-dom` ^19.3.1.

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
import { createEngine } from '@cdlab996/lowcode-engine'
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

const engine = createEngine({
  container: document.getElementById('lce-container')!,
  config: {
    // required: the simulator bundle of a renderer package, here
    // dist/js/react-simulator.js of @cdlab996/lowcode-react
    simulatorUrl: ['/js/react-simulator.js'],
  },
  plugins: [HelloPlugin], // [plugin, options] for one with options
})
await engine.start()
// later
await engine.dispose()
```

`createEngine()` does not touch the page, `start()` renders the workbench into
`container`. `dispose()` can be called at any time, also during `start()`. It
releases everything, also what the plugins registered through their context;
`ctx.onDispose(fn)` is for the rest.

[`apps/designer/src/editor.ts`](../../../apps/designer/src/editor.ts) is a
complete designer page.

Part of [lowcode-engine](https://github.com/wuchendi/lowcode-engine).

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
