# React simulator renderer

The renderer that runs inside the simulator iframe and renders documents with the React renderer.

- `index.ts`: entry; exposes the renderer as `window.SimulatorRenderer` and disposes it on unload.
- `renderer.ts`: `SimulatorRendererContainer` and `DocumentInstance`, the renderer implementation.
- `host.ts`: access to the designer-side host (`window.LCSimulatorHost`).
