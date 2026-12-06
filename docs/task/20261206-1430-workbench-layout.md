# 20261206-1430-workbench-layout Responsive top bar and resizable panes

- **status**: pending
- **priority**: P1
- **owner**: (unassigned)
- **createdAt**: 2026-12-06 14:30

## Description

1. Top bar on small screens: the top area lays its items out in three flex
   groups with no overflow handling, so on narrow windows the right-hand
   actions are cut off (e.g. Preview unreachable at ~1300 px). The top area
   handles lack of space in the skeleton itself (not per plugin): items keep
   their order, nothing is clipped or overlaps, and items that do not fit
   move into an overflow menu (antd Dropdown) or switch to a compact
   (icon + tooltip) form, so every action stays reachable.
2. Resizable panes: the left fixed pane, the center (canvas) and the right
   area use antd `Splitter`; sizes have sensible min / max, persist across
   reloads (engine preference / localStorage) and the canvas re-lays out
   while dragging. The left float pane opens at the stored width. Whatever
   the Splitter replaces (e.g. the skeleton's draggable line for these
   panes, fixed width variables) is removed; pinning keeps the panel content
   mounted (regression test exists).
3. Minimum supported width: down to 1024 px nothing overlaps; below, the
   workbench scrolls horizontally instead of squeezing.

## Acceptance

- Tests first where possible (top-area overflow logic, size persistence).
- E2E at 1024x768 and 1440x900 on every runtime: every top bar action is
  reachable and no top bar element exceeds the viewport; dragging the
  splitter changes the right area / left pane width, persists after
  reload, and the canvas width follows.
- lint, lint:type, test, check:publint, E2E pass.

## Dependencies

- **blocked by**: (none)
- **blocks**: (none)
