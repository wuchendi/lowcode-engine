# 20261204-1910-engine-legacy-removal Remove the inherited engine layers and upstream residue

- **status**: completed
- **priority**: P1
- **owner**: (unassigned)
- **createdAt**: 2026-12-04 19:10

## Description

Audit 20261204-1900 P1-2, P2-2, P2-3, P2-4, P2-7 (strict plugins).

1. Delete: the workspace package and every `workspaceMode` branch of the
   shell; the vision layer; transducer `legacyIssues`; `config.dep`; the
   inject plugin's old API path; the Rax adapter and workarounds; the
   module-level setter registry of editor-core; the Monaco `MonacoEnvironment`
   / `define.amd` hacks.
2. React 19: rewrite the two `UNSAFE_` lifecycles; remove `static propTypes`,
   the propTypes metadata inference, `prop-types` and `react-is`.
3. Upstream residue: bundle the icon font, images and Monaco (ESM through
   Vite, no `@monaco-editor/loader`, no CDN defaults) in their packages;
   remove the alicdn rewrite of `scripts/vite/designer.ts`, `public/vendor`
   and dead `lowcode-engine.cn` links.
4. Rename `window.AliLowCodeEngine` -> `LowCodeEngine`,
   `AliLowCodeEngineExt` -> `LowCodeEngineExt`, storage key
   `ali-lowcode-config` -> `lowcode-config`.
5. Drop `ignoreWorkspaceCycles`; enable Biome import sorting in the engine.
6. Strict mode for base-monaco-editor, components-pane, datasource-pane,
   schema, inject (was 20261203-1000-plugins-strict).
7. Replace `ric-shim`, `store`, `events`, `strict-event-emitter-types`,
   `debug`, `power-di` with native code; upgrade monaco's `dompurify`
   with Monaco (was part of 20261114-0117-dependency-security-alerts).

## Acceptance

- `git grep -iE 'vision|legacy|rax|workspaceMode|alicdn|lowcode-engine\.cn|AliLowCode'`
  over `packages/*/*/src apps/*/src scripts` finds nothing.
- No package cycles; `pnpm audit` has no high finding.
- lint, lint:type, test, test:e2e pass.

## ActiveForm

Removing inherited engine layers

## Dependencies

- **blocked by**: (none)
- **blocks**: 20261204-1910-package-consolidation, 20261204-1910-test-overhaul

## Notes

Audit 20261204-1900.

Completed 2026-12-04 (commit `refactor!: remove the inherited engine layers
and upstream residue`). Decision: the propType checks of the React renderer
and of engine commands were deleted, not reimplemented (the renderer check
was a no-op, command arguments come from typed callers). Left as is: the
`viewName` parameter of Editor / Designer. Deferred, out of this task: the
vant2 / vant4 material CSS still references alicdn icon fonts.
