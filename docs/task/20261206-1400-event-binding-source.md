# 20261206-1400-event-binding-source Event bindings read from the node's props

- **status**: pending
- **priority**: P1
- **owner**: (unassigned)
- **createdAt**: 2026-12-06 14:00

## Description

The settings pane lists a node's events from a separate `__events` prop
(`eventDataList`, written only when an event is bound through the events
setter), while the runtime runs the event props themselves (`onClick:
JSFunction`). A schema that binds events without `__events` (the designer
sample, an imported project, the source panel, generated or hand-written
schemas) shows "no data" in the events pane although the events work.

1. The events setter derives the bound events from the node's props: every
   event of the component (and native events) whose prop holds a
   `JSFunction`, with the method it calls parsed from the function body
   (`this.<name>(...)`, including the form the setter writes and the
   sample's `function () { this.increase(); }`).
2. Binding and unbinding read and write only the event props; the
   `__events` prop and its code are removed (no `__events` in schemas).
3. Root lifecycles keep their current source (the root's `lifeCycles`).

## Acceptance

- Unit tests first (failing): a node with only `onClick: JSFunction` lists
  the event; unbinding clears the prop; binding writes only the prop.
- E2E on React, Vue 3 and Vue 2.7: selecting the sample's increase button
  shows `onClick -> increase`; binding / unbinding round-trips; no
  `__events` in the exported schema.
- lint, lint:type, test, check:publint, E2E pass.

## Dependencies

- **blocked by**: (none)
- **blocks**: (none)
