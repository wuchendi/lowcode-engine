# @cdlab996/lowcode-utils

Utilities shared by the LowCode Engine packages and plugins: asset loading
(`AssetLoader`), building React components from a components map
(`buildComponents`), type guards (`is*`), schema helpers, a logger
(`getLogger`), DOM and CSS helpers, `createIcon` / `createContent`, the
context menu helpers and the antd config of the designer UI.

```bash
pnpm add @cdlab996/lowcode-utils antd @ant-design/icons react react-dom
```

Peer dependencies: `@ant-design/icons` ^6.3.4, `antd` ^6.7.2, `react` ^19.3.1,
`react-dom` ^19.3.1.

## Entries

- `.`: all utilities (`css` is a namespace of the CSS helpers)
- `./index.css`: styles of the icons, the drag cursors and the context menu

Part of [lowcode-engine](https://github.com/wuchendi/lowcode-engine).

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
