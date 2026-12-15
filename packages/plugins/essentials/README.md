# @cdlab996/lowcode-plugin-essentials

Small LowCode Engine designer plugins, one named export each.

## Install

```bash
pnpm add @cdlab996/lowcode-plugin-essentials
```

Peer dependencies: `@ant-design/icons` (`^6.3.4`), `antd` (`^6.7.2`),
`react` (`^19.3.1`), `@cdlab996/lowcode-engine`, `@cdlab996/lowcode-types`.
Styles are injected on import (also exported as `./index.css`).

## Plugins

| Export                   | Plugin name                  | What it does                                                  |
| ------------------------ | ---------------------------- | ------------------------------------------------------------- |
| `SetRefPropPlugin`       | `SetRefPropPlugin`           | a ref id field in the advanced settings of every component    |
| `DirectiveLoadingPlugin` | `register-directive-loading` | a `v-loading` switch in the advanced settings (Vue materials) |
| `SetDocUrlPlugin`        | `register-doc-prop`          | a documentation link for components whose meta has a `docUrl` |
| `ManualPlugin`           | `PluginManual`               | a help button in the left bar; options `{ href, target? }`    |
| `SimulatorSelectPlugin`  | `SimulatorResizePane`        | switch the canvas between device sizes (top bar)              |
| `UndoRedoPlugin`         | `PluginUndoRedo`             | undo and redo buttons (top bar)                               |

## Usage

```ts
import { createEngine } from '@cdlab996/lowcode-engine'
import {
  ManualPlugin,
  UndoRedoPlugin,
} from '@cdlab996/lowcode-plugin-essentials'

const engine = createEngine({
  container,
  plugins: [
    UndoRedoPlugin,
    ManualPlugin.with({ href: 'https://example.com/guide' }),
  ],
})
```

Part of [lowcode-engine](https://github.com/wuchendi/lowcode-engine).

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
