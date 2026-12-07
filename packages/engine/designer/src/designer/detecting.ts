import type { IEventBus } from '@cdlab996/lowcode-editor-core'
import {
  createModuleEventBus,
  makeObservable,
  observableRef,
} from '@cdlab996/lowcode-editor-core'
import type { IPublicModelDetecting } from '@cdlab996/lowcode-types'
import type { IDocumentModel } from '../document/document-model'
import type { INode } from '../document/node/node'

const DETECTING_CHANGE_EVENT = 'detectingChange'
export interface IDetecting
  extends Omit<IPublicModelDetecting<INode>, 'capture' | 'release' | 'leave'> {
  capture(node: INode | null): void

  release(node: INode | null): void

  leave(document: IDocumentModel | undefined): void

  get current(): INode | null
}

export class Detecting implements IDetecting {
  private _enable = true

  /**
   * Whether hovering in the outline tree shows the hover effect
   * TODO: extract this logic out of the designer
   */
  get enable() {
    return this._enable
  }

  set enable(flag: boolean) {
    this._enable = flag
    if (!flag) {
      this._current = null
    }
  }

  xRayMode = false

  private _current: INode | null = null

  private emitter: IEventBus = createModuleEventBus('Detecting')

  constructor() {
    makeObservable<this, '_enable' | '_current'>(this, {
      _enable: observableRef,
      xRayMode: observableRef,
      _current: observableRef,
    })
  }

  get current() {
    return this._current
  }

  capture(node: INode | null) {
    if (this._current !== node) {
      this._current = node
      this.emitter.emit(DETECTING_CHANGE_EVENT, this.current)
    }
  }

  release(node: INode | null) {
    if (this._current === node) {
      this._current = null
      this.emitter.emit(DETECTING_CHANGE_EVENT, this.current)
    }
  }

  leave(document: IDocumentModel | undefined) {
    if (this.current && this.current.document === document) {
      this._current = null
    }
  }

  onDetectingChange(fn: (node: INode) => void) {
    this.emitter.on(DETECTING_CHANGE_EVENT, fn)
    return () => {
      this.emitter.off(DETECTING_CHANGE_EVENT, fn)
    }
  }
}
