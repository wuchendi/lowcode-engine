import {
  computed,
  makeObservable,
  observable,
  observableRef,
} from '@cdlab996/lowcode-editor-core'
import type { Point } from '../designer'
import { ScrollTarget } from '../designer'
import type { IViewport } from '../simulator'
import { AutoFit } from '../simulator'

export default class Viewport implements IViewport {
  private rect?: DOMRect

  private _bounds?: DOMRect

  get bounds(): DOMRect {
    if (this._bounds) {
      return this._bounds
    }
    this._bounds = this.viewportElement!.getBoundingClientRect()
    requestAnimationFrame(() => {
      this._bounds = undefined
    })
    return this._bounds
  }

  get contentBounds(): DOMRect {
    const { bounds, scale } = this
    return new DOMRect(0, 0, bounds.width / scale, bounds.height / scale)
  }

  private viewportElement?: HTMLElement

  private resizeObserver?: ResizeObserver

  constructor() {
    makeObservable<
      this,
      | 'rect'
      | '_scale'
      | '_contentWidth'
      | '_contentHeight'
      | '_scrollX'
      | '_scrollY'
      | '_scrolling'
    >(this, {
      rect: observableRef,
      height: computed,
      width: computed,
      _scale: observableRef,
      scale: computed,
      _contentWidth: observableRef,
      _contentHeight: observableRef,
      contentHeight: computed,
      contentWidth: computed,
      _scrollX: observableRef,
      _scrollY: observableRef,
      _scrolling: observable,
    })
  }

  mount(viewportElement: HTMLElement | null) {
    if (!viewportElement || this.viewportElement === viewportElement) {
      return
    }
    this.viewportElement = viewportElement
    this._bounds = undefined
    // Re-layout whenever the canvas container resizes (window resize, pane resizing)
    this.resizeObserver?.disconnect()
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => {
        this._bounds = undefined
        this.touch()
      })
      this.resizeObserver.observe(viewportElement)
    }
    this.touch()
  }

  touch() {
    if (this.viewportElement) {
      this.rect = this.bounds
    }
  }

  get height(): number {
    if (!this.rect) {
      return 600
    }
    return this.rect.height
  }

  set height(newHeight: number) {
    this._contentHeight = newHeight / this.scale
    if (this.viewportElement) {
      this.viewportElement.style.height = `${newHeight}px`
      this.touch()
    }
  }

  get width(): number {
    if (!this.rect) {
      return 1000
    }
    return this.rect.width
  }

  set width(newWidth: number) {
    this._contentWidth = newWidth / this.scale
    if (this.viewportElement) {
      this.viewportElement.style.width = `${newWidth}px`
      this.touch()
    }
  }

  private _scale = 1

  /**
   * Scale ratio
   */
  get scale(): number {
    return this._scale
  }

  set scale(newScale: number) {
    if (isNaN(newScale) || newScale <= 0) {
      throw new Error(`invalid new scale "${newScale}"`)
    }

    this._scale = newScale
    this._contentWidth = this.width / this.scale
    this._contentHeight = this.height / this.scale
  }

  private _contentWidth: number | AutoFit = AutoFit

  private _contentHeight: number | AutoFit = AutoFit

  get contentHeight(): number | AutoFit {
    return this._contentHeight
  }

  set contentHeight(newContentHeight: number | AutoFit) {
    this._contentHeight = newContentHeight
  }

  get contentWidth(): number | AutoFit {
    return this._contentWidth
  }

  set contentWidth(val: number | AutoFit) {
    this._contentWidth = val
  }

  private _scrollX = 0

  private _scrollY = 0

  get scrollX() {
    return this._scrollX
  }

  get scrollY() {
    return this._scrollY
  }

  private _scrollTarget?: ScrollTarget

  /**
   * Scroll target
   */
  get scrollTarget(): ScrollTarget | undefined {
    return this._scrollTarget
  }

  private _scrolling = false

  get scrolling(): boolean {
    return this._scrolling
  }

  setScrollTarget(target: Window) {
    const scrollTarget = new ScrollTarget(target)
    this._scrollX = scrollTarget.left
    this._scrollY = scrollTarget.top

    let scrollTimer: any
    target.addEventListener('scroll', () => {
      this._scrollX = scrollTarget.left
      this._scrollY = scrollTarget.top
      this._scrolling = true
      if (scrollTimer) {
        clearTimeout(scrollTimer)
      }
      scrollTimer = setTimeout(() => {
        this._scrolling = false
      }, 80)
    })
    this._scrollTarget = scrollTarget
  }

  toGlobalPoint(point: Point): Point {
    if (!this.viewportElement) {
      return point
    }

    const rect = this.bounds
    return {
      clientX: point.clientX * this.scale + rect.left,
      clientY: point.clientY * this.scale + rect.top,
    }
  }

  toLocalPoint(point: Point): Point {
    if (!this.viewportElement) {
      return point
    }

    const rect = this.bounds
    return {
      clientX: (point.clientX - rect.left) / this.scale,
      clientY: (point.clientY - rect.top) / this.scale,
    }
  }
}
