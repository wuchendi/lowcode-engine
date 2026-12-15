# Migrating from 3.x to 4.0

4.0 has no compatibility layer: a 3.x plugin, setter or simulator bundle has to
be changed. Schemas, material metas and the CSS classes of the designer stay
as they are.

## Plugins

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

Listeners on a document, a node, the selection or the history belong to that
model, not to the plugin: call the function they return, or hand it to
`ctx.onDispose`.
