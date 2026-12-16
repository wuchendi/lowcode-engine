import type { PluginManager } from '@cdlab996/lowcode-engine-core'
import type { Plugin, Plugins as PublicPlugins } from '@cdlab996/lowcode-types'

export class Plugins implements PublicPlugins {
  readonly #manager: PluginManager

  constructor(manager: PluginManager) {
    this.#manager = manager
  }

  register(plugin: Plugin): Promise<void> {
    return this.#manager.register(plugin)
  }

  get<Exports>(plugin: Plugin<any, Exports>): Exports | undefined {
    return this.#manager.get(plugin)
  }

  has(name: string): boolean {
    return this.#manager.has(name)
  }

  delete(name: string): boolean {
    return this.#manager.delete(name)
  }
}
