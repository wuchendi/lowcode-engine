import type { ComponentType } from 'react'
import type { ComponentMeta } from '../model'
import type {
  AssetsJson,
  ComponentAction,
  ContextMenuAction,
  ContextMenuItem,
  Dispose,
  MetadataTransducer,
  NpmInfo,
} from '../type'

export interface Material {
  /**
   * get map of components
   */
  get componentsMap(): {
    [key: string]: NpmInfo | ComponentType<any> | object
  }

  /**
   * set data for Assets
   * @returns void
   */
  setAssets(assets: AssetsJson): Promise<void>

  /**
   * get AssetsJson data
   * @returns AssetsJson
   */
  getAssets(): AssetsJson | undefined

  /**
   * load Assets incrementally, and will merge this with exiting assets
   * @param incrementalAssets
   * @returns
   */
  loadIncrementalAssets(incrementalAssets: AssetsJson): void

  /**
   * register transducer to process component meta, which will be
   * excuted during component meta`s initialization
   * @param transducer
   * @param level
   */
  registerMetadataTransducer(
    transducer: MetadataTransducer,
    level?: number,
  ): Dispose

  /**
   * get component meta by component name
   * @param componentName
   * @returns
   */
  getComponentMeta(componentName: string): ComponentMeta | null

  /**
   * get map of all component metas
   */
  getComponentMetasMap(): Map<string, ComponentMeta>

  /**
   * add an action button in canvas context menu area
   * @param action
   * @example
   * ```ts
   * definePlugin({
   *   name: 'removeCopyAction',
   *   setup(ctx) {
   *     ctx.material.removeBuiltinComponentAction('copy')
   *   },
   * })
   * ```
   */
  addBuiltinComponentAction(action: ComponentAction): Dispose

  /**
   * remove a builtin action button from canvas context menu area
   * @param name
   */
  removeBuiltinComponentAction(name: string): Dispose

  /**
   * modify a builtin action button in canvas context menu area
   * @param actionName
   * @param handle
   */
  modifyBuiltinComponentAction(
    actionName: string,
    handle: (action: ComponentAction) => void,
  ): Dispose

  /**
   * add callback for assets changed event
   * @param fn
   */
  onChangeAssets(fn: () => void): Dispose

  /**
   * Refresh componentMetasMap, which rebuilds the components in the simulator
   * @since v1.1.7
   */
  refreshComponentMetasMap(): void

  /**
   * Add a context menu item
   * @param action
   */
  addContextMenuOption(action: ContextMenuAction): Dispose

  /**
   * Remove a specific context menu item
   * @param name
   */
  removeContextMenuOption(name: string): Dispose

  /**
   * Adjust the context menu layout
   * @param actions
   */
  adjustContextMenuLayout(
    fn: (actions: ContextMenuItem[]) => ContextMenuItem[],
  ): Dispose
}
