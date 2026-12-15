import type { ISkeleton } from '@cdlab996/lowcode-editor-skeleton'
import { SkeletonEvents } from '@cdlab996/lowcode-editor-skeleton'
import type { Disposables } from '@cdlab996/lowcode-shared'
import type {
  IPublicApiSkeleton,
  IPublicModelSkeletonItem,
  IPublicTypeConfigTransducer,
  IPublicTypeDisposable,
  IPublicTypeSkeletonConfig,
  IPublicTypeWidgetConfigArea,
} from '@cdlab996/lowcode-types'
import { SkeletonItem } from '../model/skeleton-item'
import { skeletonSymbol } from '../symbols'

const innerSkeletonSymbol = Symbol('skeleton')

export class Skeleton implements IPublicApiSkeleton {
  private readonly [innerSkeletonSymbol]: ISkeleton
  private readonly pluginName: string

  get [skeletonSymbol](): ISkeleton {
    return this[innerSkeletonSymbol]
  }

  constructor(
    skeleton: ISkeleton,
    pluginName: string,
    private readonly disposables?: Disposables,
  ) {
    this[innerSkeletonSymbol] = skeleton
    this.pluginName = pluginName
  }

  /**
   * Add a panel instance
   * @param config
   * @param extraConfig
   * @returns
   */
  add(
    config: IPublicTypeSkeletonConfig,
    extraConfig?: Record<string, any>,
  ): IPublicModelSkeletonItem | undefined {
    const configWithName = {
      ...config,
      pluginName: this.pluginName,
    }
    const item = this[skeletonSymbol].add(configWithName, extraConfig)
    if (item) {
      // An item of that name may be there already, from another plugin
      if (item.config?.pluginName === this.pluginName)
        this.disposables?.add(() => this[skeletonSymbol].removeWidget(item))
      return new SkeletonItem(item)
    }
  }

  /**
   * Remove a panel instance
   * @param config
   * @returns
   */
  remove(config: IPublicTypeSkeletonConfig): number | undefined {
    const { area, name } = config
    const skeleton = this[skeletonSymbol]
    if (!normalizeArea(area)) {
      return
    }
    skeleton[normalizeArea(area)].container?.remove(name)
  }

  getAreaItems(
    areaName: IPublicTypeWidgetConfigArea,
  ): IPublicModelSkeletonItem[] {
    return this[skeletonSymbol][normalizeArea(areaName)].container.items?.map(
      (d) => new SkeletonItem(d),
    )
  }

  getPanel(name: string) {
    const item = this[skeletonSymbol].getPanel(name)
    if (!item) {
      return
    }

    return new SkeletonItem(item)
  }

  /**
   * Show a panel
   * @param name
   */
  showPanel(name: string) {
    this[skeletonSymbol].getPanel(name)?.show()
  }

  /**
   * Hide a panel
   * @param name
   */
  hidePanel(name: string) {
    this[skeletonSymbol].getPanel(name)?.hide()
  }

  /**
   * Show a widget
   * @param name
   */
  showWidget(name: string) {
    this[skeletonSymbol].getWidget(name)?.show()
  }

  /**
   * enable widget
   * @param name
   */
  enableWidget(name: string) {
    this[skeletonSymbol].getWidget(name)?.enable?.()
  }

  /**
   * Hide a widget
   * @param name
   */
  hideWidget(name: string) {
    this[skeletonSymbol].getWidget(name)?.hide()
  }

  /**
   * Disable a widget so it cannot be clicked
   * @param name
   */
  disableWidget(name: string) {
    this[skeletonSymbol].getWidget(name)?.disable?.()
  }

  /**
   * show area
   * @param areaName name of area
   */
  showArea(areaName: string) {
    ;(this[skeletonSymbol] as any)[areaName]?.show()
  }

  /**
   * hide area
   * @param areaName name of area
   */
  hideArea(areaName: string) {
    ;(this[skeletonSymbol] as any)[areaName]?.hide()
  }

  /**
   * Listen to the panel show event
   * @param listener
   * @returns
   */
  onShowPanel(
    listener: (paneName: string, panel: IPublicModelSkeletonItem) => void,
  ): IPublicTypeDisposable {
    return this.listen(SkeletonEvents.PANEL_SHOW, listener)
  }

  onDisableWidget(listener: (...args: any[]) => void): IPublicTypeDisposable {
    return this.listen(SkeletonEvents.WIDGET_DISABLE, listener)
  }

  onEnableWidget(listener: (...args: any[]) => void): IPublicTypeDisposable {
    return this.listen(SkeletonEvents.WIDGET_ENABLE, listener)
  }

  /**
   * Listen to the panel hide event
   * @param listener
   * @returns
   */
  onHidePanel(listener: (...args: any[]) => void): IPublicTypeDisposable {
    return this.listen(SkeletonEvents.PANEL_HIDE, listener)
  }

  /**
   * Listen to the widget show event
   * @param listener
   * @returns
   */
  onShowWidget(listener: (...args: any[]) => void): IPublicTypeDisposable {
    return this.listen(SkeletonEvents.WIDGET_SHOW, listener)
  }

  /**
   * Listen to the widget hide event
   * @param listener
   * @returns
   */
  onHideWidget(listener: (...args: any[]) => void): IPublicTypeDisposable {
    return this.listen(SkeletonEvents.WIDGET_HIDE, listener)
  }

  registerConfigTransducer(
    fn: IPublicTypeConfigTransducer,
    level: number,
    id?: string,
  ) {
    const unregister = this[skeletonSymbol].registerConfigTransducer(
      fn,
      level,
      id,
    )
    this.disposables?.add(unregister)
  }

  private listen(
    event: SkeletonEvents,
    listener: (name: string, item: IPublicModelSkeletonItem) => void,
  ): IPublicTypeDisposable {
    const off = this[skeletonSymbol].events.on(
      event,
      (name: string, item: any) => listener(name, new SkeletonItem(item)),
    )
    return this.disposables?.add(off) ?? off
  }
}

function normalizeArea(
  area: IPublicTypeWidgetConfigArea | undefined,
):
  | 'leftArea'
  | 'rightArea'
  | 'topArea'
  | 'toolbar'
  | 'mainArea'
  | 'bottomArea'
  | 'leftFixedArea'
  | 'leftFloatArea'
  | 'stages'
  | 'subTopArea' {
  switch (area) {
    case 'leftArea':
    case 'left':
      return 'leftArea'
    case 'rightArea':
    case 'right':
      return 'rightArea'
    case 'topArea':
    case 'top':
      return 'topArea'
    case 'toolbar':
      return 'toolbar'
    case 'mainArea':
    case 'main':
    case 'center':
    case 'centerArea':
      return 'mainArea'
    case 'bottomArea':
    case 'bottom':
      return 'bottomArea'
    case 'leftFixedArea':
      return 'leftFixedArea'
    case 'leftFloatArea':
      return 'leftFloatArea'
    case 'stages':
      return 'stages'
    case 'subTopArea':
      return 'subTopArea'
    default:
      throw new Error(`${area} not supported`)
  }
}
