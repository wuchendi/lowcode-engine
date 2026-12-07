# @cdlab996/lowcode-tsconfig

Shared `tsconfig.json` presets of the workspace: one `base.json` and overlays
that only change what differs. Config only: raw JSON at the package root, no
build, private (not published).

```json
// package.json
{ "devDependencies": { "@cdlab996/lowcode-tsconfig": "workspace:*" } }
```

```json
// tsconfig.json
{
  "extends": "@cdlab996/lowcode-tsconfig/vue.json",
  "include": ["./src"]
}
```

Consumers keep their own `paths`, `include`, `exclude` and project-specific
options.

| Preset        | Used by                                                                                        | Changes vs `base.json`                                                                                                                |
| ------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `base.json`   | everything (directly or through a preset); directly: the root config, protocol, antd materials | —                                                                                                                                     |
| `engine.json` | engine packages, the React renderer, the other plugins                                         | `jsx: react-jsx`, `customConditions: ["source"]`, `types: ["node"]`, no `strictPropertyInitialization`, unchecked side-effect imports |
| `vue.json`    | Vue renderers (core, vue2, vue3), Vue materials                                                | `jsx: preserve`                                                                                                                       |
| `react.json`  | code-editor, code-generator and setters plugins, the designer app                              | `jsx: react` (classic), unchecked side-effect imports (styles)                                                                        |
| `node.json`   | code generator, create-lowcode, material builder, `e2e/`, root `tsconfig.node.json`            | `types: ["node"]`, `lib: ES2023` (plus DOM)                                                                                           |

The create-lowcode templates do not use it: generated projects stand alone.
