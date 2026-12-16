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
is `window.LowCodeEngineExt` there. Monaco is not bundled: the code editors
load it through `setMonacoLoader` of
[`@cdlab996/lowcode-plugin-base-monaco-editor`](../base-monaco-editor).

## Usage

Serve the two files from your own origin and load them after the engine:

```html
<link rel="stylesheet" href="/runtime/setters/setters.css" />
<script src="/runtime/setters/setters.js"></script>
```

Give its plugin to the engine; it registers the setters and the event /
variable binding dialogs:

```js
const engine = LowCodeEngine.createEngine({
  container,
  plugins: [LowCodeEngineExt.SettersPlugin],
})
await engine.start()
```

A plugin gets a setter by `ctx.setters.get('StringSetter')`, and replaces it by
registering its own of that name. A bundled app can `import { SettersPlugin }
from '@cdlab996/lowcode-setters'` and map the module to the `LowCodeEngineExt`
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
  `this`: `state` and `methods`.
- They read the document being edited (the current page or low-code
  component), not the first root of the project.
- `ArraySetter` edits lists and `ObjectSetter` records. A list of records,
  which can also be edited as JSON or bound to a variable without losing it:

  ```js
  {
    name: 'items',
    supportVariable: true,
    setter: [
      {
        componentName: 'ArraySetter',
        props: {
          itemSetter: {
            componentName: 'ObjectSetter',
            initialValue: { label: 'Item' }, // copied for every added item
            props: {
              config: {
                // isRequired: also edited in the row, without its popup
                items: [
                  { name: 'label', title: 'Label', setter: 'StringSetter', isRequired: true },
                ],
              },
            },
          },
          childrenKey: 'children', // optional: nested records, edited alike
        },
      },
      { componentName: 'JsonSetter' },
    ],
  }
  ```

  `ArraySetter` also works alone, and with the setter of plain items
  (`itemSetter: 'StringSetter'`). What they cannot represent (another type, an
  expression, a function or a slot, as the value or as an item) is edited as
  JSON and not changed otherwise; so are keys `config` does not list.
- `CIconSetter` picks an icon of a component library:
  `{ componentName: 'CIconSetter', props: { library: 'vant' } }`. `library`
  is `element` (Element UI class names, the default), `vant`, `antd` (the
  components of `@ant-design/icons`, `SearchOutlined`), `antd3` (the type
  names of ant-design-vue 1, `search`) or `element-plus` (the components of
  `@element-plus/icons-vue`, `Search`). The value is the name. With
  `component` (and `nameProp`, `type` by default) it is a JSSlot holding that
  component: `props: { library: 'antd', component: 'Icon' }`. With `wrapper` too, that
  component is inside a `wrapper`: `props: { library: 'element-plus',
  component: 'ElSvgIcon', nameProp: 'name', wrapper: 'ElIcon' }`. Any other value
  shows as custom content until the user replaces it; list a `SlotSetter`
  after it to edit other slot content and, with `wrapper`, a `StringSetter` to
  edit a text.
- The date setters and `TimePicker` keep strings in the schema
  (`DateRangeSetter` an array of two): ISO strings, `HH:mm:ss` for
  `TimePicker`, or the dayjs `format` of their props. They also take
  `placeholder`, `disabled` and, for `DateSetter` and `DateRangeSetter`,
  `showTime`: `{ componentName: 'DateSetter', props: { showTime: true } }`.
- `ColorSetter` keeps any CSS color as a string; `placeholder` and
  `defaultValue` are only hints.
- Cleared, a setter removes the value, or keeps the place of a list item. A
  value it cannot show stays as it is until it is edited.
- For several nodes with different values the setters are empty; what is
  entered goes to all of them, with `StyleSetter` only the changed styles.
- Texts follow the engine locale (`zh-CN` / `en-US`).

## Development

```bash
pnpm -C packages/plugins/setters build
```

The designer app (`pnpm dev`) serves the build from `/runtime/setters/`.

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
