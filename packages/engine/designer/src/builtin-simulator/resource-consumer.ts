import type { IEventBus } from '@cdlab996/lowcode-editor-core'
import {
  autorun,
  createModuleEventBus,
  makeObservable,
  observableRef,
} from '@cdlab996/lowcode-editor-core'
import type { BuiltinSimulatorHost } from './host'
import type { BuiltinSimulatorRenderer } from './renderer'
import { isSimulatorRenderer } from './renderer'

const UNSET = Symbol('unset')
export type MasterProvider = (master: BuiltinSimulatorHost) => any
export type RendererConsumer<T> = (
  renderer: BuiltinSimulatorRenderer,
  data: T,
) => Promise<any>

// master process
//  0. initialize this object, since changes must be handled in the master process
//  1. provide the data or a data provider, e.g. Asset resources; if it is not a data provider, it keeps providing
//  2. receive the success notification
// renderer process
//  1. keep consuming and keep listening to the data
//  2. consume

// Two customization points are involved here
//  1. the protocol of the consumed data
//  2. the consumption mechanism (defined by the renderer process and passed in)

export default class ResourceConsumer<T = any> {
  private emitter: IEventBus = createModuleEventBus('ResourceConsumer')

  private _data: T | typeof UNSET = UNSET

  private _providing?: () => void

  private _consuming?: () => void

  private _firstConsumed = false

  private resolveFirst?: (resolve?: any) => void

  constructor(
    provider: () => T,
    private consumer?: RendererConsumer<T>,
  ) {
    makeObservable<this, '_data'>(this, {
      _data: observableRef,
    })
    this._providing = autorun(() => {
      this._data = provider()
    })
  }

  consume(consumerOrRenderer: BuiltinSimulatorRenderer | ((data: T) => any)) {
    let consumer: (data: T) => any
    if (isSimulatorRenderer(consumerOrRenderer)) {
      if (!this.consumer) {
        // TODO: throw error
        return
      }
      const rendererConsumer = this.consumer!

      consumer = (data) => rendererConsumer(consumerOrRenderer, data)
    } else {
      consumer = consumerOrRenderer
    }
    // The renderer of a reloaded canvas takes over from the previous one
    this._consuming?.()
    this._firstConsumed = false
    this.resolveFirst = undefined
    this._consuming = autorun(async () => {
      if (this._data === UNSET) {
        return
      }
      await consumer(this._data)
      // TODO: catch error and report
      if (this.resolveFirst) {
        this.resolveFirst()
      } else {
        this._firstConsumed = true
      }
    })
  }

  dispose() {
    if (this._providing) {
      this._providing()
    }
    if (this._consuming) {
      this._consuming()
    }
    this.emitter.removeAllListeners()
  }

  waitFirstConsume(): Promise<any> {
    if (this._firstConsumed) {
      return Promise.resolve()
    }
    return new Promise((resolve) => {
      this.resolveFirst = resolve
    })
  }
}
