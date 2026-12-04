# @cdlab996/lowcode-plugin-essentials

Small LowCode Engine designer plugins, one named export each:

| Export                   | Plugin name                  | What it does                                                  |
| ------------------------ | ---------------------------- | ------------------------------------------------------------- |
| `SetRefPropPlugin`       | `SetRefPropPlugin`           | a ref id field in the advanced settings of every component    |
| `DirectiveLoadingPlugin` | `register-directive-loading` | a `v-loading` switch in the advanced settings (Vue materials) |
| `SetDocUrlPlugin`        | `register-doc-prop`          | a documentation link for components whose meta has a `docUrl` |
| `ManualPlugin`           | `PluginManual`               | a help button in the left bar; options `{ href, target? }`    |
| `SimulatorSelectPlugin`  | `SimulatorResizePane`        | switch the canvas between device sizes (top bar)              |
| `UndoRedoPlugin`         | `PluginUndoRedo`             | undo and redo buttons (top bar)                               |

```ts
import { plugins } from '@cdlab996/lowcode-engine'
import {
  ManualPlugin,
  UndoRedoPlugin,
} from '@cdlab996/lowcode-plugin-essentials'

await plugins.register(UndoRedoPlugin)
await plugins.register(ManualPlugin, { href: 'https://example.com/guide' })
```

Part of [lowcode-engine](https://github.com/wuchendi/lowcode-engine).

## License

[MIT](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
