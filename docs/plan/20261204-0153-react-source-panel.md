# 20261204-0153-react-source-panel Source panel for the React designer

- **status**: completed
- **createdAt**: 2026-12-04 01:53
- **approvedAt**: 2026-12-04 02:00
- **relatedTask**: 20261204-0153-react-source-panel

## Context

`packages/plugins/vue-code-editor`: Monaco JS editor with Vue / vue-router
declarations, a CSS tab, a save action; parses the page code with acorn +
magic-string into `state`, `methods`, `lifeCycles`, `setup` bindings and
`meta.originCode`; inserts event handlers created by the designer. The
official React panel (`lowcode-plugins/plugin-code-editor`) parses a class
component with Babel (`@babel/standalone`, several MB) and is built on
Fusion. The React renderer runs `state`, `methods`, `lifeCycles` (class
lifecycle names) and `css` of the root schema; JSFunction values are plain
JavaScript (no JSX compile at runtime).

## Approach

One package, `@cdlab996/lowcode-plugin-code-editor` (renamed from
`vue-code-editor`, no alias), option `framework: 'react' | 'vue2' | 'vue3'`:

- Shared: pane, Monaco editor, CSS tab, save, designer event handler
  insertion hook, i18n.
- Per framework: default code, the code <-> schema conversion and the
  editor declarations. React: `export default class Page extends Component`
  with a `state = {...}` field, methods and React lifecycle methods
  (`componentDidMount`, `componentDidUpdate`, `componentWillUnmount`,
  `shouldComponentUpdate`, `componentDidCatch`, ...); acorn (no Babel), plain
  JavaScript (JSX is rejected with an error message, as the renderer cannot
  run it); React declarations for `this.state` / `this.setState`.
- New event handlers from the designer become class methods.
- React designer registers it; the binding dialogs already read `state` /
  `methods` of the current document.

## Steps

1. Rename the package and move the Vue specifics behind `framework` ->
   verify: the Vue unit tests and Vue E2E unchanged.
2. React conversion (parse, serialize, insert) with unit tests first ->
   verify: round trip of state / methods / lifecycles / css, JSX error.
3. Register in the React designer; E2E: edit state and a method, save,
   bind a button's onClick to the method, preview runs it.
4. Docs (README, AGENTS, architecture), changelog -> full checks.

## Risks

- Renaming breaks imports of `vue-code-editor` (accepted: product stage).
- Code that acorn parses but the renderer cannot run (e.g. class fields
  other than `state`): rejected with a message instead of saved.

## Alternatives

- A separate `react-code-editor` package: simpler to start, but copies the
  pane / editor / CSS / save code the cleanup just removed duplicates of.
- Port the official Babel-based panel: JSX in methods, but several MB of
  Babel in the designer and a Fusion rewrite.

## Progress

- Done: `packages/plugins/code-editor` (`@cdlab996/lowcode-plugin-code-editor`,
  plugin name `codeEditor`, option `framework`), `src/frameworks/{react,vue}.ts`
  behind one `Framework` interface; save errors shown in the panel. Both
  designers register it. Checks: lint, lint:type, 1275 unit tests, publint,
  49 E2E (`e2e/react/source.spec.ts`: state / method / lifecycle saved and run
  in the preview; JSX refused).
