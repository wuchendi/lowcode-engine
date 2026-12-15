# Migrating from 3.x to 4.0

4.0 has no compatibility layer: a 3.x plugin, setter or simulator bundle has to
be changed. Schemas, material metas and the CSS classes of the designer stay
as they are.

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
