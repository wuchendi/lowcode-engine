import { Container, createToken } from '@cdlab996/lowcode-shared'
import type { IPublicModelPluginContext } from '@cdlab996/lowcode-types'
import { TransactionManager } from '@cdlab996/lowcode-utils'
import { Assets } from './assets'
import { Command } from './command'
import { EngineConfig } from './config'
import type { EventBus } from './event-bus'
import { createEventBus } from './event-bus'
import { Host } from './host'
import { Hotkey } from './hotkey'
import type { PluginManager } from './plugin'
import { Setters } from './setters'
import { FocusTracker } from './utils/focus-tracker'

export const ConfigToken = createToken<EngineConfig>('config')
/** The events of the engine, and those of its plugins (`owner:event`) */
export const EventsToken = createToken<EventBus>('events')
export const HostToken = createToken<Host>('host')
export const AssetsToken = createToken<Assets>('assets')
export const HotkeyToken = createToken<Hotkey>('hotkey')
export const CommandToken = createToken<Command>('command')
export const SettersToken = createToken<Setters>('setters')
export const FocusToken = createToken<FocusTracker>('focus')
export const TransactionsToken = createToken<TransactionManager>('transactions')

/** Provided by the engine, which assembles the plugins' APIs */
export const PluginsToken = createToken<PluginManager>('plugins')
/** The APIs a plugin gets, for the code of the engine that runs callbacks */
export const PluginContextToken =
  createToken<IPublicModelPluginContext>('pluginContext')

/**
 * A container with the services of one engine that need no other package.
 *
 * @param id tells the stored preferences of the engines on a page apart
 */
export function createServices(id?: string): Container {
  const services = new Container()
  services.provide(ConfigToken, () => new EngineConfig(id))
  services.provide(HostToken, () => new Host())
  services.provide(EventsToken, () => createEventBus())
  services.provide(AssetsToken, () => new Assets())
  services.provide(HotkeyToken, () => {
    const host = services.get(HostToken)
    return new Hotkey(() => host.active)
  })
  services.provide(
    CommandToken,
    () => new Command(services.get(TransactionsToken)),
  )
  services.provide(SettersToken, () => new Setters())
  services.provide(FocusToken, () => new FocusTracker())
  services.provide(TransactionsToken, () => new TransactionManager())
  return services
}
