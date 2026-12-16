import type { CanvasController, IDesigner } from '@cdlab996/lowcode-designer'
import { ScrollTarget as InnerScrollTarget } from '@cdlab996/lowcode-designer'
import type { Disposables } from '@cdlab996/lowcode-shared'
import type {
  CanvasOptions,
  DocumentNode,
  LocationData,
  NodeClipboard,
  ActiveTracker as PublicActiveTracker,
  Canvas as PublicCanvas,
  Dragon as PublicDragon,
  DropLocation as PublicDropLocation,
  ScrollTarget as PublicScrollTarget,
  Scrollable,
  Scroller,
} from '@cdlab996/lowcode-types'
import {
  DropLocation,
  ActiveTracker as ShellActiveTracker,
  Clipboard as ShellClipboard,
  Dragon as ShellDragon,
} from '../model'
import { designerSymbol, nodeSymbol } from '../symbols'

const clipboardInstanceSymbol = Symbol('clipboardInstace')

export class Canvas implements PublicCanvas {
  private readonly [designerSymbol]: IDesigner
  private readonly [clipboardInstanceSymbol]: NodeClipboard

  private get controller() {
    return this[designerSymbol].project.simulator as CanvasController | null
  }

  get window() {
    return this.controller?.contentWindow
  }

  get document() {
    return this.controller?.contentDocument
  }

  get dragon(): PublicDragon | null {
    return ShellDragon.create(this[designerSymbol].dragon)
  }

  get activeTracker(): PublicActiveTracker | null {
    const activeTracker = new ShellActiveTracker(
      this[designerSymbol].activeTracker,
    )
    return activeTracker
  }

  get isInLiveEditing(): boolean {
    return Boolean(this.controller?.liveEditing.editing)
  }

  get clipboard(): NodeClipboard {
    return this[clipboardInstanceSymbol]
  }

  constructor(
    designer: IDesigner,
    private readonly disposables?: Disposables,
  ) {
    this[designerSymbol] = designer
    this[clipboardInstanceSymbol] = new ShellClipboard()
  }

  rerender() {
    this.controller?.rerender()
  }

  scrollToNode(node: DocumentNode) {
    this.controller?.scrollToNode((node as any)[nodeSymbol])
  }

  setOptions(options: CanvasOptions) {
    this[designerSymbol].canvasOptions.assign(options)
  }

  onReady(listener: () => void): () => void {
    const off = this[designerSymbol].project.onRendererReady(() => listener())
    return this.disposables?.add(off) ?? off
  }

  createScrollTarget(shell: HTMLDivElement): PublicScrollTarget {
    return new InnerScrollTarget(shell)
  }

  createScroller(scrollable: Scrollable): Scroller {
    return this[designerSymbol].createScroller(scrollable)
  }

  /**
   * Create an insertion location; consider moving this into dragon
   */
  createLocation(locationData: LocationData): PublicDropLocation {
    return new DropLocation(
      this[designerSymbol].createLocation({
        ...locationData,
        target: (locationData.target as any)[nodeSymbol],
      }),
    )
  }
}
