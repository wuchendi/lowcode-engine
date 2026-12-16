# @cdlab996/lowcode-engine

The LowCode Engine: wires the designer, the engine core, the workbench, the
shell API and the built-in plugins (outline pane, commands, canvas) into one
designer. This is the package applications and plugins use:

- `createEngine({ container, id?, config?, plugins? })` returns an engine: its
  APIs (`plugins`, `project`, `workbench`, `setters`, `material`, `events`,
  `hotkey`, `config`, `canvas`, `logger`, `command`),
  `start()` and `dispose()`. A page can have several; `id` tells their
  stored layouts apart.
- `definePlugin({ name, dependencies?, setup })` makes a plugin.
- `useEngine()` and `EngineContext` give a React component the engine whose
  workbench it is in.
- `createIntl`, `intl`, `getLocale`, `setLocale`, `onChangeLocale`: the locale
  is the page's, not an engine's.
- `defineSetter` makes a setter; `Title`, `PopupContext`,
  `createSettingFieldView` are parts for setters.
- `version`.

```bash
pnpm add @cdlab996/lowcode-engine antd react react-dom
```

Peer dependencies: `antd` ^6.7.3, `react` ^19.3.1, `react-dom` ^19.3.1.

## Entries

- `.`: the public API (ESM, `dist/index.mjs`)
- `./dist/*`: the browser files below

| File                       | Content                                                 |
| -------------------------- | ------------------------------------------------------- |
| `dist/js/engine-core.js`   | UMD bundle of the engine as `window.LowCodeEngine`      |
| `dist/css/engine-core.css` | styles of the engine                                    |
| `dist/js/react.js`         | `window.React` for designer pages (React 19 has no UMD) |
| `dist/js/react-dom.js`     | `window.ReactDOM`, reading `window.React`               |

The UMD bundle reads its dependencies from page globals: `React`,
`ReactDOM`, `antd`, `icons` (`@ant-design/icons`), `dayjs`, `moment`
and `_` (lodash).

## Usage

```ts
import { createEngine, definePlugin } from '@cdlab996/lowcode-engine'

const Hello = definePlugin({
  name: 'hello',
  setup(ctx, options: { greeting: string }) {
    ctx.logger.info(options.greeting)
  },
})

const engine = createEngine({
  container: document.getElementById('lce-container')!,
  config: {
    // required: the simulator bundle of a renderer package, here
    // dist/js/react-simulator.js of @cdlab996/lowcode-react
    simulatorUrl: ['/js/react-simulator.js'],
  },
  plugins: [Hello.with({ greeting: 'designer ready' })],
})
await engine.start()
// later
await engine.dispose()
```

The canvas appears once materials are set, by a plugin or after `start()`:
`engine.material.setAssets(assets)`. A React canvas takes `React` and
`ReactDOM` from the globals of the page: load `dist/js/react.js` and
`dist/js/react-dom.js` there, also when the engine is imported.

`createEngine()` does not touch the page, `start()` renders the workbench into
`container`. `dispose()` can be called at any time, also during `start()`. It
releases everything, also what the plugins registered through their context;
`ctx.onDispose(fn)` is for the rest.

## Plugins

`setup(ctx, options)` runs once, at `start()` in the order of the list and the
`dependencies` (names of plugins), or at once for `plugins.register(plugin)` on
a running engine. It may be async; the next plugin waits for it. One that
throws is reported and taken out, with the plugins that depend on it.

- Options are typed by `setup`. A plugin whose options are required goes into
  the list as `Plugin.with(options)`.
- What `setup` returns is for other plugins: `ctx.plugins.get(Plugin)`.
- `ctx.command.registerCommand({ name })` registers `<plugin name>:<name>`.
- `ctx.events` has the events between plugins, typed by `EngineEvents`:

  ```ts
  declare module '@cdlab996/lowcode-types' {
    interface EngineEvents {
      'todo:done': { id: string }
    }
  }

  ctx.events.on('todo:done', ({ id }) => remove(id))
  ctx.events.emit('todo:done', { id: '1' })
  ```

## Workbench and canvas

`ctx.workbench.add(config)` adds a widget or a panel. Its `name` must be free
in the whole workbench; a name that is taken and an area that does not exist
for the type throw.

| `type`   | `area`                                     | What it is                                       |
| -------- | ------------------------------------------ | ------------------------------------------------ |
| `widget` | `top`, `subTop`, `toolbar`, `left`, `main` | its `content`, or a button of `icon` / `title`   |
| `panel`  | `left`                                     | opened by its button in the left bar             |
| `panel`  | `bottom`                                   | opened by `show()`                               |
| `panel`  | `right`                                    | over the settings, open unless `open` is `false` |

```tsx
const item = ctx.workbench.add({
  type: 'panel',
  name: 'todo',
  area: 'left',
  icon: <TodoIcon />,
  title: 'Todo',
  content: TodoPane,
  width: 300,
})
item.onChangeVisible((visible) => visible && refresh())
ctx.workbench.get('todo')?.show()
```

`ctx.canvas.setOptions()` changes the device, the locale and so on of the
canvas, `ctx.canvas.onReady()` calls back when it has loaded, and
`ctx.canvas.window` / `document` are those of its frame.

## Setters

A setter edits the value of a prop in the settings pane. Metas of components
call it by its name: `setter: 'RatingSetter'`, or with props of its own,
`setter: { componentName: 'RatingSetter', props: { max: 10 } }`.

```tsx
import { defineSetter } from '@cdlab996/lowcode-engine'
import type { SetterProps } from '@cdlab996/lowcode-types'

const Rating = ({
  value,
  onChange,
  max = 5,
}: SetterProps<number> & { max?: number }) => (
  <Rate count={max} value={value} onChange={(n) => onChange(n || undefined)} />
)

export const RatingSetter = defineSetter({
  name: 'RatingSetter',
  title: { type: 'i18n', 'zh-CN': '评分', 'en-US': 'Rating' },
  valueTypes: ['number'],
  component: Rating,
})

// in a plugin
ctx.setters.register(RatingSetter)
```

- `value` is the default while the prop has none. `onChange(undefined)` removes
  the prop.
- `mixed`: several nodes with different values are selected; `value` is then
  `undefined`, and what `onChange` gets goes to all of them.
- `compact`: there is little room, as in the row of a list.
- `getInitialValue()` gives the `initialValue` of the meta or the setter.
- Where a meta lists several setters, the first that `accepts` the value is
  shown, and `valueTypes` tells what a setter can show.

## Panes that follow the models

A component wrapped in `observer` renders again when a model that it read
changes:

```tsx
import { observer } from '@cdlab996/lowcode-engine'

const Selected = observer(({ project }: { project: Project }) => (
  <ul>
    {project.currentDocument?.selection.getNodes().map((node) => (
      <li key={node.id}>{node.componentName}</li>
    ))}
  </ul>
))
```

Other exports for the UI of plugins: `Title`, `HelpTip`, `ContextMenu` and
`openContextMenu`, and for its texts `createIntl`, `intl`, `getLocale`,
`setLocale`, `onChangeLocale`. Plain components come from `antd`.

[`apps/designer/src/editor.ts`](../../../apps/designer/src/editor.ts) is a
complete designer page.

Part of [lowcode-engine](https://github.com/wuchendi/lowcode-engine).

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
