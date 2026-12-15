import type {
  IPublicTypePluginConfig,
  IPublicTypePluginMeta,
} from '@cdlab996/lowcode-types'
import type { Logger } from '@cdlab996/lowcode-utils'
import { getLogger } from '@cdlab996/lowcode-utils'
import { invariant } from './invariant'
import type PluginContext from './plugin-context'
import type {
  ILowCodePluginManager,
  ILowCodePluginRuntime,
} from './plugin-types'

export class LowCodePluginRuntime implements ILowCodePluginRuntime {
  config: IPublicTypePluginConfig

  logger: Logger

  private manager: ILowCodePluginManager

  private _inited = false

  private destroyed = false

  private pluginName: string

  meta: IPublicTypePluginMeta

  /**
   * Plugin state flag: whether it is disabled
   */
  private _disabled: boolean

  constructor(
    pluginName: string,
    manager: ILowCodePluginManager,
    config: IPublicTypePluginConfig,
    meta: IPublicTypePluginMeta,
    private context: PluginContext,
  ) {
    this.manager = manager
    this.config = config
    this.pluginName = pluginName
    this.meta = meta
    this.logger = getLogger({ level: 'warn', bizName: `plugin:${pluginName}` })
  }

  get name() {
    return this.pluginName
  }

  get dep() {
    if (typeof this.meta.dependencies === 'string') {
      return [this.meta.dependencies]
    }
    return this.meta.dependencies || []
  }

  get disabled() {
    return this._disabled
  }

  isInited() {
    return this._inited
  }

  async init(forceInit?: boolean) {
    if (this.destroyed || (this._inited && !forceInit)) return
    this.logger.log('method init called')
    await this.config.init?.call(undefined)
    this._inited = true
    // Destroyed meanwhile
    if (this.destroyed) await this.release()
  }

  /** For good: what the plugin registered through its context goes too. */
  async destroy() {
    if (this.destroyed) return
    this.destroyed = true
    await this.release()
  }

  private async release() {
    const inited = this._inited
    this._inited = false
    try {
      if (inited) await this.config.destroy?.call(undefined)
    } finally {
      this.context.dispose()
    }
  }

  setDisabled(flag = true) {
    this._disabled = flag
  }

  toProxy() {
    invariant(this._inited, 'Could not call toProxy before init')
    const exports = this.config.exports?.()
    return new Proxy(this, {
      get(target, prop, receiver) {
        if ({}.hasOwnProperty.call(exports, prop)) {
          return exports?.[prop as string]
        }
        return Reflect.get(target, prop, receiver)
      },
    })
  }

  async dispose() {
    await this.manager.delete(this.name)
  }
}
