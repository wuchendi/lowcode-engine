# 20261207-0809-pin-keeps-edits Pinning a pane keeps the canvas and the unsaved edits

- **status**: pending
- **priority**: P0
- **owner**: (unassigned)
- **createdAt**: 2026-12-07 08:09

## Description

Data loss since the resizable panes (a5579b5): pinning or unpinning a left
pane adds or removes a Splitter panel before the center one, which remounts
the canvas (`editor-skeleton/src/layouts/workbench.tsx`); when its renderer is
ready again, `plugins/project/src/plugins/init.ts` reopens the pages as they
were loaded, over the unsaved edits.

1. Showing, hiding, pinning and resizing panes never remounts the canvas, on
   the left or the right.
2. The pages are opened once. Whatever reloads the canvas later shows the
   pages as they are being edited, with their undo history.

## Acceptance

- Failing tests first; E2E on every runtime: edit, pin, unpin, close the
  pane, hide the right area, reload the canvas frame: the edit, the selected
  page and undo are still there, and the frame element is the same one for
  all but the last.

## Dependencies

- **blocked by**: (none)
- **blocks**: (none)
