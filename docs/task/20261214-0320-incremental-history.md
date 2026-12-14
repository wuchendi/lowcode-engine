# 20261214-0320-incremental-history Incremental undo history

- **status**: completed
- **priority**: P1
- **owner**: main/incremental-history
- **createdAt**: 2026-12-14 03:20

## Description

Every edit serializes the whole document for the history, and every undo or
redo rebuilds the whole document from a string: editing slows down with the
size of the page, undo loses the selection, and the history has no size
limit. Record and restore only what changed. Plan:
[20261214-0320-incremental-history](../plan/20261214-0320-incremental-history.md).

Done when, on a 1000-node page, an edit costs the history only its node and
ancestors, an undo of one edit touches only the changed nodes and keeps the
selection, the history is capped, and `pnpm lint`, `pnpm lint:type`,
`pnpm test` and the E2E checks pass.

## ActiveForm

Making the undo history incremental

## Dependencies

- **blocked by**: 20261214-0344-v4-reactivity
- **blocks**: (none)

## Notes

(none)

- unclaim: deferred to 4.0 phase 2, builds on the shared reactive layer
