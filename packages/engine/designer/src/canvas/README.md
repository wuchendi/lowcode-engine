# Canvas (designer side)

Shows the document in an iframe with the renderer of a framework, and lets
the designer select, drag and edit what it shows.

- `controller.ts`: `CanvasController`, the canvas to the rest of the
  designer. It holds the options, mounts and replaces the frames, and
  delegates to the modules below.
- `options.ts`: the options (device, design mode, libraries, simulator URL).
- `resources.ts`: the libraries and the assets a frame is written with.
- `frame.ts`: one iframe, its document and the renderer connected to it.
- `canvas-host.ts`: what the renderer gets of the designer (`CanvasHost` of
  `@cdlab996/lowcode-shared/canvas`).
- `instances.ts`: the component instances of the nodes, their DOM and rects.
- `events.ts`: selecting, hovering, text editing and the context menu.
- `drop.ts`: where a dragged object goes.
- `canvas-view.tsx`: `CanvasView`, the React view with the iframe.
- `bem-tools/`: the overlays; `live-editing/`: the editing of texts in place.
