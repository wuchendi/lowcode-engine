# @cdlab996/lowcode-workbench

Workbench of the LowCode Engine designer: its widgets and panels
(`Workbench`), the layout of their areas (`WorkbenchView`), the settings pane with its fields, and
`metadataDefaults` (the plugin that completes component metas). Internal to the
engine: applications add panels through the `workbench` API of
[`@cdlab996/lowcode-engine`](../engine).

```bash
pnpm add @cdlab996/lowcode-workbench antd @ant-design/icons react react-dom
```

Peer dependencies: `@ant-design/icons` ^6.3.4, `antd` ^6.7.3, `react` ^19.3.1,
`react-dom` ^19.3.1.

## Entries

- `.`: `Workbench`, `WorkbenchView`, settings components, `metadataDefaults`
- `./index.css`: styles of the workbench and the settings pane

Part of [lowcode-engine](https://github.com/wuchendi/lowcode-engine).

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
