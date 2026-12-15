import { EventEmitter, Logger } from '@cdlab996/lowcode-utils'

const logger = new Logger({ level: 'warn', bizName: 'event-bus' })
const moduleLogger = new Logger({ level: 'warn', bizName: 'module-event-bus' })

export interface IEventBus {
  on(event: string, listener: (...args: any[]) => void): () => void
  /** Like `on`, before the other listeners */
  prependListener(event: string, listener: (...args: any[]) => void): () => void
  off(event: string, listener: (...args: any[]) => void): void
  emit(event: string, ...args: any[]): void
  removeListener(
    event: string | symbol,
    listener: (...args: any[]) => void,
  ): any
  addListener(event: string | symbol, listener: (...args: any[]) => void): any
  setMaxListeners(n: number): any
  removeAllListeners(event?: string | symbol): any
}

export class EventBus implements IEventBus {
  private readonly eventEmitter: EventEmitter
  private readonly name?: string

  /**
   * Name of an event fired by the core
   */
  readonly names = []

  constructor(emitter: EventEmitter, name?: string) {
    this.eventEmitter = emitter
    this.name = name
  }

  private getMsgPrefix(type: string): string {
    if (this.name && this.name.length > 0) {
      return `[${this.name}][event-${type}]`
    } else {
      return `[*][event-${type}]`
    }
  }

  private getLogger(): Logger {
    if (this.name && this.name.length > 0) {
      return moduleLogger
    } else {
      return logger
    }
  }

  /**
   * Listen to an event
   * @param event event name
   * @param listener event callback
   */
  on(event: string, listener: (...args: any[]) => void): () => void {
    this.eventEmitter.on(event, listener)
    this.getLogger().debug(`${this.getMsgPrefix('on')} ${event}`)
    return () => {
      this.off(event, listener)
    }
  }

  prependListener(
    event: string,
    listener: (...args: any[]) => void,
  ): () => void {
    this.eventEmitter.prependListener(event, listener)
    this.getLogger().debug(`${this.getMsgPrefix('prependListener')} ${event}`)
    return () => {
      this.off(event, listener)
    }
  }

  /**
   * Stop listening to an event
   * @param event event name
   * @param listener event callback
   */
  off(event: string, listener: (...args: any[]) => void) {
    this.eventEmitter.off(event, listener)
    this.getLogger().debug(`${this.getMsgPrefix('off')} ${event}`)
  }

  /**
   * Emit an event
   * @param event event name
   * @param args event arguments
   * @returns
   */
  emit(event: string, ...args: any[]) {
    this.eventEmitter.emit(event, ...args)
    this.getLogger().debug(
      `${this.getMsgPrefix('emit')} name: ${event}, args: `,
      ...args,
    )
  }

  removeListener(
    event: string | symbol,
    listener: (...args: any[]) => void,
  ): any {
    return this.eventEmitter.off(event, listener)
  }

  addListener(event: string | symbol, listener: (...args: any[]) => void): any {
    return this.eventEmitter.on(event, listener)
  }

  setMaxListeners(n: number): any {
    return this.eventEmitter.setMaxListeners(n)
  }
  removeAllListeners(event?: string | symbol): any {
    // `events` clears every event only when called with no argument at all
    return event === undefined
      ? this.eventEmitter.removeAllListeners()
      : this.eventEmitter.removeAllListeners(event)
  }

  dispose(): void {
    this.removeAllListeners()
  }
}

/** The event bus of an engine, which every document and plugin listens on. */
export const createEventBus = (): EventBus => {
  const emitter = new EventEmitter()
  emitter.setMaxListeners(200)
  return new EventBus(emitter)
}

export const createModuleEventBus = (
  moduleName: string,
  maxListeners?: number,
): IEventBus => {
  const emitter = new EventEmitter()
  if (maxListeners) {
    emitter.setMaxListeners(maxListeners)
  }
  return new EventBus(emitter, moduleName)
}
