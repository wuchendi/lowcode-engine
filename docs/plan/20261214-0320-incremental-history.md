# 20261214-0320-incremental-history Incremental undo history

- **status**: completed
- **createdAt**: 2026-12-14 03:20
- **approvedAt**: 2026-12-14 08:45
- **relatedTask**: 20261214-0320-incremental-history

## Context

On `feat/4.0`, `designer/src/document/history.ts` records a document through a
`ReactiveEffect` over `document.export(Serilize)`. Its scheduler queues one
`record` per microtask; `record` stores the result as a JSON string. `go()`
restores a record with `document.import(schema, true)`.

Measured in jsdom on a page of Div groups with Text children, one `setPropValue`
on a Text:

| Nodes | Edit and record | of which `export` | Undo (`import`) |
| ----- | --------------- | ----------------- | --------------- |
| 3000  | 56.2ms          | 22.7ms            | 455ms           |

1. **Recording re-exports the whole tree.** `Node.export` caches nothing, so
   one changed prop rebuilds the schema of every node.
2. **Restoring rebuilds the whole tree.** `DocumentModel.import` purges every
   node and creates them again: after an undo the edited node is a new
   instance and the selection is empty. The drill-down target and every node
   reference a plugin holds are lost, and the outline pane recreates its
   controller on each cursor change.
3. **No limit.** `records` grows for the life of the document.

The public `IPublicModelHistory` (`go`, `back`, `forward`, `savePoint`,
`isSavePoint`, `getState`, `onChangeState`, `onChangeCursor`) is what plugins
use; its listeners take no arguments. The `Serialization` interface,
`setSerialization` and `hotData` of the inner class are used by nothing outside
`history.ts` and its tests.

## Proposal

1. **Structurally shared snapshots.** A node gets a `snapshot` `computed`
   equal to `export(Serilize)`, built from its own
   `export(Serilize, { bypassChildren: true })` and the `snapshot` of its
   children and slots. An edit dirties the snapshot of the edited node and its
   ancestors only; every other subtree keeps the same object. The history
   effect reads the root snapshot and stores the object, not a string.
   `export` itself is unchanged: other callers still get fresh objects they
   may mutate.
2. **Diff by reference, apply by id.** `go(cursor)` walks the current and the
   target snapshots together and skips every subtree whose object is the
   same. For a node whose own part differs it imports its props and extras;
   for a children list that differs it rebuilds the list by id: a node with
   the same id and component is kept (moved if needed, also across parents),
   a new id is created from the schema, an id that is gone is purged. Nodes
   that did not change keep their instances, so the selection and drill-down
   survive; selected ids that are gone are dropped from the selection. A
   different root id or component falls back to the full `import`. As today,
   `go` records a pending change first and does not record the restored data.
3. **A recorded change is a real change.** A run that yields the same root
   snapshot object, or one deeply equal to the current record (a value set to
   what it was), adds no record, as the string comparison did.
4. **Cap.** The history keeps the latest 100 records; the oldest are dropped,
   and a save point that falls off makes the document stay modified. Cursors
   are positions in the kept records.
5. **Events.** `statechange` and `cursor` fire as before; `history.back` /
   `history.forward` on the editor bus too. The inner `cursor` event carries
   the restored snapshot object instead of a JSON string.
6. **Remove** `Serialization`, `setSerialization` and `hotData`.

Tests first:

- The snapshot of every node equals `export(Serilize)` for the designer
  fixtures, after edits of props, slots, children and extras.
- Editing one node recomputes the snapshots of that node and its ancestors
  only (counted, not timed).
- Undo and redo of a prop edit, an extra (`condition`, `loop`, `hidden`,
  `title`), an insert, a remove, a move within and across parents, a slot
  change and a root prop restore the exact schema and keep the instances and
  the selection of untouched nodes.
- Setting a value to itself adds no record; record 101 drops record 1; the
  save point state follows.
- The existing history unit, contract and E2E tests (undo / redo in
  `interaction`, `settings`, `source`, `nulls`) pass; only the assertions on
  the string payload of the inner `cursor` event change.
- A bench at 3000 nodes reports edit, record and undo times before and after.

## Risks

- **Stale snapshot**: a snapshot is recomputed only when reactive state it read
  changes. Prop transducers registered after a node was first snapshotted do
  not apply to it until it changes; transducers are registered during init,
  before documents open. The equality test above guards the reactive part.
- **Shared objects**: a snapshot must not be mutated. It never leaves the
  history except as the `cursor` payload; tests freeze it to catch a mutation.
- **Restoring partially**: an error in the middle of applying a diff leaves a
  mixed document. On an error `go` falls back to the full `import` of the
  target, as today.
- **Memory**: records share unchanged subtrees, so 100 records of a 3000-node
  page cost about one copy plus the changed paths, less than the strings
  today.
- **Breaking**: `Serialization`, `setSerialization` and `hotData` go; the
  inner `cursor` payload becomes an object; `cursor` listeners that relied on
  the nodes being recreated get the same instances for unchanged nodes.

## Scope

`designer/src/document/history.ts`, `node/node.ts`, `node/node-children.ts`,
`document-model.ts` and their tests; no schema, protocol or dependency change.
Phase 2 of the 4.0 plan
([20261214-0344-v4-architecture](20261214-0344-v4-architecture.md)), built on
`feat/4.0` after the reactive layer (task `20261214-0344-v4-reactivity`).
