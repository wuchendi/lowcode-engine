# 20261204-0400-designer-ui-consistency Designer chrome on antd defaults and antd icons

- **status**: completed
- **priority**: P1
- **owner**: claude/session-20261203
- **createdAt**: 2026-12-04 04:00

## Description

The designer UI runs in an antd theme with `borderRadius: 3` and
`fontSize: 12` (engine-core.ts), so its controls differ from antd's defaults
the canvas materials use (6px). Its icons mix the engine icon font, about 40
hand-written SVG components and antd icons. Use antd's radius and
`@ant-design/icons` for the designer chrome (left / top bars, panel headers,
outline tree, canvas node toolbar, settings pane, plugin panels).

## ActiveForm

Unifying the designer chrome on antd

## Dependencies

- **blocked by**: (none)
- **blocks**: (none)
