import type { CanvasRenderer } from '@cdlab996/lowcode-shared/canvas'

/** A canvas that shows nothing. */
export function getMockRenderer(members: Partial<CanvasRenderer> = {}) {
  return {
    components: {},
    load: vi.fn(async () => {}),
    loadAsyncLibrary: vi.fn(async () => {}),
    render: vi.fn(),
    rerender: vi.fn(),
    getComponent: vi.fn(() => null),
    getClosestNodeInstance: vi.fn(() => null),
    findDOMNodes: vi.fn(() => null),
    getClientRects: vi.fn(() => []),
    setDragging: vi.fn(),
    setNativeSelection: vi.fn(),
    dispose: vi.fn(),
    ...members,
  }
}
