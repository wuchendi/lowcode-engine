# 20261203-1100-react-antd-roadmap React 18, Ant Design 6, React 19

- **status**: completed
- **createdAt**: 2026-12-03 11:00
- **approvedAt**: 2026-12-03 11:00
- **relatedTask**: 20261203-0320-react-18, 20261203-1100-designer-ui-antd,
  20261203-1100-antd-materials, 20261203-1100-react-19,
  20261203-1030-tailwind

## Context

The designers run on React 16 with Fusion (`@alifd/next` 1.27, no newer
line, unmaintained). Fusion is used three ways: the designer UI (engine,
setters, plugins, app shells: about 80 files; Button, Icon, Input, Message,
Select, Dialog, Balloon, NumberPicker the most), the `window.Next` page
global the engine bundle and the plugins read, and the React designer's
materials (`@alilc/lowcode-materials`, Fusion components rendered on the
user's page).

React 19 removes `findDOMNode`, the legacy root API, `defaultProps` on
function components and the UMD builds. Our code uses `findDOMNode` in 11
files and the legacy root API in the engine mount, the React simulator and
the previews; those can change. Fusion's `lib` calls `findDOMNode` in 43
files (overlays, balloons, dropdowns), which cannot: Fusion holds the
designers on React 18 at most.

Ant Design 6 (6.7.2) needs React 18+, supports React 19, ships a UMD build
(`window.antd`), and puts its styles in CSS variables and an optional cascade
layer, which fits the Tailwind direction (task 20261203-1030-tailwind).
mobx-react 9 supports React 16.8-19 on mobx 6.

The official `feat/runtime-2.0` branch (last commit 2024-08-21, `tmp/`) was
compared: its engine entry and React simulator are empty and its designer is
an early sketch, so it is not a base. Worth taking later: its React runtime
(`renderer-core`, `react-renderer`, `renderer-router`: hooks, `createApp`,
code sandbox, package manager, routes; React 18) as a runtime renderer next
to the canvas one, and its protocol types for projects, routes and pages.
Its VS Code style platform layer (`engine-core`) duplicates what the engine
has. Its signals on `@vue/reactivity` instead of mobx need their own
evaluation.

## Approach

1. React 18, with our code ready for 19 (task 20261203-0320-react-18):
   refs instead of `findDOMNode`, `createRoot`, no function-component
   `defaultProps`, mobx-react 9, tests off `react-test-renderer`.
2. Designer UI from Fusion to antd 6, together with Tailwind (tasks
   20261203-1100-designer-ui-antd, 20261203-1030-tailwind): component by
   component with both libraries loaded, then `window.antd` replaces
   `window.Next` and Fusion leaves the designers.
3. antd 6 materials for the React designer (task
   20261203-1100-antd-materials), generated from the antd docs like the Vue
   materials; `@alilc/lowcode-materials` and the Fusion `ConfigProvider` go.
4. React 19 (task 20261203-1100-react-19), building the `React` /
   `ReactDOM` globals from the packages.

Steps 2 and 3 only depend on step 1 and can run in parallel. Later, outside
this plan: the runtime renderer from `feat/runtime-2.0` (on React 18+), and
the mobx -> signals evaluation.

## Steps

1. React 18 -> verify: build, lint, lint:type, tests, both designers' E2E,
   no deprecation warnings from our code under StrictMode.
2. Designer UI on antd 6 -> verify: per component, E2E of both designers;
   at the end no `@alifd/next` import outside the Fusion materials.
3. antd 6 materials -> verify: meta tests against antd, snippet render E2E,
   React designer E2E; no `@alilc` package in the lockfile.
4. React 19 -> verify: build, lint, lint:type, tests, both designers' E2E.

## Progress

- Step 1 (React 18): done, plan 20261203-1130-react-18.
- Step 2 (designer UI on antd 6 and Tailwind): done, plan
  20261203-1300-designer-ui-antd.
- Step 3 (antd 6 materials): done (task 20261203-1100-antd-materials):
  `@cdlab996/lowcode-materials-antd` (102 components, metas generated from
  the antd 6.7.2 docs, names type-checked against antd), the React designer
  on it, the React renderers without Fusion's `ConfigProvider`; no
  `@alifd/*` or `@alilc/*` package left in the lockfile.
- Step 4 (React 19): done in plan 20261204-1300-deps-latest (batch 2).

## Risks

- antd's overlays, focus handling and styles differ from Fusion's: the
  settings pane and setters need visual checks beyond the E2E assertions.
- `window.Next` -> `window.antd` breaks third-party plugins written for
  Fusion (accepted: product-development stage, no compatibility shims).
- antd 6's CSS-in-JS adds runtime style injection on the designer page;
  measure the designer load time before and after step 2.
