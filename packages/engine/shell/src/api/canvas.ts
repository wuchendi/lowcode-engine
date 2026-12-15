import type { IDesigner } from '@cdlab996/lowcode-designer'
import { ScrollTarget as InnerScrollTarget } from '@cdlab996/lowcode-designer'
import type {
  IPublicApiCanvas,
  IPublicModelActiveTracker,
  IPublicModelClipboard,
  IPublicModelDragon,
  IPublicModelDropLocation,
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
    return Boolean(
      (this[designerSymbol].project.simulator as any)?.liveEditing?.editing,
    )
  }

  get clipboard(): IPublicModelClipboard {
    return this[clipboardInstanceSymbol]
  }

  constructor(designer: IDesigner) {
    this[designerSymbol] = designer
    this[clipboardInstanceSymbol] = new ShellClipboard()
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
