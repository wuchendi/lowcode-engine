# 20261114-0117-dependency-security-alerts Resolve the open Dependabot security alerts

- **status**: closed
- **priority**: P2
- **owner**: (unassigned)
- **createdAt**: 2026-11-14 01:17

## Description

Open Dependabot alerts, all on transitive dependencies (state of the lockfile
on 2026-12-03):

- `swiper` 6.5.0 (critical): only through `@alifd/next` ->
  `@alifd/meet-react` -> `@alifd/meet-react-component-one`, i.e. the Fusion
  materials of the React designer and the React renderers. Goes away with
  task 20261203-1100-antd-materials.
- `glob` 13.0.7 (via `js-beautify` of engine-ext-vue) and `minimatch`
  10.2.6: check them against the current advisories and lift with pnpm
  `overrides` if still affected.
- `vue` 2 / `vue-template-compiler` (low / medium): Vue 2 is EOL, no
  patched 2.x release; dismiss with a reason.
- Gone since the alert list: `decode-uri-component` (no package left pulls
  it), `uuid` (14.0.3).

Acceptance: no open alert except the dismissed Vue 2 ones, verified by the
full suite and both designers' E2E.

## ActiveForm

Resolving the Dependabot security alerts

## Dependencies

- **blocked by**: (none)
- **blocks**: (none)

## Notes

Dependabot runs: security_update_not_possible / dependency_file_not_supported
(2026-11-13).

Closed 2026-12-04: swiper is gone with the Fusion materials. dompurify (via monaco-editor) is handled in 20261204-1910-engine-legacy-removal, glob / minimatch (via js-beautify) in 20261204-1910-package-consolidation; vue-template-compiler (via ant-design-vue 1) stays with the pinned Vue 2 materials.
