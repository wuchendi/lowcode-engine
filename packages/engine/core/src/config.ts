import type {
  IPublicModelEngineConfig,
  IPublicModelPreference,
  IPublicTypeEngineOptions,
} from '@cdlab996/lowcode-types'
import { isPlainObject } from '@cdlab996/lowcode-utils'
import { get as lodashGet } from 'lodash'
import { getLogger } from './utils/logger'
import Preference from './utils/preference'

const logger = getLogger({ level: 'log', bizName: 'config' })

// this default behavior will be different later
const STRICT_PLUGIN_MODE_DEFAULT = true

// used in strict mode, when only options in this VALID_ENGINE_OPTIONS can be accepted
// type and description are only used for developer`s assistance, won`t affect runtime
const VALID_ENGINE_OPTIONS = {
  enableCondition: {
    type: 'boolean',
    description:
      'Enable the condition capability; by default the designer shows every node whatever its condition',
  },
  designMode: {
    type: 'string',
    enum: ['design', 'live'],
    default: 'design',
    description:
      'Design mode; the live mode shows variable values in real time',
  },
  device: {
    type: 'string',
    enum: ['default', 'mobile', 'any string value'],
    default: 'default',
    description: 'Device type',
  },
  deviceClassName: {
    type: 'string',
    default: undefined,
    description:
      'Initial deviceClassName, set on the top-level node of the canvas',
  },
  locale: {
    type: 'string',
    default: 'zh-CN',
    description: 'Locale',
  },
  renderEnv: {
    type: 'string',
    enum: ['react', 'any string value'],
    default: 'react',
    description: 'Renderer type',
  },
  deviceMapper: {
    type: 'object',
    description:
      'Device mapper, maps the device between the designer and the renderer',
  },
  enableStrictPluginMode: {
    type: 'boolean',
    default: STRICT_PLUGIN_MODE_DEFAULT,
    description:
      'Enable the strict plugin mode (default: STRICT_PLUGIN_MODE_DEFAULT); in strict mode plugins cannot pass custom options through engineOptions',
  },
  enableReactiveContainer: {
    type: 'boolean',
    default: false,
    description:
      'Give visual feedback on the container a dragged component is about to drop into',
  },
  disableAutoRender: {
    type: 'boolean',
    default: false,
    description:
      'Disable the automatic canvas rendering, useful when asset packages load asynchronously in several steps',
  },
  disableDetecting: {
    type: 'boolean',
    default: false,
    description:
      'Disable the dashed outline while dragging components, for performance',
  },
  customizeIgnoreSelectors: {
    type: 'function',
    default: undefined,
    description:
      'Customize the selectors whose clicks the canvas ignores, e.g. (defaultIgnoreSelectors: string[], e: MouseEvent) => string[]',
  },
  disableDefaultSettingPanel: {
    type: 'boolean',
    default: false,
    description: 'Disable the default settings panel',
  },
  enableCanvasLock: {
    type: 'boolean',
    default: false,
    description: 'Enable locking on the canvas',
  },
  enableLockedNodeSetting: {
    type: 'boolean',
    default: false,
    description:
      'Whether a locked container can still edit its own props; only applies when canvas locking is enabled',
  },
  stayOnTheSameSettingTab: {
    type: 'boolean',
    default: false,
    description: 'Stay on the same settings tab when the selected node changes',
  },
  hideSettingsTabsWhenOnlyOneItem: {
    type: 'boolean',
    description: 'Hide the settings tabs when there is only one item',
  },
  loadingComponent: {
    type: 'ComponentType',
    default: undefined,
    description: 'Custom loading component',
  },
  supportVariableGlobally: {
    type: 'boolean',
    default: false,
    description: 'Let every prop be bound to a variable',
  },
  simulatorUrl: {
    type: 'array',
    description: 'Custom simulatorUrl addresses',
  },
  // same shape as the renderer's appHelper
  appHelper: {
    type: 'object',
    description: 'Objects such as utils and constants',
  },
  requestHandlersMap: {
    type: 'object',
    description: 'Request handler map of the data source engine',
  },
  thisRequiredInJSE: {
    type: 'boolean',
    description:
      'Whether a JSExpression may only access context variables through this',
  },
  enableStrictNotFoundMode: {
    type: 'boolean',
    description:
      'In the strict not-found mode the renderer does not fall back to a container component for missing components',
  },
  focusNodeSelector: {
    type: 'function',
    description: 'Select the node used as the root component',
  },
  enableContextMenu: {
    type: 'boolean',
    description: 'Enable the context menu',
    default: false,
  },
  hideComponentAction: {
    type: 'boolean',
    description: 'Hide the designer helper layer',
    default: false,
  },
}

