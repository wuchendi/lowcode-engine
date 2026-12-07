# @cdlab996/lowcode-plugin-datasource-pane

LowCode Engine designer plugin: the data source pane (create, edit, import and export data sources).

## Install

```bash
pnpm add @cdlab996/lowcode-plugin-datasource-pane
```

Peer dependencies: `@ant-design/icons` (`^6.3.4`), `antd` (`^6.7.2`),
`react` / `react-dom` (`^19.3.1`), `@cdlab996/lowcode-engine`,
`@cdlab996/lowcode-protocol`, `@cdlab996/lowcode-types`,
`@cdlab996/lowcode-utils`.

## Usage

The default export is the plugin (plugin name `DataSourcePane`); styles are
injected on import (also exported as `./index.css`).

```ts
import { plugins } from '@cdlab996/lowcode-engine'
import DataSourcePanePlugin from '@cdlab996/lowcode-plugin-datasource-pane'

await plugins.register(DataSourcePanePlugin, {
  dataSourceTypes: [{ type: 'fetch' }, { type: 'jsonp' }],
})
```

The options (`dataSourceTypes`, `importPlugins`) can also come from the
engine preference of `DataSourcePane`, which takes precedence (the designer
app of this repository passes them that way, `apps/designer/src/editor.ts`).

## Data source types

The pane takes `dataSourceTypes` (`{ type, schema? }`). The form of a data
source is the base form (id, auto request, request options, handler
functions) with the type's `schema` merged in, read as JSON Schema. Per
property: `type`, `title`, `required`, `default`, `enum`, `readOnly`,
`x-display` (`hidden` / `none` removes a base field), `x-component` (`Input`,
`NumberPicker`, `Switch`, `Select`, `JSFunction`, `Code`,
`LowcodeExpression`, `ParamValue`), `x-component-props`, and `x-expression`
(the value can switch to a JS expression).

```ts
{
  type: 'jsonp',
  schema: {
    type: 'object',
    properties: {
      options: {
        type: 'object',
        properties: { jsonpCallback: { title: 'Callback parameter', type: 'string' } },
      },
    },
  },
}
```

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
