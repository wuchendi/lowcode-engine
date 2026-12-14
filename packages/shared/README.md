# @cdlab996/lowcode-shared

Shared foundation of the LowCode Engine: the scheduler the engine's models
queue their effects on, and the React bindings of `@vue/reactivity` the
designer UI renders with. The models use `@vue/reactivity` directly.

## Install

```bash
pnpm add @cdlab996/lowcode-shared
```

`react` is an optional peer dependency, needed by the `./react` entry only.

## Exports

`.`:

- `queueJob(job)`: runs `job` once in the next microtask, however often it
  is queued before then.
- `nextTick()`: resolves after the queued jobs have run.

`./react`:

- `observer(component)`: re-renders a component when a reactive value read
  during its render changes; the re-render is queued, so a burst of changes
  renders once. A class is changed in place; a function component is
  wrapped in a memoized one.
