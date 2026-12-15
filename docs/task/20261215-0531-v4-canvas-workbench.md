# 20261215-0531-v4-canvas-workbench 4.0 phase 5: canvas protocol, host split, workbench

- **status**: completed
- **priority**: P1
- **owner**: main/v4-canvas
- **createdAt**: 2026-12-15 05:31

## Description

The renderers know the designer's classes, the canvas host is one file of
1852 lines, and the React renderer carries the designer's utilities. Give the
canvas a framework-free protocol in `shared`, split the host and turn
`editor-skeleton` into the workbench.
Plan: [20261215-0531-v4-canvas-workbench](../plan/20261215-0531-v4-canvas-workbench.md).

Done when no renderer depends on `designer` or `utils`, the canvas host is
split into tested modules, and `pnpm lint`, `pnpm lint:type`, `pnpm test`
and the E2E checks pass on the three runtimes.

## ActiveForm

Moving the canvas onto its own protocol

## Dependencies

- **blocked by**: (none)
- **blocks**: (none)

## Notes

- complete: All five steps committed; full E2E 506 passed, 3 skipped
