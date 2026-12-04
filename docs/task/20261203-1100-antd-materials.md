# 20261203-1100-antd-materials Ant Design 6 materials for the React designer

- **status**: completed
- **priority**: P2
- **owner**: claude/session-20261203
- **createdAt**: 2026-12-03 11:00

## Description

A materials package for antd 6 (`@cdlab996/lowcode-materials-antd`), built
the way the Vue materials are: metas generated from the docs of the pinned
antd version (`scripts/materials`), checked against the components,
snippet screenshots, `assets.json` with the `codegen` manifest. The React
designer switches to it and drops `@alilc/lowcode-materials` (the last
`@alilc` package), its vendored icons and screenshots, and the Fusion
`ConfigProvider` of the React renderer.

Starting points: the ant-design-vue 4 metas (same component design), the
material builder (verify first that it builds React materials; it reads
`React` / `react-dom` from the page globals). `@alilc/antd-lowcode-materials`
(antd 4, React 16) is not used.

## ActiveForm

Building the Ant Design 6 materials

## Dependencies

- **blocked by**: 20261203-0320-react-18
- **blocks**: 20261203-1100-react-19

## Notes

Roadmap: plan 20261203-1100-react-antd-roadmap (step 3).

- complete: antd 6 materials; React designer, renderers and lockfile without Fusion
