import type {
  IPublicTypePlugin,
  IPublicTypePluginRegisterOptions,
  IPublicTypePreferenceValueType,
} from '@cdlab996/lowcode-types'
import { getLogger } from '@cdlab996/lowcode-utils'
import semverSatisfies from 'semver/functions/satisfies'
// eslint-disable-next-line import/no-named-as-default
import type { EngineConfig } from '../config'
import { invariant } from './invariant'
import { LowCodePluginRuntime } from './plugin'
import LowCodePluginContext from './plugin-context'
import type {
  ILowCodePluginContextApiAssembler,
  ILowCodePluginManager,
  ILowCodePluginRuntime,
  PluginPreference,
} from './plugin-types'
import { filterValidOptions, isLowCodeRegisterOptions } from './plugin-utils'
import sequencify from './sequencify'

const logger = getLogger({ level: 'warn', bizName: 'designer:pluginManager' })

// Reserved event prefixes
const RESERVED_EVENT_PREFIX = [
  'designer',
  'editor',
  'skeleton',
  'renderer',
  'render',
  'utils',
  'plugin',
  'engine',
  'engine-core',
  'plugins',
  'event',
  'events',
  'log',
  'logger',
  'ctx',
  'context',
]

export class LowCodePluginManager implements ILowCodePluginManager {
  private plugins: ILowCodePluginRuntime[] = []

  pluginsMap: Map<string, ILowCodePluginRuntime> = new Map()

  private disposed = false

  private pluginPreference?: PluginPreference = new Map()

  contextApiAssembler: ILowCodePluginContextApiAssembler

  constructor(
    readonly config: EngineConfig,
    contextApiAssembler: ILowCodePluginContextApiAssembler,
  ) {
    this.contextApiAssembler = contextApiAssembler
  }

  isEngineVersionMatched(versionExp: string): boolean {
    const engineVersion = this.config.get('ENGINE_VERSION')
    // ref: https://github.com/npm/node-semver#functions
    // 1.0.1-beta should match '^1.0.0'
    return semverSatisfies(engineVersion, versionExp, {
      includePrerelease: true,
    })
  }

  /**
   * register a plugin
   * @param pluginConfigCreator - a creator function which returns the plugin config
   * @param options - the plugin options
   * @param registerOptions - the plugin register options
   */
  async register(
    pluginModel: IPublicTypePlugin,
    options?: any,
    registerOptions?: IPublicTypePluginRegisterOptions,
  ): Promise<void> {
    // registerOptions maybe in the second place
    if (isLowCodeRegisterOptions(options)) {
      registerOptions = options
      options = {}
    }
    const { pluginName, meta = {} } = pluginModel
    const { preferenceDeclaration, engines } = meta
    // filter invalid eventPrefix
    const { eventPrefix } = meta
    const isReservedPrefix = RESERVED_EVENT_PREFIX.find(
      (item) => item === eventPrefix,
    )
    if (isReservedPrefix) {
      meta.eventPrefix = undefined
      logger.warn(
        `plugin ${pluginName} is trying to use ${eventPrefix} as event prefix, which is a reserved event prefix, please use another one`,
      )
    }
    const ctx = new LowCodePluginContext(
      { pluginName, meta },
      this.config,
      this.contextApiAssembler,
    )
    const customFilterValidOptions = this.config.get(
      'customPluginFilterOptions',
      filterValidOptions,
    )
    const pluginTransducer = this.config.get('customPluginTransducer', null)
    const newPluginModel = pluginTransducer
      ? await pluginTransducer(pluginModel, ctx, options)
      : pluginModel
    const newOptions = customFilterValidOptions(
      options,
      newPluginModel.meta?.preferenceDeclaration,
    )

    const original = this.pluginsMap.get(pluginName)
    if (original && registerOptions?.override !== true) {
      throw new Error(`Plugin with name ${pluginName} exists`)
    }
    const engineVersionExp = engines && engines.lowcodeEngine
    if (engineVersionExp && !this.isEngineVersionMatched(engineVersionExp)) {
      throw new Error(
        `plugin ${pluginName} skipped, engine check failed, current engine version is ${this.config.get('ENGINE_VERSION')}, meta.engines.lowcodeEngine is ${engineVersionExp}`,
      )
    }

    const config = newPluginModel(ctx, newOptions)
    invariant(pluginName, 'pluginConfigCreator.pluginName required', config)

    ctx.setPreference(pluginName, preferenceDeclaration)

    const plugin = new LowCodePluginRuntime(pluginName, this, config, meta, ctx)
    if (original) {
      logger.log(
        'plugin override, originalPlugin with name ',
        pluginName,
        ' will be destroyed, config:',
        original.config,
      )
      // Replaced before the wait, so an `init()` meanwhile finds the new one
      this.plugins[this.plugins.indexOf(original)] = plugin
      this.pluginsMap.set(pluginName, plugin)
      await original.destroy()
    }
    // support initialization of those plugins which registered
    // after normal initialization by plugin-manager
    if (registerOptions?.autoInit) {
      await plugin.init()
    }
    if (this.disposed) {
      await plugin.destroy()
      return
    }
    if (!original) {
      this.plugins.push(plugin)
      this.pluginsMap.set(pluginName, plugin)
    }
    logger.log(
      `plugin registered with pluginName: ${pluginName}, config: `,
      config,
      'meta:',
      meta,
    )
  }

