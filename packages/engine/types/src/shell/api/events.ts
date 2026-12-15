import type { EngineEvents, IPublicTypeDisposable } from '../type'

/** The events of an engine, between its plugins. */
export interface Events {
  /** Calls `listener` with what each `emit` of the event is given. */
  on<Name extends keyof EngineEvents>(
    name: Name,
    listener: (data: EngineEvents[Name]) => void,
  ): IPublicTypeDisposable

  emit<Name extends keyof EngineEvents>(
    name: Name,
    ...data: EngineEvents[Name] extends void ? [] : [data: EngineEvents[Name]]
  ): void
}
