# @cdlab996/lowcode-plugin-project

Designer plugins for a project of the LowCode Engine, used by the designer
of this repository for every runtime: pages (with route paths), low-code
components, blocks, materials added by `assets.json` URL, the canvas locale,
save / export / import / reset / preview, and a logo.

## Install

```bash
pnpm add @cdlab996/lowcode-plugin-project
```

Peer dependencies: `@ant-design/icons` (`^6.3.4`), `antd` (`^6.7.2`),
`react` (`^19.3.1`), `@cdlab996/lowcode-engine`, `@cdlab996/lowcode-types`.
Styles are injected on import (also exported as `./index.css`).

## Usage

```ts
import { plugins } from '@cdlab996/lowcode-engine'
import { createProjectPlugins } from '@cdlab996/lowcode-plugin-project'

const project = createProjectPlugins({
  runtime: 'react', // 'vue2' | 'vue3': storage keys and project files per runtime
  assets, // the designer's materials
  sample: { roots: [samplePage], i18n: sampleMessages },
  logo: { src: '/logo.svg' },
})
await plugins.register(project.init)
await plugins.register(project.pages)
// ... lowCodeComponents, blocks, materials, canvasLocale, actions
```

`createProjectPlugins(options)` returns the plugins to register in this
order: `init` first, then `logo` (when `options.logo` is set), `pages`,
`lowCodeComponents`, `blocks`, `materials`, `canvasLocale`, `actions`; plus
the `storage` in use and `save()`. Options: `runtime`, `assets`, `sample`,
`logo?`, `previewQuery?`, `storage?` (`src/options.ts`).

- The project is saved in localStorage (`options.storage` for a backend:
  `load` / `save` / `clear`), with the packages of its materials and the
  materials it added.
- Project files carry their runtime: a Vue project cannot be imported into
  the React runtime.
- `preview.html?page=<route>&locale=<locale>` (plus `previewQuery`) opens
  the current page; `@cdlab996/lowcode-plugin-project/runtime` has what a
  preview page needs (storage, `findPage`, `renderPreviewNav`) without the
  engine or antd.

## License

[MIT](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
