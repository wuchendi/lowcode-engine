import type {
  Asset,
  DataSourceRequestHandlers,
  ProjectUtil,
} from '@cdlab996/lowcode-protocol'

/** A node of a document, as a canvas sees it. */
export interface CanvasNode {
  readonly id: string
  /** Whether other nodes can be dropped into it. */
  readonly isContainer: boolean
  /** Whether it or one of its ancestors is locked. */
  readonly isLocked: boolean
  /** Whether its component wants no placeholder while it is empty. */
  readonly noPlaceholder: boolean
  /** The schema to render. */
  export(): object
  /** Listeners return their disposer. */
  onPropChange(listener: () => void): () => void
  onChildrenChange(listener: () => void): () => void
}

/** A document of the project, as a canvas sees it. */
export interface CanvasDocument {
  readonly id: string
  readonly fileName: string
  readonly root: CanvasNode | null
  getNode(id: string): CanvasNode | null
}

/**
 * Everything a canvas reads. Each member is read when it is used: inside
 * `CanvasHost.effect`, the effect runs again after a change of it.
 */
export interface CanvasState {
  readonly documents: CanvasDocument[]
  readonly currentDocument: CanvasDocument | null
  readonly designMode: 'design' | 'live'
  readonly device: string
  /** That of the pages. */
  readonly locale: string
  /** That of the texts the canvas itself shows. */
  readonly designerLocale: string
  readonly layout: CanvasLayout | undefined
  /** The global names of the libraries, by package. */
  readonly libraryMap: Record<string, string>
  /** What the component names of the schemas stand for. */
  readonly componentsMap: Record<string, unknown>
  /** The messages of the project, by locale. */
  readonly messages: Record<string, Record<string, string>>
  /** The `appHelper` option of the engine. */
  readonly appHelper: Record<string, unknown> | undefined
  /** The utils and constants of the project; no reactive state. */
  readonly utils: ProjectUtil[] | undefined
  readonly constants: Record<string, unknown> | undefined
  readonly requestHandlers: DataSourceRequestHandlers | undefined
}

/** The layout of the project around its pages. */
export interface CanvasLayout {
  componentName?: string
  props?: Record<string, unknown>
  [key: string]: unknown
}

/** What the designer offers a canvas. */
export interface CanvasHost {
  readonly state: CanvasState
  /**
   * Runs `fn` now and again after a change of the state it read, until the
   * canvas is gone or the returned function is called. The frame of a canvas
   * has a reactive system of its own, which does not follow the state.
   */
  effect(fn: () => void): () => void
  openDocument(id: string): void
  /** Reports the instances a node has on the canvas; `null` for none. */
  setInstances(docId: string, nodeId: string, instances: unknown[] | null): void
  /** Called once, by the simulator bundle. */
  connect(create: (host: CanvasHost) => CanvasRenderer): void
}

/** An instance of a node on the canvas; only the canvas knows its kind. */
export interface CanvasInstance<T = unknown> {
  docId: string
  nodeId: string
  instance: T
}

/** What the pointer does with the nodes it drags. */
export type DragState = 'move' | 'copy' | null

/** What a canvas offers the designer. */
export interface CanvasRenderer {
  /** The components of the canvas, by name. */
  readonly components: Record<string, unknown>
  /** Loads assets and builds the components anew. */
  load(assets: Asset): Promise<void>
  /** Waits for libraries that load themselves, and builds the components. */
  loadAsyncLibrary(
    libraries: Record<string, { library: string; async?: boolean }>,
  ): Promise<void>
  /** Shows the pages; once shown, does nothing. */
  render(): void
  /** Renders the pages anew, changed without node events (an undo). */
  rerender(): void
  getComponent(name: string): unknown
  /** The node of an instance or an element, or its closest one of an id. */
  getClosestNodeInstance(from: unknown, nodeId?: string): CanvasInstance | null
  findDOMNodes(instance: unknown): (Element | Text)[] | null
  getClientRects(element: Element | Text): DOMRect[]
  setDragging(state: DragState): void
  setNativeSelection(enabled: boolean): void
  dispose(): void
}

declare global {
  interface Window {
    /** Set by the designer in the frame of a canvas. */
    lowcodeCanvas?: CanvasHost
  }
}

/** Connects the simulator bundle of a frame to the designer. */
export function connectCanvas(
  create: (host: CanvasHost) => CanvasRenderer,
): void {
  const host = window.lowcodeCanvas
  if (!host) {
    throw new Error('A simulator bundle runs only in the canvas of a designer')
  }
  host.connect(create)
}
