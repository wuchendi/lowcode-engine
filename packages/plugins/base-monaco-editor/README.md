# @cdlab996/lowcode-plugin-base-monaco-editor

Monaco editor component of the LowCode Engine designer plugins, loaded on demand.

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

[MIT](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
