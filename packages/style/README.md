# @cdlab996/lowcode-style

The shared Tailwind CSS entry of the designer UI (private).

```css
/* the CSS entry of a package or app built with Tailwind */
@import "@cdlab996/lowcode-style/tailwind.css";
@source "./";
```

No preflight, prefix `tw` (`tw:flex`, `tw:text-brand`), colors from the
engine's CSS variables. Never used inside the canvas. antd's runtime styles
are not layered and win over utilities on the same element: style antd
components through props and tokens, and use utilities for layout.
