# @cdlab996/lowcode-protocol

Framework-agnostic helpers of the LowCode Engine protocol, shared by the
renderers and the code generator. No runtime dependencies, no React, no Vue.

## Install

```bash
pnpm add @cdlab996/lowcode-protocol
```

No peer dependencies.

## Exports

`.`:

- schema value types and guards (`isJSExpression`, `isJSFunction`,
  `isJSSlot`, `isI18nData`, `isNodeSchema`, ...)
- how a node schema is read (`splitNodeSchema`, `modelOf`, `eventNameOf`,
  `loopArgsOf`, `fileClassNameOf`, `withGlobalDataHandler`, ...): the
  renderers and the generated code must agree on it
- expressions (`evaluateExpression`, `parseExpression`, `parseSchema`,
  `rewriteThis`)
- the data source core (below) and its types (`InterpretDataSource`,
  `DataSourceRequestHandlers`, `RuntimeDataSourceStatus`, ...)
- i18n message lookup (`getI18nMessage`; formatting is up to the renderer)
- asset loading in the browser (`AssetLoader`, `loadScript`, `evaluateScript`)
  and the lookup of components in the loaded libraries (`findComponent`,
  `getSubComponent`, `componentSchemaOf`)

`./data-source`: the data source core alone (`createDataSourceManager`,
`request`, `jsonp`, `buildUrl`, `RequestError`, `Response` and the types),
built as a file without imports (`dist/data-source.mjs`). The React and Vue
renderers use it, and the code generator copies it into generated projects
as `src/lowcode/data-source.js`.

## Usage

```ts
import { createDataSourceManager } from '@cdlab996/lowcode-protocol'

const { dataSourceMap, reloadDataSource } = createDataSourceManager(
  schema.dataSource, // { list, dataHandler? }
  {
    parse: (value) => value, // evaluate JSExpression / JSFunction values
    setState: (data) => Object.assign(state, data), // { [id]: data }
  },
)
await reloadDataSource() // every `isInit` data source
```

Part of [lowcode-engine](https://github.com/wuchendi/lowcode-engine).

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
