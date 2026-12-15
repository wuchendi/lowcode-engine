import type { IPublicTypeWidgetBaseConfig } from '@cdlab996/lowcode-types'
import { Logger } from '@cdlab996/lowcode-utils'
import { shallowRef } from '@vue/reactivity'
import type { ISkeleton } from './skeleton'
import type { IWidget } from './widget/base-widget'
import type { WidgetContainer } from './widget/widget-container'

const logger = new Logger({ level: 'warn', bizName: 'skeleton:area' })

export class Area<
  C extends IPublicTypeWidgetBaseConfig = any,
  T extends IWidget = IWidget,
> {
  private readonly _visible = shallowRef(true)

  get visible() {
    if (this.exclusive) {
      return this.container.current != null
    }
    return this._visible.value
  }

  get current() {
    if (this.exclusive) {
      return this.container.current
    }
    return null
  }

  readonly container: WidgetContainer<T, C>

  private lastCurrent: T | null = null

  constructor(
    readonly skeleton: ISkeleton,
    readonly name: string,
    handle: (item: T | C) => T,
    private exclusive = false,
    openFirst = false,
  ) {
    this.container = skeleton.createContainer(
      name,
      handle,
      exclusive,
      () => this.visible,
      openFirst,
    )
  }

  isEmpty(): boolean {
    return this.container.items.length < 1
  }

  add(config: T | C): T {
    const item = this.container.get(config.name)
    if (item) {
      logger.warn(`The ${config.name} has already been added to skeleton.`)
      return item
    }
    return this.container.add(config)
  }

  remove(config: T | string): number {
    return this.container.remove(config)
  }

  setVisible(flag: boolean) {
    if (this.exclusive) {
      const { current } = this.container
      if (flag) {
        if (!current)
          this.container.active(this.lastCurrent || this.container.getAt(0))
      } else if (current) {
        this.lastCurrent = current
        this.container.unactive(current)
      }
      return
    }
    this._visible.value = flag
  }

  hide() {
    this.setVisible(false)
  }

  show() {
    this.setVisible(true)
  }
}
