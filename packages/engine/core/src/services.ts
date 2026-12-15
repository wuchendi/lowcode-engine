import { Container, createToken } from '@cdlab996/lowcode-shared'
import type { IPublicModelPluginContext } from '@cdlab996/lowcode-types'
import { TransactionManager } from '@cdlab996/lowcode-utils'
import { Assets } from './assets'
import { Command } from './command'
import { EngineConfig } from './config'
import type { EventBus } from './event-bus'
import { createEventBus } from './event-bus'
import { Hotkey } from './hotkey'
import type { ILowCodePluginManager } from './plugin'
import { Setters } from './setters'
import { FocusTracker } from './utils/focus-tracker'

export const ConfigToken = createToken<EngineConfig>('config')
/** The events of the engine and, prefixed, those of its plugins */
export const EventsToken = createToken<EventBus>('events')
export const AssetsToken = createToken<Assets>('assets')
export const HotkeyToken = createToken<Hotkey>('hotkey')
export const CommandToken = createToken<Command>('command')
export const SettersToken = createToken<Setters>('setters')
export const FocusToken = createToken<FocusTracker>('focus')
export const TransactionsToken = createToken<TransactionManager>('transactions')

/** Provided by the engine, which assembles the plugins' APIs */
export const PluginsToken = createToken<ILowCodePluginManager>('plugins')
/** The APIs a plugin gets, for the code of the engine that runs callbacks */
export const PluginContextToken =
  createToken<IPublicModelPluginContext>('pluginContext')

/** A container with the services of one engine that need no other package. */
export function createServices(): Container {
  const services = new Container()
  services.provide(ConfigToken, () => new EngineConfig())
  services.provide(EventsToken, () => createEventBus())
  services.provide(AssetsToken, () => new Assets())
  services.provide(HotkeyToken, () => new Hotkey())
  services.provide(CommandToken, () => new Command())
  services.provide(SettersToken, () => new Setters())
  services.provide(FocusToken, () => new FocusTracker())
  services.provide(TransactionsToken, () => new TransactionManager())
  return services
}
