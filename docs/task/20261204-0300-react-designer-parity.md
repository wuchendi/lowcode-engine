# 20261204-0300-react-designer-parity Bring the React designer to the features of the Vue designer

- **status**: completed
- **priority**: P1
- **owner**: claude/session-20261203
- **createdAt**: 2026-12-04 03:00

## Description

The Vue designer has a logo, pages (multi-page project with routes),
low-code components, blocks, a materials panel (assets.json URLs), canvas
locale, project import / export, a doc link per component, the debug inject
plugin and code generation; the React designer has none of them. Most are
framework-neutral code in `apps/designer-vue/src`: move them to shared
plugins used by both designers instead of copying them; port the preview to
several pages. React code generation needs a React generator (separate).

## ActiveForm

Bringing the React designer to parity with the Vue designer

## Dependencies

- **blocked by**: (none)
- **blocks**: (none)

## Notes

Plan 20261204-0300-react-designer-parity.
