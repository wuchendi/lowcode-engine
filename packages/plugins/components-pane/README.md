# @cdlab996/lowcode-plugin-components-pane

LowCode Engine designer plugin: the components pane, listing the materials by group and category.

## Install

```bash
pnpm add @cdlab996/lowcode-plugin-components-pane
```

Peer dependencies: `@ant-design/icons` (`^6.3.4`), `antd` (`^6.7.2`),
`react` (`^19.3.1`), `@cdlab996/lowcode-engine`, `@cdlab996/lowcode-types`.

## Usage

The default export is the plugin (plugin name `ComponentPanelPlugin`); it
adds a `componentsPane` dock to the left area, enabled once the canvas
renderer is ready. Styles are injected on import (also exported as
`./index.css`).

```ts
import { createEngine } from '@cdlab996/lowcode-engine'
import ComponentsPane from '@cdlab996/lowcode-plugin-components-pane'

const engine = createEngine({
  container,
  plugins: [ComponentsPane],
})
```

Part of [lowcode-engine](https://github.com/wuchendi/lowcode-engine).

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
