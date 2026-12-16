import type { Asset } from '@cdlab996/lowcode-protocol'
import type { CSSProperties } from 'react'
import type {
  IPublicModelActiveTracker,
  IPublicModelClipboard,
  IPublicModelDragon,
  IPublicModelDropLocation,
  IPublicModelNode,
  IPublicModelScroller,
  IPublicModelScrollTarget,
} from '../model'
import type { IPublicTypeLocationData, IPublicTypeScrollable } from '../type'

/** The engine options of the same name are the defaults. */
export interface CanvasOptions {
  /** `default`, `mobile`, or a key of `deviceMapper` or of your own styles */
  device?: string
  deviceClassName?: string
  deviceStyle?: { canvas?: CSSProperties; viewport?: CSSProperties }
  /** The locale of the page, the one of the designer if not given */
  locale?: string
  designMode?: 'live' | 'design'
  /** Loaded into the canvas before the renderer */
  environment?: Asset
}

/**
 * canvas - canvas API
 * @since v1.1.0
 */
export interface IPublicApiCanvas {
  /** Of the canvas frame, while there is one; another one once it reloads */
  readonly window: Window | undefined

  readonly document: Document | undefined

  /** Renders the components and the page again. */
  rerender(): void

  /** Scrolls to a node that is out of view. */
  scrollToNode(node: IPublicModelNode): void

  /**
   * Changes some options, also before there is a canvas: `environment` has to
   * be set then.
   */
  setOptions(options: CanvasOptions): void

  /** Calls `listener` when the canvas is ready, now and after each reload. */
  onReady(listener: () => void): () => void

  /**
   * a Scroller is a controller that gives a view (IPublicTypeScrollable) the ability scrolling
   * to some cordination by api scrollTo.
   *
   * when a scroller is inited, will need to pass is a scrollable, which has a scrollTarget.
   * and when scrollTo(options: { left?: number; top?: number }) is called, scroller will
   * move scrollTarget`s top-left corner to (options.left, options.top) that passed in.
   * @since v1.1.0
   */
  createScroller(scrollable: IPublicTypeScrollable): IPublicModelScroller

  /**
   * this works with Scroller, refer to createScroller`s description
   * @since v1.1.0
   */
  createScrollTarget(shell: HTMLDivElement): IPublicModelScrollTarget

  /**
   * create a drop location for document, drop location describes a location in document
   * @since v1.1.0
   */
  createLocation(
    locationData: IPublicTypeLocationData,
  ): IPublicModelDropLocation

  /**
   * get dragon instance, you can use this to obtain draging related abilities and lifecycle hooks
   * @since v1.1.0
   */
  get dragon(): IPublicModelDragon | null

  /**
   * get activeTracker instance, which is a singleton running in engine.
   * it tracks document`s current focusing node/node[], and notify it`s subscribers that when
   * focusing node/node[] changed.
   * @since v1.1.0
   */
  get activeTracker(): IPublicModelActiveTracker | null

  /**
   * check if canvas is in liveEditing state
   * @since v1.1.0
   */
  get isInLiveEditing(): boolean

  /**
   * get clipboard instance
   *
   * @since v1.1.0
   */
  get clipboard(): IPublicModelClipboard
}