const getStrictModeValue = (
  engineOptions: IPublicTypeEngineOptions,
  defaultValue: boolean,
): boolean => {
  if (!engineOptions || !isPlainObject(engineOptions)) {
    return defaultValue
  }
  if (
    engineOptions.enableStrictPluginMode === undefined ||
    engineOptions.enableStrictPluginMode === null
  ) {
    return defaultValue
  }
  return engineOptions.enableStrictPluginMode
}

export interface IEngineConfig extends IPublicModelEngineConfig {
  /**
   * if engineOptions.strictPluginMode === true, only accept propertied predefined in EngineOptions.
   *
   * @param {IPublicTypeEngineOptions} engineOptions
   */
  setEngineOptions(engineOptions: IPublicTypeEngineOptions): void

  notifyGot(key: string): void

  setWait(key: string, resolve: (data: any) => void, once?: boolean): void

  delWait(key: string, fn: any): void
}

export class EngineConfig implements IEngineConfig {
  private config: { [key: string]: any } = {}

  private waits = new Map<
    string,
    Array<{
      once?: boolean
      resolve: (data: any) => void
    }>
  >()

  /**
   * used to store preferences
   *
   */
  readonly preference: IPublicModelPreference

  /** @param id the engine, for its stored preferences */
  constructor(id?: string) {
    this.preference = new Preference(id)
  }

  /**
   * Whether the given key has a value
   * @param key
   */
  has(key: string): boolean {
    return this.config[key] !== undefined
  }

  /**
   * Get the value of the given key
   * @param key
   * @param defaultValue
   */
  get(key: string, defaultValue?: any): any {
    return lodashGet(this.config, key, defaultValue)
  }

  /**
   * Set the value of the given key
   * @param key
   * @param value
   */
  set(key: string, value: any) {
    this.config[key] = value
    this.notifyGot(key)
  }

  /**
   * Set values in batch; the object version of set
   * @param config
   */
  setConfig(config: { [key: string]: any }) {
    if (config) {
      Object.keys(config).forEach((key) => {
        this.set(key, config[key])
      })
    }
  }

  /**
   * if engineOptions.strictPluginMode === true, only accept propertied predefined in EngineOptions.
   *
   * @param {IPublicTypeEngineOptions} engineOptions
   */
  setEngineOptions(engineOptions: IPublicTypeEngineOptions) {
    if (!engineOptions || !isPlainObject(engineOptions)) {
      return
    }
    const strictMode =
      getStrictModeValue(engineOptions, STRICT_PLUGIN_MODE_DEFAULT) === true
    if (strictMode) {
      const isValidKey = (key: string) => {
        const result = (VALID_ENGINE_OPTIONS as any)[key]
        return !(result === undefined || result === null)
      }
      Object.keys(engineOptions).forEach((key) => {
        if (isValidKey(key)) {
          this.set(key, (engineOptions as any)[key])
        } else {
          logger.warn(
            `failed to config ${key} to engineConfig, only predefined options can be set under strict mode, predefined options: `,
            VALID_ENGINE_OPTIONS,
          )
        }
      })
    } else {
      this.setConfig(engineOptions as any)
    }
  }

  /**
   * Get the value of the given key; waits until it is assigned, or returns it directly if it already has a value
   *  Note: returns a Promise that is fulfilled only once
   * @param key
   * @returns
   */
  onceGot(key: string): Promise<any> {
    const val = this.config[key]
    if (val !== undefined) {
      return Promise.resolve(val)
    }
    return new Promise((resolve) => {
      this.setWait(key, resolve, true)
    })
  }

  /**
   * Get the value of the given key in callback style; the callback is called on every assignment
   * @param key
   * @param fn
   * @returns
   */
  onGot(key: string, fn: (data: any) => void): () => void {
    const val = this.config?.[key]
    if (val !== undefined) {
      fn(val)
    }
    this.setWait(key, fn)
    return () => {
      this.delWait(key, fn)
    }
  }

  notifyGot(key: string): void {
    let waits = this.waits.get(key)
    if (!waits) {
      return
    }
    waits = waits.slice().reverse()
    let i = waits.length
    while (i--) {
      waits[i].resolve(this.get(key))
      if (waits[i].once) {
        waits.splice(i, 1)
      }
    }
    if (waits.length > 0) {
      this.waits.set(key, waits)
    } else {
      this.waits.delete(key)
    }
  }

  dispose(): void {
    this.waits.clear()
  }

  setWait(key: string, resolve: (data: any) => void, once?: boolean) {
    const waits = this.waits.get(key)
    if (waits) {
      waits.push({ resolve, once })
    } else {
      this.waits.set(key, [{ resolve, once }])
    }
  }

  delWait(key: string, fn: any) {
    const waits = this.waits.get(key)
    if (!waits) {
      return
    }
    let i = waits.length
    while (i--) {
      if (waits[i].resolve === fn) {
        waits.splice(i, 1)
      }
    }
    if (waits.length < 1) {
      this.waits.delete(key)
    }
  }

  getPreference(): IPublicModelPreference {
    return this.preference
  }
}
