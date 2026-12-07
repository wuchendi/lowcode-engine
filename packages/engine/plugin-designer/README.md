# @cdlab996/lowcode-plugin-designer

Canvas plugin of the LowCode Engine: `DesignerPlugin`, the React component
that loads the assets and engine options (device, locale, `simulatorUrl`,
`requestHandlersMap`, ...) and renders the designer canvas. The engine
mounts it in its main area, so applications do not install it themselves.

```bash
pnpm add @cdlab996/lowcode-plugin-designer react
```

Peer dependencies: `react` ^19.3.1.

## Entries

- `.`: `DesignerPlugin` (default export), `PluginProps`
- `./index.css`: canvas styles

Part of [lowcode-engine](https://github.com/wuchendi/lowcode-engine).

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
