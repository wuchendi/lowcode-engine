import type { IDesigner } from '@cdlab996/lowcode-designer'
import { isComponentMeta } from '@cdlab996/lowcode-designer'
import { AssetsToken } from '@cdlab996/lowcode-engine-core'
import type { Disposables } from '@cdlab996/lowcode-shared'
import type {
  IPublicApiMaterial,
  IPublicModelComponentMeta,
  IPublicTypeAssetsJson,
  IPublicTypeComponentAction,
  IPublicTypeComponentMetadata,
  IPublicTypeContextMenuAction,
  IPublicTypeContextMenuItem,
  IPublicTypeDisposable,
  IPublicTypeMetadataTransducer,
  IPublicTypeNpmInfo,
} from '@cdlab996/lowcode-types'
import type { ComponentType } from 'react'
import { ComponentMeta as ShellComponentMeta } from '../model'
import { designerSymbol } from '../symbols'

export class Material implements IPublicApiMaterial {
  private readonly [designerSymbol]: IDesigner

  constructor(
    designer: IDesigner,
    private readonly disposables?: Disposables,
  ) {
    this[designerSymbol] = designer
  }

  private own(release: IPublicTypeDisposable): IPublicTypeDisposable {
    return this.disposables?.add(release) ?? release
  }

  private get assets() {
    return this[designerSymbol].services.get(AssetsToken)
  }

  /**
   * Get the component map
   */
  get componentsMap(): {
    [key: string]: IPublicTypeNpmInfo | ComponentType<any> | object
  } {
    return this[designerSymbol].componentsMap
  }

  /**
   * Set the assets
   * @param assets
   * @returns
   */
  async setAssets(assets: IPublicTypeAssetsJson) {
    await this.assets.set(assets)
  }

  /**
   * Get the assets
   * @returns
   */
  getAssets(): IPublicTypeAssetsJson | undefined {
    return this.assets.value
  }

  /**
   * Load incremental assets, merged into the existing ones
   * @param incrementalAssets
   * @returns
   */
  loadIncrementalAssets(incrementalAssets: IPublicTypeAssetsJson) {
    return this[designerSymbol].loadIncrementalAssets(incrementalAssets)
  }

  /**
   * Register a component metadata pipeline function
   * @param transducer
   * @param level
   */
  registerMetadataTransducer = (
    transducer: IPublicTypeMetadataTransducer,
    level?: number,
  ) => {
    return this.own(
      this[designerSymbol].componentActions.registerMetadataTransducer(
        transducer,
        level,
      ),
    )
  }

  /**
   * Get all component metadata pipeline functions
   * @returns
   */
  getRegisteredMetadataTransducers() {
    return this[
      designerSymbol
    ].componentActions.getRegisteredMetadataTransducers()
  }

  /**
   * Get the component metadata with the given name
   * @param componentName
   * @returns
   */
  getComponentMeta(componentName: string): IPublicModelComponentMeta | null {
    const innerMeta = this[designerSymbol].getComponentMeta(componentName)
    return ShellComponentMeta.create(innerMeta)
  }

  /**
   * create an instance of ComponentMeta by given metadata
   * @param metadata
   * @returns
   */
  createComponentMeta(metadata: IPublicTypeComponentMetadata) {
    return ShellComponentMeta.create(
      this[designerSymbol].createComponentMeta(metadata),
    )
  }

  /**
   * test if the given object is a ComponentMeta instance or not
   * @param obj
   * @returns
   */
  isComponentMeta(obj: any) {
    return isComponentMeta(obj)
  }

  /**
   * Get all registered component metadata
   * @returns
   */
  getComponentMetasMap(): Map<string, IPublicModelComponentMeta> {
    const map = new Map<string, IPublicModelComponentMeta>()
    const originalMap = this[designerSymbol].getComponentMetasMap()
    for (let componentName of originalMap.keys()) {
      map.set(componentName, this.getComponentMeta(componentName)!)
    }
    return map
  }

  /**
   * Add an extra action to the designer auxiliary layer
   * @param action
   */
  addBuiltinComponentAction = (action: IPublicTypeComponentAction) => {
    return this.own(
      this[designerSymbol].componentActions.addBuiltinComponentAction(action),
    )
  }

  /**
   * Refresh componentMetasMap; can trigger a rebuild of the components in the simulator
   */
  refreshComponentMetasMap = () => {
    this[designerSymbol].refreshComponentMetasMap()
  }

  /**
   * Remove the given action from the designer auxiliary layer
   * @param name
   */
  removeBuiltinComponentAction(name: string) {
    return this.own(
      this[designerSymbol].componentActions.removeBuiltinComponentAction(name),
    )
  }

  /**
   * Modify the given existing action of the designer auxiliary layer
   * @param actionName
   * @param handle
   */
  modifyBuiltinComponentAction(
    actionName: string,
    handle: (action: IPublicTypeComponentAction) => void,
  ) {
    return this.own(
      this[designerSymbol].componentActions.modifyBuiltinComponentAction(
        actionName,
        handle,
      ),
    )
  }

  /**
   * Listen to assets changes
   * @param fn
   */
  onChangeAssets(fn: () => void): IPublicTypeDisposable {
    const dispose = [
      // assets set via setAssets
      this.assets.onChange(fn),
      // assets set incrementally via loadIncrementalAssets
      this[designerSymbol].events.on('designer.incrementalAssetsReady', fn),
    ]

    return this.own(() => {
      for (const release of dispose) release()
    })
  }

  addContextMenuOption(option: IPublicTypeContextMenuAction) {
    return this.own(
      this[designerSymbol].contextMenuActions.addMenuAction(option),
    )
  }

  removeContextMenuOption(name: string) {
    return this.own(
      this[designerSymbol].contextMenuActions.removeMenuAction(name),
    )
  }

  adjustContextMenuLayout(
    fn: (actions: IPublicTypeContextMenuItem[]) => IPublicTypeContextMenuItem[],
  ) {
    return this.own(
      this[designerSymbol].contextMenuActions.adjustMenuLayout(fn),
    )
  }
}
