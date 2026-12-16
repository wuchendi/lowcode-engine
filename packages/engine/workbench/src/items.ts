import { DesignerToken } from '@cdlab996/lowcode-designer'
import type {
  WorkbenchItem as PublicItem,
  WorkbenchArea,
  WorkbenchItemConfig,
  WorkbenchPanel,
  WorkbenchWidget,
} from '@cdlab996/lowcode-types'
import { uniqueId } from '@cdlab996/lowcode-utils'
import { shallowRef, watch } from '@vue/reactivity'
import type { Workbench } from './workbench'

/** What was added to the workbench. */
abstract class Item<C extends WorkbenchItemConfig = WorkbenchItemConfig>
  implements PublicItem
{
  readonly id = uniqueId('item')

  readonly name: string

  readonly area: WorkbenchArea

  private readonly _disabled = shallowRef(false)

  private readonly waiting = shallowRef(false)

  private offReady?: () => void

  constructor(
    protected readonly workbench: Workbench,
    readonly config: C,
  ) {
    this.name = config.name
    this.area = config.area
    if (config.needsCanvas) {
      this.waiting.value = true
      this.offReady = workbench.services
        .get(DesignerToken)
        .project.onRendererReady(() => {
          this.waiting.value = false
        })
    }
  }

  abstract get visible(): boolean

  abstract show(): void

  abstract hide(): void

  toggle() {
    if (this.visible) this.hide()
    else this.show()
  }

  get disabled(): boolean {
    return this._disabled.value || this.waiting.value
  }

  enable() {
    this._disabled.value = false
  }

  disable() {
    this._disabled.value = true
  }

  onChangeVisible(listener: (visible: boolean) => void): () => void {
    const handle = watch(
      () => this.visible,
      (visible) => listener(visible),
    )
    return () => handle.stop()
  }

  remove() {
    this.offReady?.()
    const { items } = this.workbench
    const index = items.indexOf(this as unknown as Widget | Panel)
    if (index > -1) items.splice(index, 1)
  }
}

/** Content in a bar or in the main area. */
export class Widget extends Item<WorkbenchWidget> {
  private readonly shown = shallowRef(true)

  get visible() {
    return this.shown.value
  }

  show() {
    this.shown.value = true
  }

  hide() {
    this.shown.value = false
  }
}

/** A pane that opens and closes; one at the left has a button there. */
export class Panel extends Item<WorkbenchPanel> {
  private readonly opened = shallowRef(false)

  private readonly _mounted = shallowRef(false)

  private readonly _pinned = shallowRef(false)

  constructor(workbench: Workbench, config: WorkbenchPanel) {
    super(workbench, config)
    if (config.area === 'left') {
      this._pinned.value =
        workbench.config.getPreference().get(this.pinnedKey, 'workbench') ??
        config.pinned ??
        false
    }
  }

  private get pinnedKey() {
    return `${this.name}.pinned`
  }

  get visible() {
    return this.opened.value
  }

  /** Whether it was open before: its content then stays, hidden. */
  get mounted() {
    return this._mounted.value
  }

  /** Beside the canvas, not over it */
  get pinned() {
    return this._pinned.value
  }

  show() {
    // One at a time, but at the right, where they lie on each other
    if (this.area !== 'right') {
      for (const item of this.workbench.items) {
        if (item !== this && item instanceof Panel && item.area === this.area)
          item.hide()
      }
    }
    this._mounted.value = true
    this.opened.value = true
  }

  hide() {
    this.opened.value = false
  }

  togglePinned() {
    this._pinned.value = !this.pinned
    this.workbench.config
      .getPreference()
      .set(this.pinnedKey, this.pinned, 'workbench')
  }
}
