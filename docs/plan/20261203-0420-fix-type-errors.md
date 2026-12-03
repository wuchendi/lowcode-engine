# 20261203-0420-fix-type-errors Fix the inherited type errors and type-check in CI

- **status**: completed
- **createdAt**: 2026-12-03 04:20
- **approvedAt**: 2026-12-03 04:30
- **relatedTask**: 20261203-0320-fix-type-errors

## Context

`tsc --noEmit` over every package's `src` (tests are not included) reports 378
unique errors: designer 136, editor-skeleton 85, shell 64, editor-core 32,
plugin-outline-pane 20, engine 19 (one is `Object.hasOwn` in
`vite.config.ts`), utils 12, workspace 7, plugin-designer 2. Biome reports 38
`noImplicitAnyLet` warnings. The official repository never type-checked
(Babel stripped types), so the errors accumulated upstream.

Root causes found:

1. `packages/designer/src/designer/setting/setting-field.ts` declares
   `export type ISettingField = typeof SettingField` (the class constructor,
   not the instance). Upstream `develop` commit `dc98670c3` replaced the
   `ISettingField` interface with it. Changing it to the instance type
   (`= SettingField`) removes 121 errors at once, leaving 257.
2. `noImplicitAny: false` (shared preset, same as lowcode-engine-vue) types
   `const a = []` as `never[]` (path.ts, intl, css-helper, ...). Turning
   `noImplicitAny` on instead adds 37 implicit-any parameters and 12 index
   errors, so the arrays get explicit element types.
3. Internal vs public model types mixed at call sites (`INode` /
   `IPublicModelNode`, `Editor` / `IEditor` / `IPublicModelEditor`,
   `IPublicModelDragObject`), nullable values used without a check
   (TS18047 / TS18048 / TS2531, 29), React `MouseEvent` vs DOM
   `MouseEvent`, `Record` value types too narrow.
4. The remaining errors are spread over about 90 files, the largest being
   `builtin-simulator/host.ts` (24), `designer/dragon.ts` (15),
   `live-editing.ts` (11), `editor-core/editor.ts` (9).

## Approach

Type-only changes; runtime behavior stays the same.

- Fix declarations where a declaration is wrong (`ISettingField`, interfaces
  in `@cdlab996/lowcode-types` that miss members the implementations and
  callers already use), not each call site.
- At call sites: explicit element types for empty arrays, annotations for the
  38 `let` warnings, narrowing where the code already guards, `!` only where
  the value is set by construction, conversions between internal and shell
  models through the existing helpers or a typed cast where the object is the
  same at runtime.
- No `@ts-ignore` / `@ts-expect-error` and no `any` widening of public types.
  If a handful of errors can only be fixed by changing behavior, they get a
  narrow cast with the reason in the task notes rather than a code change.
- `vite.config.ts` moves out of the engine's package `tsconfig.json` into a
  Node-typed config (the engine build config runs on Node, not in the
  browser), which fixes `Object.hasOwn` without widening `lib` for `src`.
- Remove `packages/designer/tests/bugs/misc.ts.bak`.
- CI: `pnpm lint:type` in `ci.yml` and `release.yml`, replacing the comments
  that left it out.

## Steps

1. `ISettingField` and the shared declarations in `types` / `designer`
   -> verify: error count per package drops, tests pass.
2. designer, then editor-core, utils, editor-skeleton, shell, workspace,
   plugin-*, engine -> verify: `pnpm -r lint:type` reaches 0.
3. The 38 lint warnings -> verify: `pnpm lint` with no warnings.
4. CI and release workflows, `misc.ts.bak`, docs (AGENTS.md / CONTRIBUTING.md
   mention of the type check, changelog) -> verify: workflow files reviewed.
5. Full check from a clean install: build, `pnpm lint`, `pnpm lint:type`,
   `pnpm test`, publint, and the engine bundle swapped into the
   lowcode-engine-vue designer build with its 36 E2E checks.

## Risks

- A wrong cast hides a real bug instead of fixing it; casts are kept rare and
  listed in the task notes.
- Changing an interface in `@cdlab996/lowcode-types` changes the published
  declarations; only additions of members that the implementation already has,
  or corrections to match it.
- Tests are not type-checked; adding them is out of scope.
