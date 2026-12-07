# @cdlab996/lowcode-designer

Designer core of the LowCode Engine: the project and document models (nodes,
props, history, selection), the built-in simulator host that loads the canvas
iframe, drag and drop (`Dragon`), component metadata and the plugin manager
(`LowCodePluginManager`). Internal to the engine: applications use
[`@cdlab996/lowcode-engine`](../engine) and its public API.

```bash
pnpm add @cdlab996/lowcode-designer antd @ant-design/icons react
```

Peer dependencies: `@ant-design/icons` ^6.3.4, `antd` ^6.7.2, `react` ^19.3.1.

## Entries

- `.`: `Designer`, `DesignerView`, `Project`, `DocumentModel`, `BuiltinSimulatorHost`, `Dragon`, `LowCodePluginManager`, ...
- `./index.css`: styles of the designer views

Part of [lowcode-engine](https://github.com/wuchendi/lowcode-engine).

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
