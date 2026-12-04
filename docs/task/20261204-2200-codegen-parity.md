# 20261204-2200-codegen-parity Generated code matches the renderers on the remaining node forms

- **status**: pending
- **priority**: P2
- **owner**: (unassigned)
- **createdAt**: 2026-12-04 22:00

## Description

Deferred from batch 1 (20261204-1910-protocol-core / 20261204-0330-react-codegen).

1. Generated Vue projects' `src/lowcode` i18n returns the key for a missing
   message; both renderers return `''`. One behaviour for renderers and
   generated Vue / React code.
2. Node forms the renderers accept but the generators do not produce:
   `Fragment`, `Text` with `props.text`, a non-array loop value. The Vue and
   React generators render them like the renderers.

## Acceptance

- Each case is added to the conformance suites first (failing), then passes
  for React, Vue 2 and Vue 3.
- lint, lint:type, test, check:publint, all E2E pass.

## ActiveForm

Aligning generated code with the renderers

## Dependencies

- **blocked by**: (none)
- **blocks**: (none)

## Notes

Deferred items of batch 1.
