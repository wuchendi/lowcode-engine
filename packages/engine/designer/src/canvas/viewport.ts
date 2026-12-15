import { shallowRef } from '@vue/reactivity'
import type { Point } from '../designer'
import { ScrollTarget } from '../designer'
import type { IViewport } from '../simulator'
import { AutoFit } from '../simulator'

export default class Viewport implements IViewport {
  private readonly rect = shallowRef<DOMRect | undefined>()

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

  dispose() {
    this.resizeObserver?.disconnect()
  }

  touch() {
    if (this.viewportElement) {
      this.rect.value = this.bounds
    }
  }

  get height(): number {
    if (!this.rect.value) {
      return 600
    }
    return this.rect.value.height
  }

  set height(newHeight: number) {
    this._contentHeight.value = newHeight / this.scale
    if (this.viewportElement) {
      this.viewportElement.style.height = `${newHeight}px`
      this.touch()
    }
  }

  get width(): number {
    if (!this.rect.value) {
      return 1000
    }
    return this.rect.value.width
  }

  set width(newWidth: number) {
    this._contentWidth.value = newWidth / this.scale
    if (this.viewportElement) {
      this.viewportElement.style.width = `${newWidth}px`
      this.touch()
    }
  }

  private readonly _scale = shallowRef(1)

  /**
   * Scale ratio
   */
  get scale(): number {
    return this._scale.value
  }

  set scale(newScale: number) {
    if (isNaN(newScale) || newScale <= 0) {
      throw new Error(`invalid new scale "${newScale}"`)
    }

    this._scale.value = newScale
    this._contentWidth.value = this.width / this.scale
    this._contentHeight.value = this.height / this.scale
  }

  private readonly _contentWidth = shallowRef<number | AutoFit>(AutoFit)

  private readonly _contentHeight = shallowRef<number | AutoFit>(AutoFit)

  get contentHeight(): number | AutoFit {
    return this._contentHeight.value
  }

  set contentHeight(newContentHeight: number | AutoFit) {
    this._contentHeight.value = newContentHeight
  }

  get contentWidth(): number | AutoFit {
    return this._contentWidth.value
  }

  set contentWidth(val: number | AutoFit) {
    this._contentWidth.value = val
  }

  private readonly _scrollX = shallowRef(0)

  private readonly _scrollY = shallowRef(0)

  get scrollX() {
    return this._scrollX.value
  }

  get scrollY() {
    return this._scrollY.value
  }

  private _scrollTarget?: ScrollTarget

  /**
   * Scroll target
   */
  get scrollTarget(): ScrollTarget | undefined {
    return this._scrollTarget
  }

  private readonly _scrolling = shallowRef(false)

  get scrolling(): boolean {
    return this._scrolling.value
  }

  setScrollTarget(target: Window) {
    const scrollTarget = new ScrollTarget(target)
    this._scrollX.value = scrollTarget.left
    this._scrollY.value = scrollTarget.top

    let scrollTimer: any
    target.addEventListener('scroll', () => {
      this._scrollX.value = scrollTarget.left
      this._scrollY.value = scrollTarget.top
      this._scrolling.value = true
      if (scrollTimer) {
        clearTimeout(scrollTimer)
      }
      scrollTimer = setTimeout(() => {
        this._scrolling.value = false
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
