# 20261211-0734-project-context Keep and use the project utils and constants

- **status**: completed
- **createdAt**: 2026-12-11 07:34
- **approvedAt**: 2026-12-11 07:39
- **relatedTask**: 20261209-0203-project-context

## Context

The project schema holds `utils` (`{ name, type: 'npm' | 'function', content }`)
and `constants`, as the code generator reads them
(`tools/code-generator/src/project.ts`). The designer has no UI for them: they
come in with an imported project file.

1. **Loading drops them.** `plugins/project/src/plugins/init.ts` restores the
   pages (`openDocument`) and the messages (`setI18n`) of a saved or imported
   project. The inner project's `getSchema` spreads its `data`, so the next
   save writes only what was restored: `utils`, `constants`, `css`,
   `dataSource`, `config` and `meta` are lost. A preview saves first. The shell
   project has no API to set them (`setI18n`, `setConfig` only).
2. **The canvases do not read them from the project.**
   - Vue (`vue-core/src/simulator/simulator.ts`) reads `utils` and `constants`
     from the page schema (`document.export`), where they never are.
   - React (`react/src/simulator/renderer.ts`) passes `constants: {}` and the
     utils of the assets (`utilsMetadata`).
3. **The previews pass neither** (`apps/designer/src/preview/react.ts`,
   `vue.ts`): no `appHelper` on React, no `scope` on Vue, also for low-code
   components.
4. **Two readings of a util.** `vue-core/src/renderer/build-utils.ts` takes the
   library itself unless `destructuring` and `exportName` are set; the code
   generator imports `exportName` unless `destructuring === false`, and applies
   `subName`.

## Proposal

1. **Shell API**: `project.set(key, value)` and `project.get(key)` for the
   fields of the project schema, like the inner project's.
2. **Loading**: `init.ts` sets every field of the saved project except
   `componentsTree` and `componentsMap` (rebuilt from the documents);
   `i18n` keeps `setI18n`.
3. **One reading of utils**: `buildUtils(libraryMap, utils)` moves to the
   protocol package and follows the code generator: `exportName` of the
   library unless `destructuring === false`, then `subName`; a `JSFunction`
   is evaluated. `vue-core` uses it from there.
4. **Canvases**: Vue builds its scope from `host.project.get('utils' |
   'constants')`; React adds the project utils to the utils of its context
   (the router, `i18n` and the asset utils stay) and takes the project
   constants.
5. **Previews**: both build them from the saved schema and pass them to the
   page and to the low-code components (`appHelper` on React, `scope` on Vue).

6. **Remove the 1.x leftovers of this area**: the `utils` of the assets
   (`plugin-designer` `utilsMetadata`, the host's `utilsMetadata` prop,
   `getProjectUtils` and `UtilsMetadata` of `@cdlab996/lowcode-utils`, read
   by the React canvas only, in another shape, used by no material), the empty
   `getProjectUtils` of the React simulator and its `legaoBuiltins` util.
   Utils then come from the project schema and the engine's `appHelper`.

Tests first: the init plugin restores the fields; `buildUtils` reads utils
like the generator; each canvas shows a util and a constant; an E2E check on
the three runtimes imports a project with a util and a constant, sees them on
the canvas and in the preview, and finds them in the exported file.

## Risks

- **Restoring `config`**: a saved `config.layout` now reaches the canvas
  (`simulator.ts` reads it). Projects saved by this designer have none.
- **Util semantics on Vue**: a `npm` util with `exportName` and no
  `destructuring` gave the library, it now gives the export, as generated
  code does.
- **Evaluated functions** run in the designer's origin, like any expression of
  a project.
- **Local E2E**: the environment fails 11 unrelated checks (changelog
  pitfall); the new check is compared with the base build.

## Scope

About 9 source files in `shell`, `types`, `protocol`, `vue-core`, `react`,
`plugins/project` and `apps/designer`, plus tests. No dependency, no schema
change. Kept local, not pushed.

## Alternatives

- **`importSchema` in the init plugin**: loads and opens the documents at once,
  before the canvas is ready; the plugin opens them on renderer ready on
  purpose.
- **Keep the asset `utilsMetadata` only**: utils are per project in the code
  generator and the project file, not per material set.

## Annotations

- 2026-12-11: the user approved the plan with the removal of the 1.x leftovers (6). Commits stay local.
