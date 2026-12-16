import type { CanvasController, IDesigner } from '@cdlab996/lowcode-designer'
import { ScrollTarget as InnerScrollTarget } from '@cdlab996/lowcode-designer'
import type { Disposables } from '@cdlab996/lowcode-shared'
import type {
  CanvasOptions,
  IPublicApiCanvas,
  IPublicModelActiveTracker,
  IPublicModelClipboard,
  IPublicModelDragon,
  IPublicModelDropLocation,
  IPublicModelNode,
  IPublicModelScroller,
  IPublicModelScrollTarget,
  IPublicTypeLocationData,
  IPublicTypeScrollable,
} from '@cdlab996/lowcode-types'
import {
  DropLocation,
  ActiveTracker as ShellActiveTracker,
  Clipboard as ShellClipboard,
  Dragon as ShellDragon,
} from '../model'
import { designerSymbol, nodeSymbol } from '../symbols'

const clipboardInstanceSymbol = Symbol('clipboardInstace')

export class Canvas implements IPublicApiCanvas {
  private readonly [designerSymbol]: IDesigner
  private readonly [clipboardInstanceSymbol]: IPublicModelClipboard

  private get controller() {
    return this[designerSymbol].project.simulator as CanvasController | null
  }

  get window() {
    return this.controller?.contentWindow
  }

  get document() {
    return this.controller?.contentDocument
  }

  get dragon(): IPublicModelDragon | null {
    return ShellDragon.create(this[designerSymbol].dragon)
  }

  get activeTracker(): IPublicModelActiveTracker | null {
    const activeTracker = new ShellActiveTracker(
      this[designerSymbol].activeTracker,
    )
    return activeTracker
  }

  get isInLiveEditing(): boolean {
    return Boolean(this.controller?.liveEditing.editing)
  }

  get clipboard(): IPublicModelClipboard {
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

  scrollToNode(node: IPublicModelNode) {
    this.controller?.scrollToNode((node as any)[nodeSymbol])
  }

  setOptions(options: CanvasOptions) {
    this[designerSymbol].canvasOptions.assign(options)
  }

  onReady(listener: () => void): () => void {
    const off = this[designerSymbol].project.onRendererReady(() => listener())
    return this.disposables?.add(off) ?? off
  }

  createScrollTarget(shell: HTMLDivElement): IPublicModelScrollTarget {
    return new InnerScrollTarget(shell)
  }

  createScroller(scrollable: IPublicTypeScrollable): IPublicModelScroller {
    return this[designerSymbol].createScroller(scrollable)
  }

  /**
   * Create an insertion location; consider moving this into dragon
   */
  createLocation(
    locationData: IPublicTypeLocationData,
  ): IPublicModelDropLocation {
    return new DropLocation(
      this[designerSymbol].createLocation({
        ...locationData,
        target: (locationData.target as any)[nodeSymbol],
      }),
    )
  }
}
