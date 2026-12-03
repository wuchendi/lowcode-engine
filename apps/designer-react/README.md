# @cdlab996/lowcode-designer-react

The designer of the LowCode Engine with the React renderer: the engine, the
React simulator (`@cdlab996/lowcode-react-simulator-renderer`) on the canvas
and the Fusion materials (`@alilc/lowcode-materials`).

```bash
pnpm dev --app react                  # from the repository root (needs nsl)
pnpm build:designer:react             # apps/designer-react/dist
pnpm -C apps/designer-react preview   # serves the build on port 5578
```

## Self-hosted runtime

The designer loads nothing from a CDN. The engine, React, Fusion (with the
lowcode theme), lodash and moment are served from their packages under
`/runtime/vendor/`, Monaco under `/runtime/monaco/`, the setters under
`/runtime/engine-ext/`, the React simulator and renderer under
`/runtime/react/` and the Fusion materials under `/materials/fusion/`. The
fonts, images and icons these reference on alicdn or aliyuncs are kept in
`public/vendor` and their URLs are rewritten there (by file name). The two
sample videos of the Fusion video snippets are not kept.

## Pages

- `index.html`: the designer. The page is saved in `localStorage`
  (保存到本地) and restored on load; 重置 restores the sample page.
- `preview.html`: renders the saved page with
  `@cdlab996/lowcode-react-renderer` (`window.AliLowCodeReactRenderer`).
