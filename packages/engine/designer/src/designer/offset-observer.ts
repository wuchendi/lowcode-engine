import { cancelIdle, requestIdle, uniqueId } from '@cdlab996/lowcode-utils'
import { shallowRef } from '@vue/reactivity'
import type { INode } from '../document'
import type { INodeSelector, IViewport } from '../simulator'

export class OffsetObserver {
  readonly id = uniqueId('oobx')

  private lastOffsetLeft?: number

  private lastOffsetTop?: number

  private lastOffsetHeight?: number

  private lastOffsetWidth?: number

  /** The unscaled rect of the instance, replaced as a whole */
  private readonly rect = shallowRef({
    height: 0,
    width: 0,
    left: 0,
    top: 0,
    right: 0,
    bottom: 0,
  })

  get height() {
    return this.isRoot
      ? this.viewport?.height
      : this.rect.value.height * this.scale
  }

  get width() {
    return this.isRoot
      ? this.viewport?.width
      : this.rect.value.width * this.scale
  }

  get top() {
    return this.isRoot ? 0 : this.rect.value.top * this.scale
  }

  get left() {
    return this.isRoot ? 0 : this.rect.value.left * this.scale
  }

  get bottom() {
    return this.isRoot
      ? this.viewport?.height
      : this.rect.value.bottom * this.scale
  }

  get right() {
    return this.isRoot
      ? this.viewport?.width
      : this.rect.value.right * this.scale
  }

  private readonly _hasOffset = shallowRef(false)

  get hasOffset() {
    return this._hasOffset.value
  }

  get offsetLeft() {
    if (this.isRoot) {
      return (this.viewport?.scrollX || 0) * this.scale
    }
    if (!this.viewport?.scrolling || this.lastOffsetLeft == null) {
      this.lastOffsetLeft =
        this.left + (this.viewport?.scrollX || 0) * this.scale
    }
    return this.lastOffsetLeft
  }

  get offsetTop() {
    if (this.isRoot) {
      return (this.viewport?.scrollY || 0) * this.scale
    }
    if (!this.viewport?.scrolling || this.lastOffsetTop == null) {
      this.lastOffsetTop = this.top + (this.viewport?.scrollY || 0) * this.scale
    }
    return this.lastOffsetTop
  }

  get offsetHeight() {
    if (!this.viewport?.scrolling || this.lastOffsetHeight == null) {
      this.lastOffsetHeight = this.isRoot
        ? this.viewport?.height || 0
        : this.height
    }
    return this.lastOffsetHeight
  }

  get offsetWidth() {
    if (!(this.viewport?.scrolling || 0) || this.lastOffsetWidth == null) {
      this.lastOffsetWidth = this.isRoot
        ? this.viewport?.width || 0
        : this.width
    }
    return this.lastOffsetWidth
  }

  get scale() {
    return this.viewport?.scale || 0
  }

  private pid: number | undefined

  readonly viewport: IViewport | undefined

  private isRoot: boolean

  readonly node: INode

  readonly compute: () => void

  constructor(readonly nodeInstance: INodeSelector) {
    const { node, instance } = nodeInstance
    this.node = node
    const doc = node.document
    const host = doc?.simulator
    const focusNode = doc?.focusNode
    this.isRoot = node.contains(focusNode!)
    this.viewport = host?.viewport
    if (this.isRoot) {
      this._hasOffset.value = true
      return
    }
    if (!instance) {
      return
    }

    let pid: number | undefined
    const compute = () => {
      if (pid !== this.pid) {
        return
      }

      const rect = host?.computeComponentInstanceRect(
        instance!,
        node.componentMeta.rootSelector,
      )

      if (!rect) {
        this._hasOffset.value = false
      } else if (!this.viewport?.scrolling || !this.hasOffset) {
        const { height, width, left, top, right, bottom } = rect
        const last = this.rect.value
        // Polled on every idle callback: replaced only when it moved
        if (
          last.height !== height ||
          last.width !== width ||
          last.left !== left ||
          last.top !== top ||
          last.right !== right ||
          last.bottom !== bottom
        ) {
          this.rect.value = { height, width, left, top, right, bottom }
        }
        this._hasOffset.value = true
      }
      this.pid = requestIdle(compute)
      pid = this.pid
    }

    this.compute = compute

    // try first
    compute()
    // try second, ensure the dom mounted
    this.pid = requestIdle(compute)
    pid = this.pid
  }

  purge() {
    if (this.pid) {
      cancelIdle(this.pid)
    }
    this.pid = undefined
  }

  isPurged() {
    return this.pid == null
  }
}

export function createOffsetObserver(
  nodeInstance: INodeSelector,
): OffsetObserver | null {
  if (!nodeInstance.instance) {
    return null
  }
  return new OffsetObserver(nodeInstance)
}
