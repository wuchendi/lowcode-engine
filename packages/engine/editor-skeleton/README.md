# @cdlab996/lowcode-editor-skeleton

Skeleton of the LowCode Engine designer: the `Workbench` layout, its areas,
panels and widgets (`Skeleton`), the settings pane with its fields, and
`registerDefaults` (the built-in settings panel plugin). Internal to the
engine: applications add panels through the `skeleton` API of
[`@cdlab996/lowcode-engine`](../engine).

```bash
pnpm add @cdlab996/lowcode-editor-skeleton antd @ant-design/icons react react-dom
```

Peer dependencies: `@ant-design/icons` ^6.3.4, `antd` ^6.7.2, `react` ^19.3.1,
`react-dom` ^19.3.1.

## Entries

- `.`: `Skeleton`, `Workbench`, areas, widgets, settings components, `registerDefaults`
- `./index.css`: styles of the workbench and the settings pane

Part of [lowcode-engine](https://github.com/wuchendi/lowcode-engine).

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
