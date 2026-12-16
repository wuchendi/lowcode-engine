import type { EngineConfig } from '@cdlab996/lowcode-engine-core'
import { globalLocale } from '@cdlab996/lowcode-engine-core'
import type { Asset } from '@cdlab996/lowcode-protocol'
import { computed, shallowRef } from '@vue/reactivity'
import type { LibraryItem } from './resources'

export interface CanvasProps {
  designMode?: 'live' | 'design'
  device?: 'mobile' | 'iphone' | string
  deviceClassName?: string
  deviceStyle?: { canvas?: object; viewport?: object }
  locale?: string
  environment?: Asset
  extraEnvironment?: Asset
  library?: LibraryItem[]
  /** The simulator bundle of a renderer package */
  simulatorUrl?: Asset
  theme?: Asset
  componentsAsset?: Asset
  // @TODO add types
  /** The request handlers of the data sources, by type */
  requestHandlersMap?: any
  [key: string]: any
}

/**
 * The options of the canvas. Those that are read as it renders are computed:
 * a change of one option tells only its readers.
 */
export class CanvasOptions {
  private readonly props = shallowRef<CanvasProps>({})

  /** What the view of the canvas gave last */
  private viewProps?: CanvasProps

  constructor(private readonly config: EngineConfig) {}

  /** All of them; changes with each option. */
  get all(): CanvasProps {
    return this.props.value
  }

  /** Those set before stay, like the environment, for the next frames too. */
  assign(props: CanvasProps) {
    this.props.value = { ...this.props.value, ...props }
  }

  /**
   * The props of the view, the defaults of the options: what was set before
   * the view was there stays, and later what the view does not change.
   */
  assignFromView(props: CanvasProps) {
    const { viewProps, all } = this
    this.assign(
      Object.fromEntries(
        Object.entries(props).filter(([key, value]) =>
          viewProps ? viewProps[key] !== value : !(key in all),
        ),
      ),
    )
    this.viewProps = props
  }

  get(key: string): any {
    const value = this.props.value[key]
    if (key !== 'device') return value
    return this.config.get('deviceMapper')?.transform?.(value) || value
  }

  private readonly _device = computed(
    (): string => this.get('device') || 'default',
  )

  get device() {
    return this._device.value
  }

  private readonly _deviceClassName = computed(() => this.all.deviceClassName)

  get deviceClassName() {
    return this._deviceClassName.value
  }

  private readonly _deviceStyle = computed(() => this.all.deviceStyle)

  get deviceStyle() {
    return this._deviceStyle.value
  }

  private readonly _designMode = computed(() => this.all.designMode || 'design')

  get designMode() {
    return this._designMode.value
  }

  private readonly _locale = computed(
    (): string => this.all.locale || globalLocale.getLocale(),
  )

  get locale() {
    return this._locale.value
  }

  private readonly _requestHandlers = computed(
    () => this.all.requestHandlersMap || undefined,
  )

  get requestHandlers() {
    return this._requestHandlers.value
  }

  private readonly _componentsAsset = computed(() => this.all.componentsAsset)

  get componentsAsset() {
    return this._componentsAsset.value
  }
}
