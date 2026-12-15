import type { ComponentType } from 'react'
import type { IPublicModelComponentMeta } from '../model'
import type {
  IPublicTypeAssetsJson,
  IPublicTypeComponentAction,
  IPublicTypeContextMenuAction,
  IPublicTypeContextMenuItem,
  IPublicTypeDisposable,
  IPublicTypeMetadataTransducer,
  IPublicTypeNpmInfo,
} from '../type'

export interface IPublicApiMaterial {
  /**
   * get map of components
   */
  get componentsMap(): {
    [key: string]: IPublicTypeNpmInfo | ComponentType<any> | object
  }

  /**
   * set data for Assets
   * @returns void
   */
  setAssets(assets: IPublicTypeAssetsJson): Promise<void>

  /**
   * get AssetsJson data
   * @returns IPublicTypeAssetsJson
   */
  getAssets(): IPublicTypeAssetsJson | undefined

  /**
   * load Assets incrementally, and will merge this with exiting assets
   * @param incrementalAssets
   * @returns
   */
  loadIncrementalAssets(incrementalAssets: IPublicTypeAssetsJson): void

  /**
   * register transducer to process component meta, which will be
   * excuted during component meta`s initialization
   * @param transducer
   * @param level
   */
  registerMetadataTransducer(
    transducer: IPublicTypeMetadataTransducer,
    level?: number,
  ): IPublicTypeDisposable

  /**
   * get all registered metadata transducers
   * @returns {IPublicTypeMetadataTransducer[]}
   */
  getRegisteredMetadataTransducers(): IPublicTypeMetadataTransducer[]

  /**
   * get component meta by component name
   * @param componentName
   * @returns
   */
  getComponentMeta(componentName: string): IPublicModelComponentMeta | null

  /**
   * test if the given object is a ComponentMeta instance or not
   * @param obj
   * @experiemental unstable API, pay extra caution when trying to use it
   */
  isComponentMeta(obj: any): boolean

  /**
   * get map of all component metas
   */
  getComponentMetasMap(): Map<string, IPublicModelComponentMeta>

  /**
   * add an action button in canvas context menu area
   * @param action
   * @example
   * ```ts
   * import { plugins } from '@cdlab996/lowcode-engine';
   * import { IPublicModelPluginContext } from '@cdlab996/lowcode-types';
   *
   * const removeCopyAction = (ctx: IPublicModelPluginContext) => {
   *   return {
   *     async init() {
   *       const { removeBuiltinComponentAction } = ctx.material;
   *       removeBuiltinComponentAction('copy');
   *     }
   *   }
   * };
   * removeCopyAction.pluginName = 'removeCopyAction';
   * await plugins.register(removeCopyAction);
   * ```
   */
  addBuiltinComponentAction(
    action: IPublicTypeComponentAction,
  ): IPublicTypeDisposable

  /**
   * remove a builtin action button from canvas context menu area
   * @param name
   */
  removeBuiltinComponentAction(name: string): IPublicTypeDisposable

  /**
   * modify a builtin action button in canvas context menu area
   * @param actionName
   * @param handle
   */
  modifyBuiltinComponentAction(
    actionName: string,
    handle: (action: IPublicTypeComponentAction) => void,
  ): IPublicTypeDisposable

  /**
   * add callback for assets changed event
   * @param fn
   */
  onChangeAssets(fn: () => void): IPublicTypeDisposable

  /**
   * Refresh componentMetasMap, which rebuilds the components in the simulator
   * @since v1.1.7
   */
  refreshComponentMetasMap(): void

  /**
   * Add a context menu item
   * @param action
   */
  addContextMenuOption(
    action: IPublicTypeContextMenuAction,
  ): IPublicTypeDisposable

  /**
   * Remove a specific context menu item
   * @param name
   */
  removeContextMenuOption(name: string): IPublicTypeDisposable

  /**
   * Adjust the context menu layout
   * @param actions
   */
  adjustContextMenuLayout(
    fn: (actions: IPublicTypeContextMenuItem[]) => IPublicTypeContextMenuItem[],
  ): IPublicTypeDisposable
}
