# @cdlab996/lowcode-plugin-project

Designer plugins for a project of the LowCode Engine, shared by the React and
the Vue designers of this repository: pages (with route paths), low-code
components, blocks, materials added by `assets.json` URL, the canvas locale,
save / export / import / reset / preview, and a logo.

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

- The project is saved in localStorage (`options.storage` for a backend:
  `load` / `save` / `clear`), with the packages of its materials and the
  materials it added.
- Project files carry their runtime: a Vue project cannot be imported into
  the React designer.
- `preview.html?page=<route>&locale=<locale>` (plus `previewQuery`) opens
  the current page; `@cdlab996/lowcode-plugin-project/runtime` has what a
  preview page needs (storage, `findPage`, `renderPreviewNav`) without the
  engine or antd.

## License

[MIT](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)
