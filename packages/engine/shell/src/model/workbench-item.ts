import type { Disposables } from '@cdlab996/lowcode-shared'
import type { WorkbenchItem as PublicItem } from '@cdlab996/lowcode-types'
import type { Panel, Widget } from '@cdlab996/lowcode-workbench'
import { workbenchItemSymbol } from '../symbols'

export class WorkbenchItem implements PublicItem {
  private readonly [workbenchItemSymbol]: Widget | Panel

  constructor(
    item: Widget | Panel,
    private readonly disposables?: Disposables,
  ) {
    this[workbenchItemSymbol] = item
  }

  get name() {
    return this[workbenchItemSymbol].name
  }

  get visible() {
    return this[workbenchItemSymbol].visible
  }

  show() {
    this[workbenchItemSymbol].show()
  }

  hide() {
    this[workbenchItemSymbol].hide()
  }

  toggle() {
    this[workbenchItemSymbol].toggle()
  }

  enable() {
    this[workbenchItemSymbol].enable()
  }

  disable() {
    this[workbenchItemSymbol].disable()
  }

  remove() {
    this[workbenchItemSymbol].remove()
  }

  onChangeVisible(listener: (visible: boolean) => void): () => void {
    const off = this[workbenchItemSymbol].onChangeVisible(listener)
    return this.disposables?.add(off) ?? off
  }
}
