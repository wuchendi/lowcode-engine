# @cdlab996/lowcode-plugin-zh-en

LowCode Engine designer plugin: switch the designer between Chinese and English.

## Install

```bash
pnpm add @cdlab996/lowcode-plugin-zh-en
```

Peer dependencies: `@ant-design/icons` (`^6.3.4`), `react` (`^19.3.1`),
`@cdlab996/lowcode-engine`, `@cdlab996/lowcode-types`,
`@cdlab996/lowcode-utils`.

## Usage

The default export is the plugin (plugin name `PluginZhEn`): a button at the
bottom of the left area that switches the engine locale between `zh-CN` and
`en-US` and reloads the page. Styles are injected on import (also exported
as `./index.css`).

```ts
import { createEngine } from '@cdlab996/lowcode-engine'
import ZhEnPlugin from '@cdlab996/lowcode-plugin-zh-en'

const engine = createEngine({
  container,
  plugins: [ZhEnPlugin],
})
```

Part of [lowcode-engine](https://github.com/wuchendi/lowcode-engine).

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
