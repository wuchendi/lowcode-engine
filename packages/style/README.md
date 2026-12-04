# @cdlab996/lowcode-style

The shared Tailwind CSS entry of the designer UI. Private: not published,
used inside the workspace by the designer app and the code-editor,
components-pane and project plugins.

```json
// package.json
{ "devDependencies": { "@cdlab996/lowcode-style": "workspace:*" } }
```

Peer dependency: `tailwindcss` (`^4.3.5`). The only export is
`./tailwind.css`:

```css
/* the CSS entry of a package or app built with Tailwind */
@import "@cdlab996/lowcode-style/tailwind.css";
@source "./";
```

No preflight, prefix `tw` (`tw:flex`, `tw:text-brand`), colors from the
engine's CSS variables, sizes in px. Never used inside the canvas. antd's
runtime styles are not layered and win over utilities on the same element:
style antd components through props and tokens, and use utilities for
layout.
