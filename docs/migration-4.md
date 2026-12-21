# Migrating to 4

From 3.x to 4.0: everything up to [From 4.0 to 4.1](#from-40-to-41). 4.1
removes exports of the engine's inner packages; code that uses the engine
through `@cdlab996/lowcode-engine` and the plugin context needs no change for
it.

4.0 has no compatibility layer: the page that starts the designer, plugins,
setters, previews and simulator bundles have to be changed. Material metas and
the CSS classes of the designer stay as they are. Schemas stay too, except for
the code of Vue pages: see [Schemas and page code](#schemas-and-page-code).

## Packages

| 3.x                                 | 4.0                                                                       |
| ----------------------------------- | ------------------------------------------------------------------------- |
| `@cdlab996/lowcode-editor-core`     | `@cdlab996/lowcode-engine-core`                                           |
| `@cdlab996/lowcode-editor-skeleton` | `@cdlab996/lowcode-workbench`                                             |
| `@cdlab996/lowcode-react-renderer`  | `@cdlab996/lowcode-react`                                                 |
|                                     | `@cdlab996/lowcode-shared`: canvas protocol, React bindings of the models |
|                                     | `@cdlab996/lowcode-renderer-core`: the runtime of every renderer          |

`@cdlab996/lowcode-utils` is no longer needed in a preview:

| 3.x, from `@cdlab996/lowcode-utils`              | 4.0                                                              |
| ------------------------------------------------ | ---------------------------------------------------------------- |
| `AssetLoader` and the other asset functions      | `@cdlab996/lowcode-protocol`                                     |
| `buildComponents`                                | `@cdlab996/lowcode-react`                                        |
| `isReactComponent`, `isReactClass`, `acceptsRef` | `@cdlab996/lowcode-shared/react`                                 |
| `setNativeSelection`, `cursor`                   | `setNativeSelection`, `setDragCursor` of `lowcode-shared/canvas` |
| the context menu functions                       | `ContextMenu`, `openContextMenu` of `@cdlab996/lowcode-engine`   |
| `isPluginEventName`, `cloneEnumerableProperty`   | gone                                                             |

## Creating the engine

`createEngine` returns an engine in the place of the one engine of the module:

```ts
// 3.x
import { destroy, init, plugins, project } from '@cdlab996/lowcode-engine'

await plugins.register(Todo, { max: 10 })
await init(container, { simulatorUrl, enableCondition: true })
project.importSchema(schema)
await destroy()

// 4.0
import { createEngine } from '@cdlab996/lowcode-engine'

const engine = createEngine({
  container,
  config: { simulatorUrl, enableCondition: true },
  plugins: [Todo.with({ max: 10 })],
})
await engine.start()
engine.project.importSchema(schema)
await engine.dispose()
```

- `project`, `material`, `plugins`, `config` and the other instances are no
  longer exported. The page has them on `engine`, a plugin on its `ctx`, a
  component of the workbench on `useEngine()`.
- `container` is required.
- The third argument of `init`, the plugin preferences, is gone: options go
  with the plugin, `Todo.with(options)`.
- Load materials in a plugin or after `start()`, not between `createEngine()`
  and `start()`.
- A disposed engine does not start again: create another.
- A page can have several engines. Give each an `id`, which keeps their stored
  layouts apart; the keyboard goes to the one used last.
- With the browser bundle, `window.LowCodeEngine` is the module,
  `window.LowCodeEngine.createEngine(...)`, and holds no engine.

| Option of 3.x                  | 4.0                                                           |
| ------------------------------ | ------------------------------------------------------------- |
| `simulatorUrl`, with a default | required; the canvas reports an error without it              |
| `enableStrictPluginMode`       | gone: `engine.config.set(key, value)` for options of your own |
| `renderEnv`                    | gone: the simulator bundle decides                            |
| `thisRequiredInJSE`            | gone: expressions read the page through `this`                |
| `enableStrictNotFoundMode`     | gone                                                          |

## Plugins

### `definePlugin`

A plugin is made by `definePlugin` instead of being a function with
properties. One function, `setup`, takes the place of the creator, `init`,
`destroy` and `exports`.

```ts
// 3.x
const Todo = (ctx: IPublicModelPluginContext, options: TodoOptions) => ({
  init() {
    ctx.command.registerCommand({ name: 'add', handler: add })
  },
  destroy() {
    stop()
  },
  exports: () => ({ add }),
})
Todo.pluginName = 'Todo'
Todo.meta = {
  dependencies: ['Pages'],
  commandScope: 'Todo',
  preferenceDeclaration: { title: 'Todo', properties: [...] },
}

// 4.0
const Todo = definePlugin({
  name: 'Todo',
  dependencies: ['Pages'],
  setup(ctx, options: TodoOptions) {
    ctx.command.registerCommand({ name: 'add', handler: add })
    ctx.onDispose(stop)
    return { add }
  },
})
```

| 3.x                                                      | 4.0                                                                    |
| -------------------------------------------------------- | ---------------------------------------------------------------------- |
| `plugins: [[Todo, options]]`                             | `plugins: [Todo.with(options)]`, checked against the type of `options` |
| `plugins.register(Todo, options)`                        | `plugins.register(Todo.with(options))`                                 |
| `register(..., { autoInit: true })`                      | a running engine sets a plugin up at once                              |
| `register(..., { override: true })`                      | `plugins.delete(name)`, then `register`                                |
| `plugins.Todo.add()`                                     | `plugins.get(Todo)?.add()`                                             |
| `plugins.getAll()`, `setDisabled`, `init`                | gone                                                                   |
| `meta.preferenceDeclaration`                             | gone: options reach `setup` as given, also those it did not list       |
| `meta.commandScope`                                      | the name of the plugin                                                 |
| `meta.engines`                                           | the peer dependency of the package                                     |
| `ctx.pluginEvent`                                        | an emitter of your own                                                 |
| `enhancePluginContextHook`, `customPluginTransducer`,    | change the list of plugins given to the engine                         |
| `customPluginFilterOptions`                              |                                                                        |
| `enableStrictPluginMode: false`, for options of your own | `engine.config.set(key, value)`                                        |

- The code of the creator ran on registration; `setup` runs at
  `engine.start()`.
- A plugin whose setup throws is taken out with all it registered, and the
  plugins that depend on it are not set up. `register` on a running engine
  rejects.
- `injectPlugins(plugins)` replaces the plugin `Inject`:
  `createEngine({ plugins: await injectPlugins(plugins) })`.

### Events

`ctx.event` is `ctx.events`. An event has the same name in `emit` and `on`,
`owner:event`, and one argument. Its type is declared:

```ts
// 3.x
ctx.event.emit('todo.done', id, title) // with `eventPrefix`: 'Todo:todo.done'
ctx.event.on('common:todo.done', (id, title) => ...)

// 4.0
declare module '@cdlab996/lowcode-types' {
  interface EngineEvents {
    'todo:done': { id: string; title: string }
  }
}
ctx.events.emit('todo:done', { id, title })
ctx.events.on('todo:done', ({ id, title }) => ...)
```

`on` returns the function that stops listening; `off` and `prependListener`
are gone.

| 3.x                                                        | 4.0                                                                                                            |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `codeEditor.addFunction`, after opening the panel          | `codeEditor:addFunction`, opens it                                                                             |
| `codeEditor.focusByFunction`                               | `codeEditor:showFunction`, opens it                                                                            |
| `codeEditor.insertBlock`                                   | `codeEditor:insertBlock`                                                                                       |
| `eventBindDialog.openDialog` and `<setter>.bindEvent` back | `eventBindDialog:open` with `{ functionName, paramStr?, isEdit, template?, onBind }`; `onBind` gets the choice |
| `variableBindDialog.openDialog`                            | `variableBindDialog:open`                                                                                      |
| `outlinePane.<event>`                                      | `outlinePane:<event>`                                                                                          |

### Registrations are released with the plugin

What a plugin registers through its context goes when the plugin is removed or
the engine is disposed. New in 4.0 for setters, metadata transducers,
component actions, context menu items and props transducers, and for the
listeners of `project`, `material` and `config`. Every registration returns a
function that releases it earlier.

| 3.x                                                   | 4.0                                                                         |
| ----------------------------------------------------- | --------------------------------------------------------------------------- |
| removing a setter that replaced another left none     | the replaced setter is back                                                 |
| `removeBuiltinComponentAction(name)` was final        | the action is back once the returned function is called                     |
| `modifyBuiltinComponentAction(name, handle)` ran once | `handle` gets a copy of the action and may run often: change only that copy |
| `registerMetadataTransducer(transducer, level, id)`   | without `id`, which had no effect                                           |

`refreshMetadata()` runs the transducers over the metadata as it was given, no
longer over their own result: one that changes `configure.combined` needs a
`level` above 10, where that is made.

Every plugin has its own `project`, `material`, `setters` and so on: do not
compare them or use them as a key between plugins. What one plugin offers to
others is what its `setup` returns.

Listeners on a document, a node, the selection or the history belong to that
model, not to the plugin: call the function they return, or hand it to
`ctx.onDispose`.

### `ctx.skeleton` is `ctx.workbench`

An item has one flat config: `type` is `widget` or `panel`, and the fields of
`props` and `panelProps` are its own.

```tsx
// 3.x
ctx.skeleton.add({
  area: 'leftArea',
  type: 'PanelDock',
  name: 'todo',
  content: TodoPane,
  props: { align: 'top', icon: <TodoIcon />, description: 'Todo' },
  panelProps: { title: 'Todo', width: 300, hideTitleBar: true },
})
ctx.skeleton.showPanel('todo')

// 4.0
const todo = ctx.workbench.add({
  type: 'panel',
  area: 'left',
  name: 'todo',
  content: TodoPane,
  icon: <TodoIcon />,
  title: 'Todo',
  width: 300,
  hideTitleBar: true,
})
todo.show()
```

| 3.x                                                        | 4.0                                                              |
| ---------------------------------------------------------- | ---------------------------------------------------------------- |
| `topArea`, `subTopArea`, `toolbar`, `leftArea`             | `top`, `subTop`, `toolbar`, `left`                               |
| `mainArea`, `bottomArea`, `rightArea`                      | `main`, `bottom`, `right`                                        |
| `leftFloatArea`, `leftFixedArea`                           | `left`, for the second with `pinned: true`                       |
| `PanelDock`                                                | `{ type: 'panel', area: 'left' }`                                |
| `Panel`                                                    | `{ type: 'panel' }` at the `left`, `bottom` or `right`           |
| `Dock` with `props.onClick`                                | `{ type: 'widget', icon, title, onClick }` without `content`     |
| `Divider`                                                  | a widget with a divider as `content`                             |
| `props.description`                                        | `title`                                                          |
| `props.hiddenWhenInit`                                     | `open: false`; without `open` only a panel at the right is open  |
| `disable()`, then `enable()` in `onSimulatorRendererReady` | `needsCanvas: true`                                              |
| `showPanel(name)`, `showWidget(name)`, `hide…`, …          | `workbench.get(name)?.show()`, `hide()`, `enable()`, `disable()` |
| `remove(config)`                                           | `remove()` of the item                                           |
| `getPanel(name)`                                           | `workbench.get(name)`                                            |
| `onShowPanel`, `onHidePanel`, `onShowWidget`, …            | `onChangeVisible(listener)` of the item                          |
| `showArea`, `hideArea`                                     | gone: an area is there while one of its items is visible         |
| `getAreaItems`, `registerConfigTransducer`                 | gone                                                             |
| `onInit`, `onDestroy`, `condition`, `shortcut`             | gone: use the item `add` returns                                 |
| a panel with a list of panels as `content`                 | tabs of your own in one panel                                    |
| `props.size`, `props.className` of a dock                  | gone                                                             |
| `defaultSettingPanelProps`, `defaultOutlinePaneProps`      | gone from the config of the engine                               |

- A name that is taken throws, as does an area that does not exist for the
  type. In 3.x the second item took the place of the first.
- The panels of the engine are `settingsPane`, `outlinePane` and
  `outlineBackupPane`.
- A panel element has no `id`; find it by `data-name`.
- The widths and pins the users set are stored anew and start from the
  defaults.

### The canvas is `ctx.canvas`

| 3.x                                                           | 4.0                                             |
| ------------------------------------------------------------- | ----------------------------------------------- |
| `project.simulatorHost.contentWindow`, `contentDocument`      | `canvas.window`, `canvas.document`              |
| `project.simulatorHost.set('device', 'mobile')`               | `canvas.setOptions({ device: 'mobile' })`       |
| `project.simulatorHost.rerender()`, `renderer.rerender()`     | `canvas.rerender()`                             |
| `project.simulatorHost.scrollToNode(node)`                    | `canvas.scrollToNode(node)`                     |
| `project.onSimulatorRendererReady(listener)`                  | `canvas.onReady(listener)`                      |
| `project.onSimulatorHostReady(host => host.set(...))`         | `canvas.setOptions(...)`, also before the start |
| `setupDesignerEnvironment(project, ...)` of the Vue renderers | `setupDesignerEnvironment(engine.canvas, ...)`  |

## Setters

Metas stay as they are: `setter: 'StringSetter'`, `{ componentName, props,
initialValue, condition, valueType }` and lists of them. The setters themselves
are made by `defineSetter` and registered with their name:

```tsx
// 3.x
ctx.setters.registerSetter('RatingSetter', {
  component: Rating,
  title: 'Rating',
  valueType: ['number'],
  condition: (field) => typeof field.getValue() === 'number',
})

// 4.0
ctx.setters.register(
  defineSetter({
    name: 'RatingSetter',
    component: Rating,
    title: 'Rating',
    valueTypes: ['number'],
    accepts: (value) => typeof value === 'number',
  }),
)
```

| 3.x                                                   | 4.0                                                          |
| ----------------------------------------------------- | ------------------------------------------------------------ |
| `registerSetter(name, setter)`, `registerSetter(map)` | `register(setter)`, `register([...])`                        |
| `getSetter(name)`, `getSettersMap()`                  | `get(name)`, `getAll()`                                      |
| `createSetterContent(setter, props)`                  | `render(setter, props)`                                      |
| a component alone as the setter                       | `defineSetter({ name, component })`                          |
| `valueType`                                           | `valueTypes`, also what `StringSetter` and the like register |
| `condition(field, props)` of a registration           | `accepts(value, props)`                                      |
| `initial` on the component                            | `initialValue` of the setter                                 |
| `isPopup` and `show()` on the component               | `open(field)` of the setter                                  |
| `isDynamic`                                           | gone                                                         |

What the component gets is typed by `SetterProps`:

| 3.x                         | 4.0                            |
| --------------------------- | ------------------------------ |
| `removeProp()`              | `onChange(undefined)`          |
| `onInitial()`               | `onChange(getInitialValue())`  |
| `initialValue`              | `getInitialValue()`, a copy    |
| `multiValue`, `value: null` | `mixed`, `value: undefined`    |
| `forceInline`, a number     | `compact`: `'row'` or `'cell'` |
| `selected`                  | `field.node`                   |
| `fromMixedSetterSelect`     | gone                           |

- `mixed` is also set for lists, records, functions and texts in several
  languages that differ. Their setters showed the value of the first node,
  and an edit copied it to all.
- `@cdlab996/lowcode-setters` exports its plugin: `LowCodeEngineExt.plugin` is
  `LowCodeEngineExt.SettersPlugin`, and `import Setters` is
  `import { SettersPlugin }`. `LowCodeEngineExt.setters` is
  `ctx.setters.getAll()`.
- An injected setter (`@cdlab996/lowcode-plugin-inject`) is what `defineSetter`
  returns.
- `CIconSetter`, `ClassNameSetter` and `TitleSetter` remove a cleared value
  instead of writing `''`; over a default, icon and title still write `''`.

## Models and React

A pane reads the models and renders again when they change; it needs no state
of its own and no listeners:

```tsx
// 3.x
const Count = ({ project }) => {
  const [count, setCount] = useState(0)
  useEffect(
    () =>
      project.currentDocument?.selection.onSelectionChange((ids) =>
        setCount(ids.length),
      ),
    [],
  )
  return <span>{count}</span>
}

// 4.0
import { observer } from '@cdlab996/lowcode-engine'

const Count = observer(({ project }) => (
  <span>{project.currentDocument?.selection.selected.length}</span>
))
```

The `on...` listeners stay, for what is not shown. Take `observer` from the
engine: another copy of `@vue/reactivity` does not see its models.

### `ctx.common` and `ctx.commonUI` are gone

What they had are exports of `@cdlab996/lowcode-engine`, or come from where
they are made:

| 3.x                                                                                  | 4.0                                                                                    |
| ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| `common.utils.createIntl`, `intl`, `getLocale`, `setLocale`, `onChangeLocale`        | exports of the same names                                                              |
| `common.utils.executeTransaction(fn)`                                                | `project.transaction(fn)`                                                              |
| `common.utils.isNodeSchema`, `isFormEvent`, `getNodeSchemaById`                      | from `@cdlab996/lowcode-utils` (4.1: `isNodeSchema` from `@cdlab996/lowcode-protocol`) |
| `common.utils.getConvertedExtraKey`, `getOriginalExtraKey`                           | gone: `node.getExtraProp` takes the plain name                                         |
| `commonUI.Title`, `HelpTip`, `ContextMenu`, `PopupContext`, `createSettingFieldView` | exports of the same names                                                              |
| `commonUI.ContextMenu.create(menus, event)`                                          | `openContextMenu(menus, event)`                                                        |
| `commonUI.Icon`                                                                      | `createIcon(icon)` from `@cdlab996/lowcode-utils`                                      |
| `commonUI.Button` and the other antd components                                      | from `antd`                                                                            |

`ContextMenu` opens whatever `enableContextMenu` is: the option is about the
menu of the canvas.

### Members that are gone

Each did the same as another one, or only made sense inside the engine.

| 3.x                                                            | 4.0                                               |
| -------------------------------------------------------------- | ------------------------------------------------- |
| `project.getCurrentDocument()`                                 | `project.currentDocument`                         |
| `project.setI18n(messages)`                                    | `project.set('i18n', messages)`                   |
| `project.setConfig(config)`                                    | `project.set('config', config)`                   |
| `project.setConfig(key, value)`                                | `project.set('config', { ...old, [key]: value })` |
| `command.unregisterCommand(name)`                              | call what `registerCommand` returned              |
| `hotkey.callbacks`                                             | gone                                              |
| `material.isComponentMeta`, `getRegisteredMetadataTransducers` | gone                                              |
| `node.propsData`                                               | `node.exportSchema(stage).props`                  |
| `node.mergeChildren`, `children.mergeChildren`                 | `remove`, `insert` and `children.splice`          |
| `node.getRGL()`                                                | `node.isRGLContainerNode`, also of its parent     |
| `field.getProps()`, `field.props`                              | `field.top`                                       |
| `field.isSettingField`, `prop.isProp`                          | gone                                              |
| `document.getComponentsMap()`                                  | `project.exportSchema(stage).componentsMap`       |
| `componentMeta.setNpm`, `isMinimalRenderUnit`                  | gone: they come from the metadata                 |
| `modalNodesManager.setNodes()`                                 | gone: the engine keeps the list up to date        |

## Previews and renderers

The renderers for React, Vue 2 and Vue 3 run on one runtime and take the same
props: `schema`, `components`, `props` (of a block or component root), `app`
and, on the canvas, `design`.

```ts
// 3.x
import ReactRenderer from '@cdlab996/lowcode-react-renderer'
createElement(ReactRenderer, {
  schema,
  components,
  locale: 'zh-CN',
  messages,
  appHelper: { utils, constants, requestHandlersMap },
})

// 4.0
import { Renderer } from '@cdlab996/lowcode-react'
createElement(Renderer, {
  schema,
  components,
  app: {
    locale: () => 'zh-CN',
    messages,
    utils,
    constants,
    requestHandlers,
  },
})
```

| 3.x                                                                 | 4.0                                                                  |
| ------------------------------------------------------------------- | -------------------------------------------------------------------- |
| React `appHelper.location`, `history`, `logParams`                  | gone: give what a page needs in `utils`                              |
| React `customCreateElement`, `notFoundComponent`, `faultComponent`, | gone                                                                 |
| `onCompGetRef`, `onCompGetCtx`                                      |                                                                      |
| Vue `locale`, `messages`, `requestHandlersMap`                      | `app`                                                                |
| Vue `scope`                                                         | `app.utils`, read as `this.utils.<name>`                             |
| Vue `designMode`, `device`, `getNode`, `onCompGetCtx`,              | gone                                                                 |
| `onRuntimeScope`                                                    |                                                                      |
| `setupDesignerEnvironment(project, { vue })`                        | `setupDesignerEnvironment(engine.canvas, { vue })`, before `start()` |

Browser files of the React renderer (those of the Vue packages keep their
names):

| 3.x, `lowcode-react-renderer/dist`                      | 4.0, `lowcode-react/dist`              |
| ------------------------------------------------------- | -------------------------------------- |
| `js/react-renderer.js` as `window.LowCodeReactRenderer` | `js/react.js` as `window.LowCodeReact` |
| `css/react-renderer.css`                                | gone: not needed                       |
| `js/react-simulator-renderer.js`                        | `js/react-simulator.js`                |
| `css/react-simulator-renderer.css`                      | `css/react-simulator.css`              |

### A simulator bundle of your own

It connects to the designer instead of putting a renderer on the window:

```ts
// 3.x
window.SimulatorRenderer = renderer // read window.LCSimulatorHost

// 4.0
import { connectCanvas } from '@cdlab996/lowcode-shared/canvas'
connectCanvas((host) => createRenderer(host))
```

`host` is a `CanvasHost`; the returned object is a `CanvasRenderer`. What the
canvas reads inside `host.effect(fn)` runs `fn` again when it changes.

## Schemas and page code

`this` of the page code is the same in every framework: `state` and
`setState`, the methods, `props`, `$` and `$refs`, `dataSourceMap` and
`reloadDataSource`, `i18n`, `currentLocale`, `utils`, `constants`. A root can have `computed`,
read as `this.<name>`, and `watch`, a list of `{ source, handler, deep?,
immediate? }`.

| 3.x                                                                    | 4.0                                                       |
| ---------------------------------------------------------------------- | --------------------------------------------------------- |
| Vue: `this.count`                                                      | `this.state.count`                                        |
| Vue: `lifeCycles.setup`, `initComputed`, `initWatch`, `initData`       | `computed`, `watch`, `state`                              |
| Vue: `lifeCycles.initProps`                                            | `meta.props`, the names of the props                      |
| Vue: `lifeCycles.initEmits`, `initInject`, `initProvide`, `initModule` | gone                                                      |
| Vue: `created`, `mounted`, `updated`, `beforeUnmount`                  | `constructor`, `componentDidMount`, `componentDidUpdate`, |
|                                                                        | `componentWillUnmount`                                    |
| Vue: `errorCaptured`                                                   | `componentDidCatch`                                       |
| Vue: the other hooks and the route guards                              | gone                                                      |
| React: `getDerivedStateFromProps`, `shouldComponentUpdate`,            | gone                                                      |
| `getSnapshotBeforeUpdate`, `render`                                    |                                                           |
| React: `state.count` with `thisRequiredInJSE: false`                   | `this.state.count`                                        |

- The source panel reads Vue code as `setup()` of `defineComponent`. A page
  kept as the Options API has to be rewritten: the panel does not save it.
- The root element of a page has the class `lce-page`, also in a generated Vue
  project, where it was `lc-page`.

## Type names

The prefixes `IPublicApi`, `IPublicModel`, `IPublicType` and `IPublicEnum` are
gone: `IPublicModelPluginContext` is `PluginContext`,
`IPublicEnumTransformStage` is `TransformStage`. Seven have another name:

| 3.x                      | 4.0             |
| ------------------------ | --------------- |
| `IPublicModelNode`       | `DocumentNode`  |
| `IPublicModelSelection`  | `NodeSelection` |
| `IPublicModelHistory`    | `UndoHistory`   |
| `IPublicModelClipboard`  | `NodeClipboard` |
| `IPublicTypeDisposable`  | `Dispose`       |
| `IPublicApiCommand`      | `Commands`      |
| `IPublicModelDragObject` | `DraggedObject` |

[`rename-types-4.0.mjs`](../scripts/rename-types-4.0.mjs) renames them in a
project. Run it first, then make the changes above:

```bash
node rename-types-4.0.mjs src
```

Where a file has something else by the new name, it imports the type as
`Public<name>`.

## From 4.0 to 4.1

4.1 removes what the engine itself did not use or had twice. The public API
(`@cdlab996/lowcode-engine`, the plugin context, the renderers, the code
generator) is the same as in 4.0.

### Schema guards

The schema guards have one copy, in `@cdlab996/lowcode-protocol`; they take
`unknown` and narrow to the schema types of that package.

| 4.0, from `@cdlab996/lowcode-utils`                         | 4.1                                               |
| ----------------------------------------------------------- | ------------------------------------------------- |
| `isJSExpression`, `isJSFunction`, `isJSSlot`, `isI18nData`, | from `@cdlab996/lowcode-protocol`                 |
| `isDOMText`, `isNodeSchema`                                 |                                                   |
| `isInnerJsFunction`                                         | gone: `isJSFunction` covers `extType: 'function'` |
| `isI18NObject`                                              | `isI18nData` of `@cdlab996/lowcode-protocol`      |

The code generator reads `{ type: 'JSExpression', extType: 'function' }` as a
function, like the renderers.

### The node of the designer

The node of `@cdlab996/lowcode-designer` (the model behind `DocumentNode`)
has no accessor methods beside its getters. `DocumentNode`, which plugins
get, never had them.

| 4.0                       | 4.1                      |
| ------------------------- | ------------------------ |
| `node.getChildren()`      | `node.children`          |
| `node.getComponentName()` | `node.componentName`     |
| `node.getParent()`        | `node.parent`            |
| `node.getId()`            | `node.id`                |
| `node.getIndex()`         | `node.index`             |
| `node.getRoot()`          | `node.document.rootNode` |
| `node.getProps()`         | `node.props`             |

### Alias interfaces

The engine models have no interface that only repeats a class or a public
type. Use the class, as a type (`import type`), or the public type:

| 4.0                                            | 4.1                                                                   |
| ---------------------------------------------- | --------------------------------------------------------------------- |
| `IDesigner`, `IDocumentModel`, `IDragon`       | `Designer`, `DocumentModel`, `Dragon`                                 |
| `IBaseNode`                                    | `Node`                                                                |
| `INodeChildren`, `IProps`                      | `NodeChildren`, `Props`                                               |
| `ISettingField`, `ISettingTopEntry`            | `SettingField`, `SettingTopEntry`                                     |
| `IContextMenuActions`                          | `ContextMenuActions`                                                  |
| `IRootNode`                                    | `Node<PageSchema \| ComponentSchema>`                                 |
| `ISlotNode`, `IPageNode`, `IComponentNode`     | `Node<SlotSchema>`, `Node<PageSchema>`, `Node<ComponentSchema>`       |
| `IScrollTarget`, `IScroller`, `IScrollable`    | `ScrollTarget`, `Scroller`, `Scrollable` of `@cdlab996/lowcode-types` |
| `IClipboard`                                   | `NodeClipboard` of `@cdlab996/lowcode-types`                          |
| `ISetters`, `ICommand` (`lowcode-engine-core`) | `Setters`, `Command`                                                  |

All but the last row were exports of `@cdlab996/lowcode-designer`. `INode`
and the interfaces with members of their own (`IProject`, `IProp`,
`ISelection`, `IHistory`, ...) stay.

### Exports without users

Nothing in the engine used them, so they are gone without a replacement.

| Package                         | Gone                                                                                                                                   |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `@cdlab996/lowcode-utils`       | `isBasicPropType`, `isRequiredPropType`, `isComponentSchema`, `isLowcodeProjectSchema`, `isLocationData`                               |
| `@cdlab996/lowcode-utils`       | `AppHelper`, `findDOMNode`, `setPrototypeOf`                                                                                           |
| `@cdlab996/lowcode-utils`       | `waitForThing`, `arrShallowEquals`, `executePendingFn`, `invariant`, `isUseI18NSetter`, `convertToI18NObject`                          |
| `@cdlab996/lowcode-engine-core` | `serialize`, `buildUrl`, `get`, `post`, `request`, `IHotKey`                                                                           |
| `@cdlab996/lowcode-engine-core` | `setGlobalEventFlag`, `switchGlobalEventOn`, `switchGlobalEventOff`, `isGlobalEventOn`, `runWithGlobalEventOff`, `wrapWithEventSwitch` |
| `@cdlab996/lowcode-types`       | `PackageJSON`, `ResultDir`, `ResultFile`, `ActivityType`, `EventNames`, `NodeDataType`                                                 |
| `@cdlab996/lowcode-types`       | `GlobalEvent.Node.Rerender`, `GlobalEvent.Node.RerenderOptions`                                                                        |
| `@cdlab996/lowcode-designer`    | `Rects`, `GetDataType`, `LeafNode`                                                                                                     |
| `@cdlab996/lowcode-shell`       | `canvasSymbol`                                                                                                                         |

For requests there are `request`, `jsonp` and `buildUrl` of
`@cdlab996/lowcode-protocol` (`./data-source`); `IHotKey` is the class `Hotkey`.
The event switch belongs to each document now: a document drops the events
of its listeners while it imports or restores a schema, and only its own.

### Dependencies

- `@cdlab996/lowcode-types` has no `antd` peer dependency any more.
- The peer ranges start at the versions the packages are built with:
  `antd` ^6.7.4, `vue` ^3.5.48 (Vue 3).
