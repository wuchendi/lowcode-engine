# @cdlab996/lowcode-setters

Setters and binding dialogs of the LowCode Engine designer, for the Vue
(2.7 / 3) and React runtimes of this repository.

## Install

```bash
pnpm add @cdlab996/lowcode-setters
```

No peer dependencies are declared: the package is a browser bundle (IIFE,
`dist/setters.js` and `dist/setters.css`, exported as `.` and
`./setters.css`) that reads `React`, `ReactDOM`, `_` (lodash), `antd`,
`icons` (`@ant-design/icons`), `dayjs` and `LowCodeEngine` from the page and
assigns `window.LowCodeEngineExt`. Monaco is not bundled: the code editors
load it through `setMonacoLoader` of
[`@cdlab996/lowcode-plugin-base-monaco-editor`](../base-monaco-editor).

## Usage

Serve the two files from your own origin and load them after the engine:

```html
<link rel="stylesheet" href="/runtime/setters/setters.css" />
<script src="/runtime/setters/setters.js"></script>
```

Register its plugin (`EngineExtPlugin`), which registers the setters and the
event / variable binding dialogs:

```js
await LowCodeEngine.plugins.register(LowCodeEngineExt.plugin)
```

`LowCodeEngineExt` is `{ name, version, setters, plugin }`; `setters` is the
map of setters by name. A bundled app can `import Setters from
'@cdlab996/lowcode-setters'` and map the module to the `LowCodeEngineExt`
global, as the designer app does (`scripts/vite/designer.ts`).

## Setters

`StringSetter`, `TextAreaSetter`, `NumberSetter`, `BoolSetter`,
`SelectSetter`, `RadioGroupSetter`, `DateSetter`, `DateYearSetter`,
`DateMonthSetter`, `DateRangeSetter`, `TimePicker`, `ColorSetter`,
`CIconSetter`, `ClassNameSetter`, `StyleSetter`, `I18nSetter`,
`TitleSetter`, `JsonSetter`, `ArraySetter`, `ObjectSetter`, `MixedSetter`,
`SlotSetter`, `FunctionSetter`, `EventsSetter`, `ExpressionSetter` and
`VariableSetter`. The setters are antd components.

- The binding dialogs and the expression setter list what a page exposes on
  `this`: `state`, `methods` and, for Vue pages, the bindings returned by
  `setup()` (`meta.setupBindings`, written by
  [`@cdlab996/lowcode-plugin-code-editor`](../code-editor)).
- They read the document being edited (the current page or low-code
  component), not the first root of the project.
- `CIconSetter` picks an icon of a component library, with its font bundled:
  `{ componentName: 'CIconSetter', props: { library: 'vant' } }` (`element`,
  the Element UI class names, by default). The element-ui, vant2 and vant4
  materials of this repository use it for their `icon` props.
- Date setters keep ISO strings in the schema.
- Texts follow the engine locale (`zh-CN` / `en-US`).

## Development

```bash
pnpm -C packages/plugins/setters build
```

The designer app (`pnpm dev`) serves the build from `/runtime/setters/`.

## License

[MIT](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
