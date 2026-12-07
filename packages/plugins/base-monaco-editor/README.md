# @cdlab996/lowcode-plugin-base-monaco-editor

Monaco editor component of the LowCode Engine designer plugins, loaded on demand.

## Install

```bash
pnpm add @cdlab996/lowcode-plugin-base-monaco-editor
```

Peer dependencies: `monaco-editor` (`^0.58.0`), `react` (`^19.3.1`).

## Exports

- `.`: `SingleMonacoEditorComponent` (also the default export; the diff
  editor is `SingleMonacoEditorComponent.MonacoDiffEditor`),
  `setMonacoLoader`, `getMonaco` and the `Monaco` / `MonacoLoader` types.
- `./helper`: the editor props types, `INITIAL_OPTIONS`, `useEditor`.
- `./index.css`: the editor styles (the module also injects them on import).

```tsx
import MonacoEditor from '@cdlab996/lowcode-plugin-base-monaco-editor'

export function JsonEditor(props: {
  code: string
  onChange: (code: string) => void
}) {
  return (
    <MonacoEditor
      language="json"
      value={props.code}
      onChange={props.onChange}
      height={300}
    />
  )
}
```

## Loading Monaco

The first editor loads Monaco with `import('monaco-editor')` (ESM; the app
bundles it and its workers, `monaco-editor` is a peer dependency). One Monaco
serves the page: the copies of this package (the app, the setters and plugin
bundles) share the loading promise on `window`. A page that bundles its own
Monaco module (only the languages it uses) or whose scripts cannot resolve
`monaco-editor` registers its loader once, before the first editor opens:

```ts
import { setMonacoLoader } from '@cdlab996/lowcode-plugin-base-monaco-editor'

setMonacoLoader(() => import('./monaco'))
```

The loader resolves once Monaco's styles are applied (a Vite dynamic import
does), so an editor is never created unstyled.

Part of [lowcode-engine](https://github.com/wuchendi/lowcode-engine).

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
