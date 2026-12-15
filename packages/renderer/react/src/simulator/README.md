# React simulator renderer

The renderer that runs inside the simulator iframe and renders documents with the React renderer.

- `index.ts`: entry; connects the canvas to the designer (`@cdlab996/lowcode-shared/canvas`).
- `renderer.ts`: `SimulatorRendererContainer` and `DocumentInstance`, the renderer implementation.
