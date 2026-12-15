# @cdlab996/lowcode-types

TypeScript types of the LowCode Engine: the public API (`IPublicApi*`),
models (`IPublicModel*`, e.g. `IPublicModelPluginContext`), schema and
option types (`IPublicType*`, e.g. `IPublicTypeProjectSchema`,
`IPublicTypeEngineOptions`), plugins (`Plugin`, `EngineEvents`), enums, and the
code generator's result types. The data source types come from
`@cdlab996/lowcode-protocol`.

```bash
pnpm add @cdlab996/lowcode-types antd react
```

Peer dependencies: `antd` ^6.7.3, `react` ^19.3.1.

## Entries

- `.`: all types (`GlobalEvent` is a namespace of event names)

## Usage

```ts
import type { IPublicModelPluginContext } from '@cdlab996/lowcode-types'

// The events of a plugin, for `ctx.events`
declare module '@cdlab996/lowcode-types' {
  interface EngineEvents {
    'todo:done': { id: string }
  }
}

function finish({ events }: IPublicModelPluginContext, id: string) {
  events.emit('todo:done', { id })
}
```

Plugins are made by `definePlugin` of [`@cdlab996/lowcode-engine`](../engine).

Part of [lowcode-engine](https://github.com/wuchendi/lowcode-engine).

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