  get(pluginName: string): ILowCodePluginRuntime | undefined {
    return this.pluginsMap.get(pluginName)
  }

  getAll(): ILowCodePluginRuntime[] {
    return this.plugins
  }

  has(pluginName: string): boolean {
    return this.pluginsMap.has(pluginName)
  }

  async delete(pluginName: string): Promise<boolean> {
    const plugin = this.plugins.find(({ name }) => name === pluginName)
    if (!plugin) return false
    await plugin.destroy()
    const idx = this.plugins.indexOf(plugin)
    this.plugins.splice(idx, 1)
    return this.pluginsMap.delete(pluginName)
  }

  /** The plugins in the order of their dependencies */
  private sequence() {
    return sequencify(
      Object.fromEntries(this.plugins.map((plugin) => [plugin.name, plugin])),
      this.plugins.map(({ name }) => name),
    )
  }

  async init(pluginPreference?: PluginPreference) {
    this.pluginPreference = pluginPreference
    const { missingTasks, sequence } = this.sequence()
    invariant(!missingTasks.length, 'plugin dependency missing', missingTasks)
    logger.log('load plugin sequence:', sequence)

    for (const pluginName of sequence) {
      if (this.disposed) return
      try {
        await this.pluginsMap.get(pluginName)!.init()
      } catch (e) /* istanbul ignore next */ {
        logger.error(
          `Failed to init plugin:${pluginName}, it maybe affect those plugins which depend on this.`,
        )
        logger.error(e)
      }
    }
  }

  async destroy() {
    // Dependents first; a plugin may delete those it registered
    const plugins = this.sequence().sequence.map((name) => this.get(name))
    for (const plugin of plugins.reverse()) {
      try {
        await plugin?.destroy()
      } catch (e) {
        logger.error(`Failed to destroy plugin:${plugin?.name}`)
        logger.error(e)
      }
    }
  }

  get size() {
    return this.pluginsMap.size
  }

  getPluginPreference(
    pluginName: string,
  ): Record<string, IPublicTypePreferenceValueType> | null | undefined {
    if (!this.pluginPreference) {
      return null
    }
    return this.pluginPreference.get(pluginName)
  }

  toProxy() {
    return new Proxy(this, {
      get(target, prop, receiver) {
        if (target.pluginsMap.has(prop as string)) {
          // Disabled plugins return undefined directly
          if (target.pluginsMap.get(prop as string)!.disabled) {
            return undefined
          }
          return target.pluginsMap.get(prop as string)?.toProxy()
        }
        return Reflect.get(target, prop, receiver)
      },
    })
  }

  /* istanbul ignore next */
  setDisabled(pluginName: string, flag = true) {
    logger.warn(`plugin:${pluginName} has been set disable:${flag}`)
    this.pluginsMap.get(pluginName)?.setDisabled(flag)
  }

  async dispose() {
    this.disposed = true
    await this.destroy()
    this.plugins = []
    this.pluginsMap.clear()
  }
}
