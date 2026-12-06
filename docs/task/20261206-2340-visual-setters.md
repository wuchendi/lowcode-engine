# 20261206-2340-visual-setters Icon and list values edited visually

- **status**: pending
- **priority**: P1
- **owner**: (unassigned)
- **createdAt**: 2026-12-06 23:40

## Description

1. The icon setter offers the Ant Design icons next to Element and Vant.
   Libraries whose icon props take an element get a JSSlot holding the
   library's Icon component, the form renderers and generators already
   read; libraries that take a name keep the string. No new schema form.
2. ArraySetter / ObjectSetter edit lists of records (table columns, select
   options, menu items): add, remove, sort, nested children, plus switching
   to raw JSON or a variable without losing the value.
3. The color and date setters that exist are usable from metas.

## Acceptance

- Unit tests first; E2E edits a table's columns, a select's options and a
  button's icon; a value the list editor cannot represent stays editable as
  JSON and is never dropped.

## Dependencies

- **blocked by**: (none)
- **blocks**: (none)
