# 20261203-1000-plugins-strict Type-check the official plugins in strict mode

- **status**: closed
- **priority**: P3
- **owner**: (unassigned)
- **createdAt**: 2026-12-03 10:00

## Description

base-monaco-editor, components-pane, datasource-pane, schema and inject
type-check with `strict: false` (upstream did not use strict). Fix their
null checks (and the xstate typings of datasource-pane; Formily is gone
since 20261203-1100-designer-ui-antd), then drop the overrides from their
tsconfig.

## ActiveForm

Type-checking the official plugins in strict mode

## Dependencies

- **blocked by**: (none)
- **blocks**: (none)

## Notes

Found during 20261203-0820-react-app.

Closed 2026-12-04: folded into 20261204-1910-engine-legacy-removal (item 6).
