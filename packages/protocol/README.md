# @cdlab996/lowcode-protocol

Framework-agnostic helpers of the LowCode Engine protocol, shared by the
renderers and the code generator. No runtime dependencies, no React, no Vue.

- schema value types and guards (`isJSExpression`, `isJSFunction`,
  `isJSSlot`, `isI18nData`, `isNodeSchema`, ...)
- how a node schema is read (`splitNodeSchema`, `modelOf`, `eventNameOf`,
  `loopArgsOf`, `fileClassNameOf`, `withGlobalDataHandler`, ...): the
  renderers and the generated code must agree on it
- expressions (`evaluateExpression`, `parseExpression`, `parseSchema`,
  `rewriteThis`)
- data source types of the schema (`InterpretDataSource`,
  `DataSourceRequestHandlers`, `RuntimeDataSourceStatus`, ...)
- i18n message lookup (`getI18nMessage`; formatting is up to the renderer)
- asset loading in the browser (`AssetLoader`, `loadScript`, `evaluateScript`)

Part of [lowcode-engine](https://github.com/wuchendi/lowcode-engine).

## License

[MIT](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
