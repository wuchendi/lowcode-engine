# 20261204-0300-react-designer-parity Bring the React designer to the features of the Vue designer

- **status**: completed
- **createdAt**: 2026-12-04 03:00
- **approvedAt**: 2026-12-04 03:05
- **relatedTask**: 20261204-0300-react-designer-parity

## Context

Vue designer plugins (`apps/designer-vue/src/plugins`, ~950 lines, and
`src/utils`, ~430): logo, pages, low-code components, blocks, materials,
canvas locale, actions (save / import / export / reset / preview, Vue
version switch), project storage per Vue version; plus registered packages
inject, set-doc-url, directive-loading (Vue only), code-generator (Vue
projects only). React designer: components, data source, source, schema,
set-ref-prop, simulator size, undo / redo, zh-en, manual, save / reset /
preview of one page in localStorage. Only the Vue version switch,
directive-loading and the Vue code generator are Vue-specific.

## Approach

1. New package `@cdlab996/lowcode-plugin-project` (designer plugins over
   the engine's public API): project storage (key prefix and file format as
   options), pages, low-code components, blocks, materials, canvas locale,
   import / export / save / reset actions, logo widget. The Vue designer
   uses it (its copies deleted), the React designer registers it.
2. React designer: register it plus inject and set-doc-url; the preview
   renders the page of the route (hash path) and the project's low-code
   components; sample project with two pages.
3. Not in scope: React code generation (needs a React project generator,
   separate task), Vue version switch, directive-loading.

## Steps

1. Extract the package from the Vue designer -> verify: Vue unit tests and
   Vue E2E unchanged.
2. React designer registers it; preview by route -> verify: React E2E for
   pages (add, switch, route in preview), blocks, materials (add a URL),
   import / export, low-code component used on a page.
3. Docs, changelog -> full checks.

## Risks

- Low-code components in the React simulator and preview: check the React
  renderer's support first; drop them from scope if it lacks it.
- Project files: React and Vue projects get different formats so one cannot
  be imported into the other.

## Progress

- Done: `packages/plugins/project` (`@cdlab996/lowcode-plugin-project`,
  `createProjectPlugins`; `./runtime` for previews), moved from the Vue
  designer with its tests; project files `lowcode-engine-project` with a
  `runtime` field. Both designers configure it in `src/project.ts`; the React
  designer also registers inject and set-doc-url, has a two-page sample with
  project messages, and its preview renders the page / locale of the URL and
  low-code components. Fixed in the React simulator: routes of route-like file
  names (`/`, `/about`) all matched the first page. Checks: lint, lint:type,
  1276 unit tests, publint, 54 E2E (`e2e/react/project.spec.ts`: pages and
  canvas locale, low-code component, block, material, export / import).
- Left: React code generation (task 20261204-0330-react-codegen).
