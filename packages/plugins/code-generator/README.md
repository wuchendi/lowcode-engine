# @cdlab996/lowcode-plugin-code-generator

Code generation for the LowCode Engine designer: an export button in the top
bar (出码 / Export code) generates a Vite + Vue (2.7 or 3) or React project
from the current schema with
[`@cdlab996/lowcode-code-generator`](../../tools/code-generator), shows its
files and what could not be exported, and downloads it as a zip.

## Install

```bash
pnpm add @cdlab996/lowcode-plugin-code-generator
```

Peer dependencies: `antd` (`^6.7.2`), `react` (`^19.3.1`),
`@cdlab996/lowcode-engine`, `@cdlab996/lowcode-types`.

## Usage

```ts
import { createEngine } from '@cdlab996/lowcode-engine'
import CodeGenerator from '@cdlab996/lowcode-plugin-code-generator'

const engine = createEngine({
  container,
  plugins: [CodeGenerator.with({ framework: 'vue', vue: 3, name: 'my-app' })],
})
// or: CodeGenerator.with({ framework: 'react' })
```

| Option      | Description                                    |
| ----------- | ---------------------------------------------- |
| `framework` | `'vue'` or `'react'`.                          |
| `vue`       | With `framework: 'vue'`: `2` (Vue 2.7) or `3`. |
| `name`      | Package and zip name (default `lowcode-app`).  |

Exports: the plugin (default, plugin name `PluginCodeGenerator`) and its
`Options` type.

Component imports come from the materials' code generation manifests: the
`codegen` field of the asset packages, or the `assets.json` next to a
package script (written by `@cdlab996/lowcode-material-builder`).

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
