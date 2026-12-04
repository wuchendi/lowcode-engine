# 20261204-0600-designer-chrome-antd Designer chrome on antd components

- **status**: completed
- **createdAt**: 2026-12-04 06:00
- **approvedAt**: 2026-12-04 06:05
- **relatedTask**: 20261204-0600-designer-chrome-antd

## Context

Custom UI outside the canvas (about 4,000 lines of components and CSS):
editor-core `Tip` / `TipContainer` / `Title` / `HelpTip` (17 files use
`<Tip>`, `<Title>` or `data-tip`); editor-skeleton popup (`lc-ballon`),
fields (accordion / block / entry layouts), dock and panel widgets, stage
box, workbench.css (1,524 lines); utils context menu; outline pane tree,
filter, title actions (421 lines CSS); components pane categories / cards;
simulator-select; engine-ext event / variable binding dialogs, array setter
rows; style setter (layout / border / position editors).

## Approach (phases, each verified by lint, types, unit tests, E2E and a

screenshot pass of every panel in both designers)

1. Tooltips and overlays: `Tip` / `Title` tips / `HelpTip` / `data-tip` ->
   antd `Tooltip` (the `Tip` child pattern and `commonUI.Tip` removed);
   settings popup -> `Popover`; context menu -> `Dropdown`
   (`trigger: contextMenu`); node selector (breadcrumb parents) ->
   `Dropdown`.
2. Panels and settings: dock buttons -> `Button` + `Tooltip`; accordion
   fields and setting groups -> `Collapse`; field labels -> `Typography`
   with ellipsis + tooltip; components pane categories -> `Collapse`, cards
   -> `Card`; simulator size -> `Segmented` + `InputNumber`; outline filter
   -> `Input` + `Dropdown` with checkboxes; binding dialogs' lists -> `Menu`
   / `List`; array setter rows -> `List`.
3. Outline tree -> antd `Tree` (draggable, title actions, modal nodes,
   condition groups through `titleRender`), keeping the engine's drop
   locations.
4. Style setter editors -> antd form controls where antd has them (the box
   model diagram stays a custom drawing).

Out of scope: canvas overlays, the drag line between panes, the workbench
grid itself (flex layout).

## Risks

- Removes `commonUI.Tip` and the `data-tip` attribute (breaking, accepted).
- Phase 3 touches drag and drop of the outline: covered by the E2E checks
  plus new ones for tree drag.

## Progress

- Phases 1 and 2 done. Tooltips: the engine `Tip` system (`Tip`,
  `TipContainer`, `data-tip`, `commonUI.Tip`) removed; `Title` tips,
  `HelpTip`, outline buttons, canvas toolbar actions, docks, zh-en and
  undo / redo use antd `Tooltip`. Settings popup: antd `Popover` title and
  close button. Context menu: antd `Dropdown` at the pointer, with the
  designer's antd config (`designerAntdConfig`, set by the engine). Node
  selector: `Dropdown`. Docks: `Button` (text, primary when active). Block
  and accordion fields: ghost `Collapse`. Components pane: `Collapse`
  categories, `Card.Grid` cards, `Typography` titles. Simulator size:
  `Segmented` + `InputNumber`. Outline filter: `Space.Compact` with a
  filter `Button` (the tree's horizontal scrollbar shows only when needed).
  Event / variable binding dialogs: `Flex`, `Card`, `Menu`, `Typography`
  (their CSS removed; the event params editor remounts read-only instead of a
  mask). The array setter keeps its drag-sort list of antd buttons.
- Checks: lint, lint:type, 1275 unit tests, publint, 54 E2E, screenshot
  pass.
- Phase 3 done. The outline tree is an antd `Tree` (flat rows, block nodes;
  slots, condition groups and the modal view are heading rows). The
  engine's drag and drop stays: `PaneController` reads the geometry of the
  flat rows (`helper/rows.ts`: a node's subtree is its row and the deeper
  rows after it), and `Insertion` draws the drop line over the tree. The
  tree re-renders on a frame-batched change event of the tree model. Rename
  uses antd `Input`. `tree-node.tsx` and `tree-branches.tsx` removed.
  Checks: lint, lint:type, 1276 unit tests, publint, 57 E2E (new
  `e2e/react/outline.spec.ts`: select, hide / show, drag reorder), screenshot
  pass.
- Phase 4 done. Style setter: rows on the settings pane's inline field grid
  (72px label + 8px, the label in the primary color when its style is
  set); one value per row (width / height, size / line height), multi-value
  rows put their names inside the inputs (`InputNumber` prefix: X / Y, blur,
  spread, the radius corners, the background size and offsets); radios
  fill their row (`Radio.Group block`); colors are an antd `Input` with an
  antd `ColorPicker` prefix (any CSS color can still be typed; the props
  tab's color setter too, `react-color` removed); the background position
  and border side pickers are grids of antd `Button`s; sliders pair with a
  fixed-width number; the CSS code editor is framed like an input with its
  bar (wrapping lines); the box model diagrams keep their drawing in antd's
  primary background colors. E2E `e2e/react/style-setter.spec.ts` (sizes,
  font, alignment, opacity, color pick / clear, margin, background color).
  Checks: lint, lint:type, 1276 unit tests, publint, 64 E2E.
