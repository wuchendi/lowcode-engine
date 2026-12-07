# @cdlab996/lowcode-editor-core

Editor core of the LowCode Engine: the `Editor` context, the engine
configuration (`engineConfig`), the IoC container (`globalContext`), the
setter registry (`Setters`), hotkeys (`Hotkey`), commands (`Command`), the
event bus, intl (`globalLocale`) and shared widgets. Internal to the engine:
applications use [`@cdlab996/lowcode-engine`](../engine) and its public API.

```bash
pnpm add @cdlab996/lowcode-editor-core antd @ant-design/icons react react-dom
```

Peer dependencies: `@ant-design/icons` ^6.3.4, `antd` ^6.7.2, `react` ^19.3.1,
`react-dom` ^19.3.1.

## Entries

- `.`: editor, config, IoC, setters, hotkeys, commands, events, intl, widgets
- `./index.css`: styles of the shared widgets

Part of [lowcode-engine](https://github.com/wuchendi/lowcode-engine).

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
