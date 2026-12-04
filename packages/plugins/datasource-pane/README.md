# @cdlab996/lowcode-plugin-datasource-pane

LowCode Engine designer plugin: the data source pane (create, edit, import and export data sources).

Part of [lowcode-engine](https://github.com/wuchendi/lowcode-engine).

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

[MIT](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
