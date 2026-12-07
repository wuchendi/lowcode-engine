# @cdlab996/lowcode-plugin-outline-pane

Outline pane of the LowCode Engine: the node tree of the current document,
with selection, drag and drop, filtering, renaming, hiding and locking. The
engine registers `OutlinePlugin` at startup, so applications do not install it
themselves.

```bash
pnpm add @cdlab996/lowcode-plugin-outline-pane antd @ant-design/icons react
```

Peer dependencies: `@ant-design/icons` ^6.3.4, `antd` ^6.7.2, `react` ^19.3.1.

## Entries

- `.`: `OutlinePlugin`, `OutlinePaneContext`
- `./index.css`: pane styles

Part of [lowcode-engine](https://github.com/wuchendi/lowcode-engine).

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
