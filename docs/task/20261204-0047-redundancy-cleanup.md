# 20261204-0047-redundancy-cleanup Remove deprecated APIs, compatibility branches and duplicated code

- **status**: completed
- **priority**: P1
- **owner**: claude/session-20261203
- **createdAt**: 2026-12-04 00:47

## Description

Act on the duplication and redundancy audit of 2026-12-04 (product-development
stage: no backward compatibility is kept):

1. Remove the deprecated engine API surface (`@deprecated` members of shell,
   designer, types), the deprecated type-guard copies of
   `@cdlab996/lowcode-types`, the compatibility branches for old engines and
   platforms (components-pane `isNewEngineVersion`, inject legacy flags,
   React renderer legacy / Lego paths, Vision `isFromVC`) and the docs for
   old versions (`docs/migration.md`, `docs/history.md`, README background).
2. Merge duplicated functionality: one setter registration, plugin options
   instead of app wrappers, datasource-pane internal duplicates and dead
   code, duplicated utilities.
3. One shared module for the vite build helpers (page globals plugin,
   designer runtime files and URL localization).
4. Public APIs for what plugins take from the engine cabins, then remove
   `common.*Cabin`.

## ActiveForm

Removing deprecated APIs, compatibility branches and duplicated code

## Dependencies

- **blocked by**: (none)
- **blocks**: (none)

## Notes

Plan 20261204-0047-redundancy-cleanup.
