# 20261203-0320-fix-type-errors Fix the inherited type errors and type-check in CI

- **status**: completed
- **priority**: P2
- **owner**: claude/session-20261203
- **createdAt**: 2026-12-03 03:20

## Description

TypeScript 7 reports 377 type errors in the inherited sources (designer 136, editor-skeleton 85, shell 64, editor-core 32, plugin-outline-pane 20, engine 19, utils 12, workspace 7, plugin-designer 2); the old toolchain only stripped types. Fix them without changing behavior, add `pnpm lint:type` to CI and the release workflow, and resolve the 38 `noImplicitAnyLet` warnings. Remove `packages/designer/tests/bugs/misc.ts.bak` (a disabled test kept upstream).

## ActiveForm

Fixing the inherited type errors

## Dependencies

- **blocked by**: (none)
- **blocks**: (none)

## Notes

Found during 20261203-0232-modern-toolchain.

Casts kept where the object is the same at runtime but the types disagree:

- Internal nodes where public node types are declared: the designer's drag
  objects and near nodes (`host.ts` locate, `insertion.tsx`), the outline
  pane's `checkNesting` calls, `canClickNode` (its hook receives the node and
  the event as passed, DOM or React).
- `Dragon.boost` accepts `IDragObjectInput` (shell, data or internal-node drag
  objects) and reads it through `IPublicModelDragObject`.
- Event targets read as `Element` (`host.ts`, context menu).
- `DocumentView` reads `simulatorProps`, which the document model does not
  have (always undefined).
- `setting/utils.ts` reads the setter config as `any` (element, config or
  list).

- complete: 0 type errors, lint:type in CI
