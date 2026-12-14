# 20261214-0320-incremental-history Incremental undo history

- **status**: draft
- **createdAt**: 2026-12-14 03:20
- **approvedAt**: (pending)
- **relatedTask**: 20261214-0320-incremental-history

## Context

In 3.x, `designer/src/document/history.ts` records a document through a MobX reaction
on `document.export(Serilize)`, stores each record as a JSON string, and
restores one with `document.import(schema, true)`.

Measured in jsdom on a page of Div groups with Text children, one `setPropValue`
on a Text:

| Nodes | Edit   | of which `export` | `JSON.stringify` | Undo (`import`) |
| ----- | ------ | ----------------- | ---------------- | --------------- |
| 3000  | 78.6ms | 68.2ms            | 2.3ms            | 1501ms          |

1. **Recording re-exports the whole tree.** `Node.export` caches nothing, so
   one changed prop rebuilds the schema of every node. Stringifying is cheap.
2. **Restoring rebuilds the whole tree.** `DocumentModel.import` purges every
   node and creates them again: the selection, the drill-down target's
   instance, and every node reference a plugin holds are lost, and the outline
   pane recreates its controller on each cursor change.
3. **No limit.** `records` grows for the life of the document.

The public `IPublicModelHistory` (`go`, `back`, `forward`, `savePoint`,
`isSavePoint`, `getState`, `onChangeState`, `onChangeCursor`) is what
plugins use. The `Serialization` interface, `setSerialization` and `hotData`
of the inner class are used by nothing outside `history.ts` and its tests.

## Proposal

1. **Structurally shared snapshots.** A node gets a memoized snapshot for
   the history: a `computed` of the shared reactive layer equal to `export(Serilize)`, built from its
   own `export(Serilize, { bypassChildren: true })` and its children's
   snapshots. An edit recomputes the snapshot of the edited node and its
   ancestors only; every other subtree keeps the same object. The history
   reacts to the root snapshot and stores the objects, not strings.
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
   different root id or component falls back to the full `import`.
3. **A recorded edit is a real change.** An edit whose snapshot diff is empty
   (a value set to what it was) adds no record, as the string comparison did.
4. **Cap.** The history keeps the latest 100 records; the oldest are dropped,
   and a save point that falls off makes the document stay modified.
   Cursors become positions in the kept records.
5. **Events stay.** `statechange` and `cursor` fire as before;
   `history.back` / `history.forward` on the editor bus too.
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
  `interaction`, `settings`, `source`, `nulls`) pass unchanged.

## Risks

- **Stale snapshot**: a snapshot is recomputed only when an observable it read
  changes. Prop transducers registered after a node was first snapshotted do
  not apply to it until it changes; transducers are registered during init,
  before documents open. The equality test above guards the observable part.
- **Shared objects**: a snapshot must not be mutated. It never leaves the
  history; tests freeze it to catch a mutation.
- **Restoring partially**: an error in the middle of applying a diff leaves a
  mixed document. The apply runs in one action; on an error it falls back to
  the full `import` of the target, as today.
- **Memory**: records share unchanged subtrees, so 100 records of a 3000-node
  page cost about one copy plus the changed paths, less than the strings
  today.
- **Breaking**: `Serialization`, `setSerialization` and `hotData` go;
  `cursor` listeners that relied on the nodes being recreated get the same
  instances for unchanged nodes.

## Scope

`designer/src/document/history.ts`, `node/node.ts`, `node/node-children.ts`,
`document-model.ts` and their tests; no schema, protocol or dependency
change. Phase 2 of the 4.0 plan
([20261214-0344-v4-architecture](20261214-0344-v4-architecture.md)): built on
`feat/4.0` after the reactive layer (task `20261214-0344-v4-reactivity`).
