import type { IPublicModelSkeletonItem } from '../model'
import type {
  IPublicTypeConfigTransducer,
  IPublicTypeDisposable,
  IPublicTypeSkeletonConfig,
  IPublicTypeWidgetConfigArea,
} from '../type'

export interface IPublicApiSkeleton {
  /**
   * add a new panel
   * @param config
   * @param extraConfig
   * @returns
   */
  add(
    config: IPublicTypeSkeletonConfig,
    extraConfig?: Record<string, any>,
  ): IPublicModelSkeletonItem | undefined

  /**
   * remove a panel
   * @param config
   * @returns
   */
  remove(config: IPublicTypeSkeletonConfig): number | undefined

  /**
   * Get all panel instances in an area
   * @param areaName IPublicTypeWidgetConfigArea
   */
  getAreaItems(
    areaName: IPublicTypeWidgetConfigArea,
  ): IPublicModelSkeletonItem[] | undefined

  /**
   * Get a panel instance
   * @param name panel name
   * @since v1.1.10
   */
  getPanel(name: string): IPublicModelSkeletonItem | undefined

  /**
   * show panel by name
   * @param name
   */
  showPanel(name: string): void

  /**
   * hide panel by name
   * @param name
   */
  hidePanel(name: string): void

  /**
   * show widget by name
   * @param name
   */
  showWidget(name: string): void

  /**
   * enable widget by name
   * @param name
   */
  enableWidget(name: string): void

  /**
   * hide widget by name
   * @param name
   */
  hideWidget(name: string): void

  /**
   * disable widget，and make it not responding any click event.
   * @param name
   */
  disableWidget(name: string): void

  /**
   * show area
   * @param areaName name of area
   */
  showArea(areaName: string): void

  /**
   * hide area
   * @param areaName name of area
   */
  hideArea(areaName: string): void

  /**
   * set callback for panel shown event
   * @param listener
   * @returns
   */
  onShowPanel(
    listener: (paneName?: string, panel?: IPublicModelSkeletonItem) => void,
  ): IPublicTypeDisposable

  /**
   * set callback for panel hidden event
   * @param listener
   * @returns
   */
  onHidePanel(
    listener: (paneName?: string, panel?: IPublicModelSkeletonItem) => void,
  ): IPublicTypeDisposable

  /**
   * Listen for the widget disable event
   * @param listener
   */
  onDisableWidget(
    listener: (paneName?: string, panel?: IPublicModelSkeletonItem) => void,
  ): IPublicTypeDisposable

  /**
   * Listen for the widget enable event
   * @param listener
   */
  onEnableWidget(
    listener: (paneName?: string, panel?: IPublicModelSkeletonItem) => void,
  ): IPublicTypeDisposable

  /**
   * set callback for widget shown event
   * @param listener
   * @returns
   */
  onShowWidget(
    listener: (paneName?: string, panel?: IPublicModelSkeletonItem) => void,
  ): IPublicTypeDisposable

  /**
   * set callback for widget hidden event
   * @param listener
   * @returns
   */
  onHideWidget(
    listener: (paneName?: string, panel?: IPublicModelSkeletonItem) => void,
  ): IPublicTypeDisposable

  /**
   * Registers a configuration transducer for a panel.
   * @param {IPublicTypeConfigTransducer} transducer
   *   - The transducer function to be registered. This function takes a configuration object (of type IPublicTypeSkeletonConfig) as input and returns a modified configuration object.
   *
   * @param {number} level
   *   - The priority level of the transducer. Transducers with higher priority levels are executed first.
   *
   * @param {string} [id]
   *   - (Optional) A unique identifier for the transducer. Used for referencing or manipulating a specific transducer when needed.
   */
  registerConfigTransducer(
    transducer: IPublicTypeConfigTransducer,
    level: number,
    id?: string,
  ): IPublicTypeDisposable
}
