import type { Disposables } from '@cdlab996/lowcode-shared'
import type {
  EngineEvents,
  Events,
  IPublicTypeDisposable,
} from '@cdlab996/lowcode-types'
import type { EventBus } from './event-bus'

/** The events of the engine for one plugin; its listeners go with it. */
export class PluginEvents implements Events {
  constructor(
    private readonly bus: EventBus,
    private readonly disposables?: Disposables,
  ) {}

  on<Name extends keyof EngineEvents>(
    name: Name,
    listener: (data: EngineEvents[Name]) => void,
  ): IPublicTypeDisposable {
    const off = this.bus.on(name, listener)
    return this.disposables?.add(off) ?? off
  }

  emit(name: string, data?: unknown) {
    this.bus.emit(name, data)
  }
}
