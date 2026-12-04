# 20261205-0630-upstream-residue No CDN defaults and no upstream identifiers

- **status**: pending
- **priority**: P2
- **owner**: (unassigned)
- **createdAt**: 2026-12-05 06:30

## Description

Follow-up candidates 1 and 2 of audit 20261204-1900.

1. `material-builder` defaults `assetsConfig.baseUrl` to
   `https://unpkg.com/{name}@{version}` (`src/build.ts`, `src/options.ts`):
   default to URLs relative to the generated `assets.json`, so a material
   works wherever its dist is served; a CDN stays possible through the
   option. The `create-lowcode` templates drop their `unpkg` field.
2. Upstream identifiers: the inject plugin filters URLs and packages by
   `@ali/` (`plugins/inject/src/utils.tsx`): use our scope /
   names, with tests; the datasource-pane plugin is named
   `com.alibaba.lowcode.datasource.pane`: give it a name in the style of the
   other plugins and update every reference; drop the upstream issue link in
   `plugins/essentials/src/set-doc-url.tsx` (describe the behaviour instead).

## Acceptance

- `git grep -niE 'unpkg|@ali/|alibaba' -- ':(glob)packages/**/src/**' ':(glob)packages/tools/create-lowcode/template/**' apps scripts`
  finds nothing (LICENSE files keep their notice).
- Material builder tests cover the relative default and an explicit
  `baseUrl`; a material build of a repository material still loads in the
  designer (E2E).
- lint, lint:type, test, check:publint, E2E pass.

## Dependencies

- **blocked by**: (none)
- **blocks**: (none)
