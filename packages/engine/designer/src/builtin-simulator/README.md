# Built-in simulator (host side)

The designer-side host of the canvas simulator. It creates the simulator iframe, loads the renderer into it and bridges the designer and the renderer (selection, hovering, drag-and-drop, live text editing, viewport and device styles).

- `host.ts`: `BuiltinSimulatorHost`, the host model.
- `host-view.tsx`: `BuiltinSimulatorHostView`, the React view that mounts the iframe.
- `canvas-host.ts`: what the renderer in the iframe gets of the designer (`CanvasHost` of `@cdlab996/lowcode-shared/canvas`).
