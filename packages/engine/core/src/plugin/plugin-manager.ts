import { Disposables } from '@cdlab996/lowcode-shared'
import type { IPublicModelPluginContext, Plugin } from '@cdlab996/lowcode-types'
import { getLogger } from '@cdlab996/lowcode-utils'

const logger = getLogger({ level: 'warn', bizName: 'plugins' })

interface Entry {
  readonly plugin: Plugin
  readonly disposables: Disposables
  state: 'waiting' | 'started' | 'ready'
  exports?: unknown
}

/** The plugins of an engine: sets them up in order, and releases them. */
export class PluginManager {
  private readonly entries = new Map<string, Entry>()

  /** Of the plugins set up, so the last of them goes first */
  private readonly releases = new Disposables()

  private started = false

  /**
   * @param createContext makes the context of a plugin; what is registered
   * through it has to be added to `disposables`
   */
  constructor(
    private readonly createContext: (
      name: string,
      disposables: Disposables,
    ) => IPublicModelPluginContext,
  ) {}

  /** Adds a plugin, to set up in `start()`, or now when that was called. */
  async register(plugin: Plugin): Promise<void> {
    if (this.releases.disposed) return
    if (this.entries.has(plugin.name)) {
      throw new Error(`There is a plugin "${plugin.name}" already`)
    }
    const entry: Entry = {
      plugin,
      disposables: new Disposables(),
      state: 'waiting',
    }
    this.entries.set(plugin.name, entry)
    if (this.started) await this.setUp(entry)
  }

  /**
   * Sets up the plugins one after the other. Rejects when a dependency is
   * missing; a plugin that fails is reported and removed, as are those that
   * depend on it.
   */
  async start(): Promise<void> {
    const entries = this.ordered()
    this.started = true
    for (const entry of entries) {
      // Removed by one before it
      if (this.entries.get(entry.plugin.name) !== entry) continue
      try {
        await this.setUp(entry)
      } catch (error) {
        logger.error(`The plugin "${entry.plugin.name}" failed:`, error)
      }
    }
  }

  get<Exports>(plugin: Plugin<any, Exports>): Exports | undefined {
    return this.entries.get(plugin.name)?.exports as Exports | undefined
  }

  has(name: string): boolean {
    return this.entries.has(name)
  }

  delete(name: string): boolean {
    const entry = this.entries.get(name)
    if (!entry) return false
    this.release(entry)
    return true
  }

  /** For good. A setup that still runs is released as soon as it registers. */
  dispose(): void {
    this.releases.dispose()
    this.entries.clear()
  }

  private async setUp(entry: Entry): Promise<void> {
    const { plugin, disposables } = entry
    const { name, dependencies, options } = plugin
    try {
      for (const dependency of dependencies) {
        if (this.entries.get(dependency)?.state !== 'ready') {
          throw new Error(`Its dependency "${dependency}" is not set up`)
        }
      }
      entry.state = 'started'
      disposables.add(this.releases.add(() => this.release(entry)))
      const exports = await plugin.setup(
        this.createContext(name, disposables),
        options as undefined,
      )
      if (disposables.disposed) return
      entry.exports = exports
      entry.state = 'ready'
    } catch (error) {
      this.release(entry)
      throw error
    }
  }

  private release(entry: Entry) {
    const { plugin, disposables } = entry
    if (this.entries.get(plugin.name) === entry) {
      this.entries.delete(plugin.name)
    }
    try {
      disposables.dispose()
    } catch (error) {
      logger.error(`Failed to release the plugin "${plugin.name}":`, error)
    }
  }

  /** The plugins as registered, each after its dependencies. */
  private ordered(): Entry[] {
    const ordered = new Set<Entry>()
    const visit = (name: string, path: string[]) => {
      const entry = this.entries.get(name)
      const from = path[path.length - 1]
      if (!entry) {
        throw new Error(
          `The plugin "${from}" needs "${name}", which is missing`,
        )
      }
      if (ordered.has(entry)) return
      if (path.includes(name)) {
        throw new Error(
          `Plugins depend on each other: ${[...path, name].join(' > ')}`,
        )
      }
      for (const dependency of entry.plugin.dependencies) {
        visit(dependency, [...path, name])
      }
      ordered.add(entry)
    }
    for (const name of this.entries.keys()) visit(name, [])
    return [...ordered]
  }
}
