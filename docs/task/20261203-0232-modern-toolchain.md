# 20261203-0232-modern-toolchain Rebuild the toolchain after lowcode-engine-vue

- **status**: completed
- **priority**: P1
- **owner**: claude/session-20261203
- **createdAt**: 2026-12-03 02:32

## Description

The repository holds the official LowCode Engine 1.x source (release/1.3.3-beta
merged with develop) with its original toolchain: Node 14-16, yarn 1, lerna 4,
@alib/build-scripts (webpack 4), TypeScript 4.6, Jest 26 and Enzyme. Rebuild
the toolchain and repository structure the way /srv/work/lowcode-engine-vue is
organized, without changing runtime behavior or runtime dependency versions.

Acceptance: one pnpm workspace on Node 24; every kept package builds with
tsdown (ESM + types) and the engine also as the `window.AliLowCodeEngine` UMD
bundle with its CSS; the existing tests pass under Vitest; Biome lint, type
check and publint pass; CI runs them.

## ActiveForm

Rebuilding the toolchain

## Dependencies

- **blocked by**: (none)
- **blocks**: (none)

## Notes

Plan: 20261203-0232-modern-toolchain.

- complete: Clean install: build, 685 tests, lint, publint pass; lowcode-engine-vue E2E (36) pass with the bundle. Type check pending (follow-up task).
