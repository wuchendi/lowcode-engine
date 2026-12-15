# @cdlab996/lowcode-shared

Shared foundation of the LowCode Engine: the container of an engine's
services, the scheduler its models queue their effects on, the protocol of
the canvas, and the React bindings of `@vue/reactivity` the designer UI
renders with. The models use
`@vue/reactivity` directly.

## Install

```bash
pnpm add @cdlab996/lowcode-shared
```

`react` is an optional peer dependency, needed by the `./react` entry only.

## Exports

`.`:

- `Container`, `createToken<T>(name)`: typed services, created on their first
  use. `provide(token, factory)`, `get(token)`; `dispose()` calls the
  `dispose()` of the created services, each before the ones it uses.
- `Disposables`: releases listeners and effects together, in reverse order.
  `add(release)` returns a function that releases it early; `dispose()` goes
  on when a release throws, and throws the error at the end.
- `queueJob(job)`: runs `job` once in the next microtask, however often it
  is queued before then.
- `nextTick()`: resolves after the queued jobs have run.

`./canvas`: the protocol between the designer and the canvas in its iframe.

- `CanvasHost`, `CanvasState`, `CanvasDocument`, `CanvasNode`: what the
  designer offers. The state is read inside `host.effect(fn)`, which runs
  `fn` again after a change.
- `CanvasRenderer`: what a canvas offers. A simulator bundle calls
  `connectCanvas((host) => renderer)` as it loads.
- `setDragCursor(state)`, `setNativeSelection(enabled)`: for the document
  that calls them.

`./react`:

- `observer(component)`: re-renders a component when a reactive value read
  during its render changes; the re-render is queued, so a burst of changes
  renders once. A class is changed in place; a function component is
  wrapped in a memoized one.
- `isReactComponent(value)`, `isReactClass(value)`, `acceptsRef(value)`:
  what kind of component a value is.
