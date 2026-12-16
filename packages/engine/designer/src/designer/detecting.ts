import type { IEventBus } from '@cdlab996/lowcode-engine-core'
import { createModuleEventBus } from '@cdlab996/lowcode-engine-core'
import type { Detecting as PublicDetecting } from '@cdlab996/lowcode-types'
import { shallowRef } from '@vue/reactivity'
import type { IDocumentModel } from '../document/document-model'
import type { INode } from '../document/node/node'

const DETECTING_CHANGE_EVENT = 'detectingChange'
export interface IDetecting
  extends Omit<PublicDetecting<INode>, 'capture' | 'release' | 'leave'> {
  capture(node: INode | null): void

  release(node: INode | null): void

  leave(document: IDocumentModel | undefined): void

  get current(): INode | null
}

export class Detecting implements IDetecting {
  private readonly _enable = shallowRef(true)

  /**
   * Whether hovering in the outline tree shows the hover effect
   * TODO: extract this logic out of the designer
   */
  get enable() {
    return this._enable.value
  }

  set enable(flag: boolean) {
    this._enable.value = flag
    if (!flag) {
      this._current.value = null
    }
  }

  xRayMode = false

  private readonly _current = shallowRef<INode | null>(null)

  private emitter: IEventBus = createModuleEventBus('Detecting')

  get current() {
    return this._current.value
  }

  capture(node: INode | null) {
    if (this._current.value !== node) {
      this._current.value = node
      this.emitter.emit(DETECTING_CHANGE_EVENT, this.current)
    }
  }

  release(node: INode | null) {
    if (this._current.value === node) {
      this._current.value = null
      this.emitter.emit(DETECTING_CHANGE_EVENT, this.current)
    }
  }

  leave(document: IDocumentModel | undefined) {
    if (this.current && this.current.document === document) {
      this._current.value = null
    }
  }

  onDetectingChange(fn: (node: INode) => void) {
    this.emitter.on(DETECTING_CHANGE_EVENT, fn)
    return () => {
      this.emitter.off(DETECTING_CHANGE_EVENT, fn)
    }
  }
}
