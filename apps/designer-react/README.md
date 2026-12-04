# @cdlab996/lowcode-designer-react

The designer of the LowCode Engine with the React renderer: the engine, the
React simulator (`@cdlab996/lowcode-react-simulator-renderer`) on the canvas
and the antd 6 materials (`@cdlab996/lowcode-materials-antd`).

```bash
pnpm dev                              # from the repository root (needs nsl)
pnpm build:designer:react             # apps/designer-react/dist
pnpm -C apps/designer-react preview   # serves the build on port 5578
```

## Self-hosted runtime

The designer loads nothing from a CDN. The engine, React, antd, dayjs,
lodash are served from their packages under
`/runtime/vendor/`, Monaco under `/runtime/monaco/`, the setters under
`/runtime/engine-ext/`, the React simulator and renderer under
`/runtime/react/` and the antd materials under `/materials/antd/`. The
fonts, images and icons these reference on alicdn are kept in
`public/vendor` and their URLs are rewritten there (by file name).

## Pages

- `index.html`: the designer. Pages (with route paths), low-code
  components, blocks, materials added by `assets.json` URL, the canvas
  locale and the top bar actions (保存到本地, 导出, 导入, 重置, 预览) come from
  `@cdlab996/lowcode-plugin-project`, configured in `src/project.ts` (the
  sample: `/` and `/about`, with project messages); the source panel is
  `@cdlab996/lowcode-plugin-code-editor` (`framework: 'react'`).
- `preview.html`: renders the page of `?page=` of the saved project in the
  locale of `?locale=` with `@cdlab996/lowcode-react-renderer`
  (`window.AliLowCodeReactRenderer`), low-code components included, and
  links the other pages and locales.
- Not in this designer: code generation (the generator writes Vue projects).
