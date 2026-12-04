# 20261204-1910-package-consolidation Merge packages by responsibility and watch builds in dev

- **status**: completed
- **priority**: P2
- **owner**: (unassigned)
- **createdAt**: 2026-12-04 19:10

## Description

Audit 20261204-1900 P1-4, P3.

1. Merge `react-core`, `react` and `react-simulator` into
   `lowcode-react-renderer` (core and simulator entries).
2. Merge directive-loading, manual, set-doc-url, set-ref-prop, undo-redo and
   simulator-select into one essentials plugin; remove every import-time
   version banner.
3. Rename `engine-ext-vue` to `lowcode-setters`; replace `js-beautify`
   (glob / minimatch advisories).
4. `pnpm dev` rebuilds any changed package (turbo watch once the cycles are
   gone; was 20261204-0300-dev-watch); remove `scripts/dev.mjs` if replaced.
5. One copy of the page globals for the designer and `material-builder`.
6. Delete the stray `_tmp_591590_15cba01b`.
7. Deferred from batch 1: the vant2 / vant4 materials ship vant's icon
   font from alicdn (through the library CSS); bundle it in the material
   packages so no material requests a third-party host.
8. Deferred from batch 1: ArraySetter `sortable.tsx` `locate()` loops
   forever on a zero-height card (`continue` without advancing).
9. Deferred from batch 1: removed ArraySetter items are `remove()`d but not
   `purge()`d.
10. Deferred from batch 1: `plugin-code-generator` loads the generator
    lazily (dynamic import when the dialog opens), so fflate and the
    generator root leave the designer's main chunk.

## Acceptance

- Items 7-9 each have a regression test written first; item 10 is checked
  on the designer build (no fflate / generator root in the main chunk).

- Fewer published packages; `pnpm check:publint` passes; a change in any
  package rebuilds under `pnpm dev`; lint, lint:type, test, test:e2e pass.

## ActiveForm

Consolidating packages

## Dependencies

- **blocked by**: 20261204-0330-react-codegen, 20261204-1910-engine-legacy-removal
- **blocks**: 20261204-1910-test-overhaul, 20261204-1910-docs-rewrite

## Notes

Audit 20261204-1900.

Completed 2026-12-04 (commit `refactor!: merge packages by responsibility and
watch every package in dev`). Remaining non-banner `console.log` calls in
datasource-pane `DataSourceList.tsx` and inject `utils.tsx` go to the test /
docs cleanup. Dev builds of the vue2 / vue3 UMD bundles are minified too.
