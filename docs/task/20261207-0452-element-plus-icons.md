# 20261207-0452-element-plus-icons Element Plus icons chosen from a list

- **status**: pending
- **priority**: P2
- **owner**: (unassigned)
- **createdAt**: 2026-12-07 04:52

## Description

Element Plus keeps its icons in `@element-plus/icons-vue` (approved as a
direct dependency of the material). Like antd and antd-vue4, the material
gets an icon component naming one of them, ElIcon can hold it, and the icon
props of its components take the icon setter with the Element Plus set.

## Acceptance

- An icon is chosen from the list for a button, an input and a menu item; it
  shows on the canvas and in the preview, and the generated project imports
  only that icon, installs, builds and runs.
- Values set before stay editable; texts in both languages; the material
  size before and after is reported.

## Dependencies

- **blocked by**: (none)
- **blocks**: (none)
