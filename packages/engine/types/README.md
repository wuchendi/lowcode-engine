# @cdlab996/lowcode-types

TypeScript types of the LowCode Engine: the public API (`IPublicApi*`),
models (`IPublicModel*`, e.g. `IPublicModelPluginContext`), schema and
option types (`IPublicType*`, e.g. `IPublicTypePlugin`,
`IPublicTypeProjectSchema`, `IPublicTypeEngineOptions`), enums, and the
code generator's result types. The data source types come from
`@cdlab996/lowcode-protocol`.

```bash
pnpm add @cdlab996/lowcode-types antd react
```

Peer dependencies: `antd` ^6.7.2, `react` ^19.3.1.

## Entries

- `.`: all types (`GlobalEvent` is a namespace of event names)

## Usage

```ts
import type {
  IPublicModelPluginContext,
  IPublicTypePlugin,
} from '@cdlab996/lowcode-types'

const MyPlugin: IPublicTypePlugin = (ctx: IPublicModelPluginContext) => ({
  init() {
    ctx.logger.info('ready')
  },
})
MyPlugin.pluginName = 'MyPlugin'
```

Part of [lowcode-engine](https://github.com/wuchendi/lowcode-engine).

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
