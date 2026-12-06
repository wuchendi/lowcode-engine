# 20261207-0730-canvas-interaction Drops and clicks on the canvas hit what is under the mouse

- **status**: pending
- **priority**: P1
- **owner**: (unassigned)
- **createdAt**: 2026-12-07 07:30

## Description

1. A drag released outside the canvas inserts nothing and moves nothing,
   whatever was dragged (component, block, node of the canvas or the outline).
   A release over the outline still drops there.
2. A component dropped into an open dialog or drawer goes into it, not onto
   the page behind (ElDialog, ElDrawer, AModal, ADrawer on Vue; check the
   React ones and Vant's popups). The drop marker shows the same place.
3. Every component is selected by clicking it. Known failing on React: Menu,
   Rate, Slider, Affix. Find the others by trying every material component on
   its runtimes, and keep that as a test.

## Acceptance

- Failing tests first, then E2E with a real mouse on every runtime.
- Escape, a release outside the window and a lost mouse also end a drag
  without inserting.

## Dependencies

- **blocked by**: (none)
- **blocks**: (none)
