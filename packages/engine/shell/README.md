# @cdlab996/lowcode-shell

Public API layer of the LowCode Engine: wrappers around the designer and
editor internals that make up the plugin API (`Project`, `Workbench`,
`Plugins`, `Setters`, `Material`, `Canvas`, `Hotkey`, `Command`,
`Common`, `CommonUI`, `Config`, `Logger`) and its models (`DocumentModel`,
`Node`, `Prop`, `Selection`, `History`, `Dragon`, `SettingField`, ...).
[`@cdlab996/lowcode-engine`](../engine) creates the instances; plugins
receive them through their context and do not import this package.

```bash
pnpm add @cdlab996/lowcode-shell antd react
```

Peer dependencies: `antd` ^6.7.3, `react` ^19.3.1.

## Entries

- `.`: the API and model classes, and the symbols that reach the inner objects

Part of [lowcode-engine](https://github.com/wuchendi/lowcode-engine).

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
