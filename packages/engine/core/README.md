# @cdlab996/lowcode-engine-core

Services of the LowCode Engine. `createServices()` builds a container with
the configuration (`ConfigToken`), the event bus (`EventsToken`), the assets
(`AssetsToken`), hotkeys (`HotkeyToken`), commands (`CommandToken`) and
the setter registry (`SettersToken`); each engine has its own. Also the plugin
manager (`PluginManager`), intl (`globalLocale`) and shared widgets (`Title`,
`HelpTip`, `ContextMenu`). Internal to the engine: applications use
[`@cdlab996/lowcode-engine`](../engine) and its public API.

```bash
pnpm add @cdlab996/lowcode-engine-core antd @ant-design/icons react react-dom
```

Peer dependencies: `@ant-design/icons` ^6.3.4, `antd` ^6.7.4, `react` ^19.3.1,
`react-dom` ^19.3.1.

## Entries

- `.`: services, config, setters, hotkeys, commands, events, plugins, intl,
  widgets
- `./index.css`: styles of the shared widgets

Part of [lowcode-engine](https://github.com/wuchendi/lowcode-engine).

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
