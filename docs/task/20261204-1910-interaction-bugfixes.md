# 20261204-1910-interaction-bugfixes Interaction and lifecycle defects found by the audit

- **status**: completed
- **priority**: P1
- **owner**: (unassigned)
- **createdAt**: 2026-12-04 19:10

## Description

Fix the defects confirmed in audit 20261204-1900 (P1-5). Each fix starts
with a failing regression test.

1. Source panel flash: create the Monaco editor only after
   `editor.main.css` has loaded (`plugins/base-monaco-editor/src/monaco.ts`,
   `helper.ts`). E2E: at `.monaco-editor` creation the stylesheet is loaded.
2. ArraySetter: locate an item by its current position, not by the index
   captured at creation; `onSort` reorders the items; no mutation of props
   or state (`plugins/engine-ext-vue/src/setter/array-setter/index.tsx`).
3. Skeleton listeners (#3079): the six `on*` methods of
   `engine/shell/src/api/skeleton.ts` return the disposer of
   `eventBus.on`.
4. Removing a page: shell `removeDocument` goes through `doc.remove()`;
   `purge` disposes the History reaction, clears the document emitter and
   the canvas styles of the document.
5. Pinning a panel (#2832) does not remount its content.
6. The source panel follows the current document's changes (schema panel
   edits, undo / redo) and never saves stale code over them (#1913).

## Acceptance

- One regression test per item; lint, lint:type, test, test:e2e pass.

## ActiveForm

Fixing interaction and lifecycle defects

## Dependencies

- **blocked by**: (none)
- **blocks**: (none)

## Notes

Audit 20261204-1900. Item 1 is superseded later by the ESM Monaco of
20261204-1910-engine-legacy-removal; it ships first because users see it.

Completed 2026-12-04: items 1-6 fixed with regression tests (item 4 also
clears all EventBus listeners on `removeAllListeners()` and removes the React
renderer's schema `<style>` on unmount). Deferred, out of this task: the
ArraySetter `sortable.tsx` `locate()` loop on a zero-height card; removed
ArraySetter items are `remove()`d but not `purge()`d.
