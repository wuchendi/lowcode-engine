# 20261204-0047-redundancy-cleanup Remove deprecated APIs, compatibility branches and duplicated code

- **status**: completed
- **createdAt**: 2026-12-04 00:47
- **approvedAt**: 2026-12-04 00:47
- **relatedTask**: 20261204-0047-redundancy-cleanup

## Context

Audit of 2026-12-04 (duplicated functionality and redundant code): about 160
`@deprecated` members in the engine, a deprecated copy of 18 type guards in
`@cdlab996/lowcode-types` still used by datasource-pane / datasource-engine,
compatibility branches for old engines (components-pane), old URL flags and
plugin signatures (inject), legacy platform data (React renderer `@LEGACY`,
Lego block templates, `compatibleLegaoSchema`, Vision `isFromVC`), docs for
old versions; setters registered three times (engine inner plugin, both
apps), seven copies of the vite page-globals plugin and two mostly equal
designer vite configs, app wrappers around official plugins that assume the
first page, dead and duplicated components in datasource-pane, and the
engine cabins (`common.*Cabin`) leaking internals next to the public API.

## Approach

Breaking changes are accepted (product-development stage). In batches, each
checked by lint, lint:type, unit tests, publint, both designers' E2E:

1. Deprecated and compatibility: delete every `@deprecated` member and its
   implementation (shell, designer, types, utils), migrating in-repo callers;
   delete `types/src/deprecated`; remove the legacy branches named above;
   delete `docs/migration.md` and `docs/history.md` and the README
   background on old repositories.
2. Duplicates: engine-ext exports one `setters` map and a plugin registering
   the setters and the binding dialogs; the engine inner setter registry and
   the app copies go. schema / datasource-pane / components-pane edit the
   current document and take their titles as options; the app wrappers go.
   datasource-pane: delete the class-name setter copies and the dead props,
   one import / export code editor. Duplicated utilities: one `isObject`
   (utils), the orphan `check-types/is-object.ts` goes.
3. Build: `scripts/vite/` (shared, plain ESM) with the page-globals plugin
   and the designer runtime helpers; the build configs import it.
4. Cabins: public APIs for `Title`, `Tip`, `globalLocale`, the popup and the
   setter field helpers plugins use; `common.*Cabin` removed.

## Steps

1. Batch 1 -> verify: full checks, no `@deprecated` in the engine, no import
   of a removed member.
2. Batch 2 -> verify: full checks; one registration of setters.
3. Batch 3 -> verify: full checks, designer builds identical in behavior.
4. Batch 4 -> verify: full checks; no `Cabin` in the sources.

## Risks

- Removing public engine members breaks third-party plugins (accepted).
- Dynamic or string access to removed members is not found by the type
  check: grep for each removed name, run the E2E checks.

## Progress

- Batches 1 and 4 done: no `@deprecated` member left in the sources and no
  `Cabin`. `commonUI` gained `createSettingFieldView` and `PopupContext`,
  `common.utils` the locale functions; `setters.createSetterContent` stays
  public (mixed setter). Also removed with their deprecated fields: Vision
  transducers and `prototype`, advanced `autoruns` / `initials` / `filters` /
  `isTopFixed`, node addons, the legacy `componentList` assets protocol,
  `compatStage` (numeric stages), `getSuitableInsertion` /
  `getSuitablePlace`. components-pane takes the plugin context as a prop and
  carries its own i18n title (no `./pane` entry; the Vue app registers the
  plugin). Checks: lint, lint:type, 1270 unit tests, publint, 47 E2E.
- Batch 2 done: engine-ext exports `setters` and `plugin` (setters and
  binding dialogs; the engine no longer registers setters, no
  `disableDefaultSetters`); the schema and data source plugins edit the
  current document (the Vue app's wrappers, `documentProject` and the
  `./pane` / `./editor` / `./locale` entries go); datasource-pane: class-name
  setter copies, `exportPlugins` / `formComponents` / `defaultSchema` and the
  second import editor removed; one `isObject` / `isPlainObject` from utils in
  the plugins.
- Batch 3 done: `scripts/vite/globals.ts` (page globals plugin) used by the
  engine, React renderer, React simulator and engine-ext builds;
  `scripts/vite/designer.ts` (runtime files, CDN localization, dev reload)
  used by both designers. material-builder keeps its own copy (published).
  Final checks: lint, lint:type, 1267 unit tests, publint, 47 E2E.
