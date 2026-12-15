# @cdlab996/lowcode-plugin-schema

LowCode Engine designer plugin: view and edit the schema of the current page.

## Install

```bash
pnpm add @cdlab996/lowcode-plugin-schema
```

Peer dependencies: `@ant-design/icons` (`^6.3.4`), `antd` (`^6.7.2`),
`react` (`^19.3.1`), `@cdlab996/lowcode-engine`, `@cdlab996/lowcode-types`.

## Usage

The default export is the plugin (plugin name `LowcodePluginSchema`); it adds
a panel at the bottom of the left area with a JSON editor (Monaco, through
`@cdlab996/lowcode-plugin-base-monaco-editor`).

```ts
import { createEngine } from '@cdlab996/lowcode-engine'
import SchemaPlugin from '@cdlab996/lowcode-plugin-schema'

const engine = createEngine({
  container,
  plugins: [SchemaPlugin],
})
// the whole project schema instead of the page's:
// SchemaPlugin.with({ isProjectSchema: true })
```

Part of [lowcode-engine](https://github.com/wuchendi/lowcode-engine).

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
