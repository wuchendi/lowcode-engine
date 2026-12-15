import type { Disposables } from '@cdlab996/lowcode-shared'
import type {
  IPublicApiEvent,
  IPublicTypeDisposable,
} from '@cdlab996/lowcode-types'
import { getLogger, isPluginEventName } from '@cdlab996/lowcode-utils'
import type { IEventBus } from './event-bus'

const logger = getLogger({ level: 'warn', bizName: 'shell-event' })

type EventOptions = {
  prefix: string
}

const eventBusSymbol = Symbol('eventBus')

export class Event implements IPublicApiEvent {
  private readonly [eventBusSymbol]: IEventBus
  private readonly options: EventOptions

  constructor(
    eventBus: IEventBus,
    options: EventOptions,
    private readonly disposables?: Disposables,
  ) {
    this[eventBusSymbol] = eventBus
    this.options = options
    if (!this.options.prefix) {
      logger.warn('prefix is required while initializing Event')
    }
  }

  /**
   * Listen to an event
   * @param event event name
   * @param listener event callback
   */
  on(event: string, listener: (...args: any[]) => void): IPublicTypeDisposable {
    if (isPluginEventName(event)) {
      const off = this[eventBusSymbol].on(event, listener)
      return this.disposables?.add(off) ?? off
    } else {
      logger.warn(
        `fail to monitor on event ${event}, event should have a prefix like 'somePrefix:eventName'`,
      )
      return () => {}
    }
  }

  /**
   * Listen to an event; runs before the other callbacks
   * @param event event name
   * @param listener event callback
   */
  prependListener(
    event: string,
    listener: (...args: any[]) => void,
  ): IPublicTypeDisposable {
    if (isPluginEventName(event)) {
      const off = this[eventBusSymbol].prependListener(event, listener)
      return this.disposables?.add(off) ?? off
    } else {
      logger.warn(
        `fail to prependListener event ${event}, event should have a prefix like 'somePrefix:eventName'`,
      )
      return () => {}
    }
  }

  /**
   * Stop listening to an event
   * @param event event name
   * @param listener event callback
   */
  off(event: string, listener: (...args: any[]) => void) {
    this[eventBusSymbol].off(event, listener)
  }

  /**
   * Emit an event
   * @param event event name
   * @param args event arguments
   * @returns
   */
  emit(event: string, ...args: any[]) {
    if (!this.options.prefix) {
      logger.warn('Event#emit has been forbidden while prefix is not specified')
      return
    }
    this[eventBusSymbol].emit(`${this.options.prefix}:${event}`, ...args)
  }

  /**
   * DO NOT USE if u fully understand what this method does.
   * @param event
   * @param args
   */
  __internalEmit__(event: string, ...args: unknown[]) {
    this[eventBusSymbol].emit(event, ...args)
  }
}
