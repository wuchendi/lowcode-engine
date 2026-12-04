# 20261205-0630-engine-vue-fixes Vue 2 generated code and two engine API defects

- **status**: pending
- **priority**: P2
- **owner**: (unassigned)
- **createdAt**: 2026-12-05 06:30

## Description

Follow-up candidates 4 and 5 of audit 20261204-1900.

1. Vue 2: a generated `<Text>` resolves to the SVG `text` element. The Vue
   generator registers and uses an alias for components named like reserved
   HTML / SVG tags (for every runtime it targets), so the material renders.
2. Vue 2: the newline before a named slot's `</template>` becomes a space
   before a following default text child. The generated template carries no
   significant whitespace there.
3. `Node.removeSlot` returns `false` after removing the slot: it returns
   whether it removed it.
4. Shell `DocumentModel.onDropLocationChanged` hands listeners the inner
   designer document: it hands the shell model, as typed.

## Acceptance

- Each item starts with a failing test: conformance fixtures on Vue 2 for 1
  and 2 (the `Text` fixture runs on Vue 2 and Vue 3), designer / shell
  tests for 3 and 4.
- lint, lint:type, test, check:publint, E2E pass.

## Dependencies

- **blocked by**: (none)
- **blocks**: (none)
