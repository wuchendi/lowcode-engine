import type { EngineConfig, EventBus } from '@cdlab996/lowcode-engine-core'
import {
  AssetsToken,
  ConfigToken,
  EventsToken,
} from '@cdlab996/lowcode-engine-core'
import type { Container } from '@cdlab996/lowcode-shared'
import { createToken } from '@cdlab996/lowcode-shared'
import type {
  IPublicEnumTransformStage,
  IPublicModelDragObject,
  IPublicModelLocateEvent,
  IPublicModelScroller,
  IPublicTypeComponentAction,
  IPublicTypeComponentMetadata,
  IPublicTypeLocationData,
  IPublicTypeNpmInfo,
  IPublicTypeProjectSchema,
  IPublicTypePropsList,
  IPublicTypePropsMap,
  IPublicTypePropsTransducer,
  IPublicTypeScrollable,
  IShellModelFactory,
} from '@cdlab996/lowcode-types'
import type { IPublicTypeAssetsJson } from '@cdlab996/lowcode-utils'
import {
  isDragNodeDataObject,
  isDragNodeObject,
  isLocationChildrenDetail,
  isNodeSchema,
  Logger,
  mergeAssets,
} from '@cdlab996/lowcode-utils'
import { computed, shallowRef, triggerRef } from '@vue/reactivity'
import type { ComponentType } from 'react'
import { BemToolsManager } from '../builtin-simulator/bem-tools/manager'
import { ComponentActions } from '../component-actions'
import type { IComponentMeta } from '../component-meta'
import { ComponentMeta } from '../component-meta'
import type { IContextMenuActions } from '../context-menu-actions'
import { ContextMenuActions } from '../context-menu-actions'
import type { DocumentModel, INode, Node } from '../document'
import { insertChildren } from '../document'
import type { IProject } from '../project'
import { Project } from '../project'
import type { Component, INodeSelector } from '../simulator'
import { ActiveTracker } from './active-tracker'
import { Detecting } from './detecting'
import type { IDragon } from './dragon'
import { Dragon } from './dragon'
import { DropLocation } from './location'
import type { OffsetObserver } from './offset-observer'
import { createOffsetObserver } from './offset-observer'
import { Scroller } from './scroller'
import type { ISettingTopEntry } from './setting'
import { SettingTopEntry } from './setting'

const logger = new Logger({ level: 'warn', bizName: 'designer' })

export const DesignerToken = createToken<Designer>('designer')

export interface DesignerProps {
  [key: string]: any
  /** The services of the engine the designer belongs to */
  services: Container
  shellModelFactory: IShellModelFactory
  className?: string
  style?: object
  defaultSchema?: IPublicTypeProjectSchema
  hotkeys?: object
  viewName?: string
  simulatorProps?: Record<string, any> | ((document: DocumentModel) => object)
  simulatorComponent?: ComponentType<any>
  dragGhostComponent?: ComponentType<{ designer: IDesigner }>
  suspensed?: boolean
  componentMetadatas?: IPublicTypeComponentMetadata[]
  globalComponentActions?: IPublicTypeComponentAction[]
  onMount?: (designer: Designer) => void
  onDragstart?: (e: IPublicModelLocateEvent) => void
  onDrag?: (e: IPublicModelLocateEvent) => void
  onDragend?: (
    e: { dragObject: IPublicModelDragObject; copy: boolean },
    loc?: DropLocation,
  ) => void
}

export class Designer {
  dragon: IDragon

  readonly viewName: string | undefined

  readonly componentActions: ComponentActions

  readonly contextMenuActions: IContextMenuActions

  readonly activeTracker = new ActiveTracker()

  readonly detecting = new Detecting()

  readonly project: IProject

  readonly services: Container

  readonly config: EngineConfig

  readonly events: EventBus

  readonly bemToolsManager = new BemToolsManager(this)

  readonly shellModelFactory: IShellModelFactory

  private _dropLocation?: DropLocation

  private propsReducers = new Map<
    IPublicEnumTransformStage,
    IPublicTypePropsTransducer[]
  >()

  private _lostComponentMetasMap = new Map<string, ComponentMeta>()

  private props?: DesignerProps

  private oobxList: OffsetObserver[] = []

  private selectionDispose: undefined | (() => void)

  private readonly _componentMetasMap = shallowRef(
    new Map<string, IComponentMeta>(),
  )

  private readonly _simulatorComponent = shallowRef<
    ComponentType<any> | undefined
  >()

  private readonly _simulatorProps = shallowRef<
    Record<string, any> | ((project: IProject) => object) | undefined
  >()

  private readonly _suspensed = shallowRef(false)

  get currentDocument() {
    return this.project.currentDocument
  }

  get currentHistory() {
    return this.currentDocument?.history
  }

  get currentSelection() {
    return this.currentDocument?.selection
  }

  constructor(props: DesignerProps) {
    const { services, viewName, shellModelFactory } = props
    this.services = services
    this.config = services.get(ConfigToken)
    this.events = services.get(EventsToken)
    this.componentActions = new ComponentActions(this.config)
    this.viewName = viewName
    this.shellModelFactory = shellModelFactory
    this.setProps(props)

    this.project = new Project(this, props.defaultSchema, viewName)

    this.dragon = new Dragon(this)
    this.dragon.onDragstart((e) => {
      this.detecting.enable = false
      const { dragObject } = e
      if (isDragNodeObject(dragObject)) {
        if (dragObject.nodes.length === 1) {
          if (dragObject.nodes[0].parent) {
            // ensure current selecting
            dragObject.nodes[0].select()
          } else {
            this.currentSelection?.clear()
          }
        }
      } else {
        this.currentSelection?.clear()
      }
      if (this.props?.onDragstart) {
        this.props.onDragstart(e)
      }
      this.postEvent('dragstart', e)
    })

    this.contextMenuActions = new ContextMenuActions(this)

    this.dragon.onDrag((e) => {
      if (this.props?.onDrag) {
        this.props.onDrag(e)
      }
      this.postEvent('drag', e)
    })

    this.dragon.onDragend((e) => {
      const { dragObject, copy } = e
      logger.debug('onDragend: dragObject ', dragObject, ' copy ', copy)
      const loc = this._dropLocation
      if (loc) {
        if (
          isLocationChildrenDetail(loc.detail) &&
          loc.detail.valid !== false
        ) {
          let nodes: INode[] | undefined
          if (isDragNodeObject(dragObject)) {
            nodes = insertChildren(
              loc.target,
              [...dragObject.nodes],
              loc.detail.index,
              copy,
            )
          } else if (isDragNodeDataObject(dragObject)) {
            // process nodeData
            const nodeData = Array.isArray(dragObject.data)
              ? dragObject.data
              : [dragObject.data]
            const isNotNodeSchema = nodeData.find((item) => !isNodeSchema(item))
            if (isNotNodeSchema) {
              return
            }
            nodes = insertChildren(loc.target, nodeData, loc.detail.index)
          }
          if (nodes) {
            loc.document?.selection.selectAll(nodes.map((o) => o.id))
            setTimeout(() => this.activeTracker.track(nodes![0]), 10)
          }
        }
      }
      if (this.props?.onDragend) {
        this.props.onDragend(e, loc)
      }
      this.postEvent('dragend', e, loc)
      this.detecting.enable = true
    })

    this.activeTracker.onChange(({ node, detail }) => {
      node.document?.simulator?.scrollToNode(node, detail)
    })

    let historyDispose: undefined | (() => void)
    const setupHistory = () => {
      if (historyDispose) {
        historyDispose()
        historyDispose = undefined
      }
      this.postEvent('history.change', this.currentHistory)
      if (this.currentHistory) {
        const { currentHistory } = this
        historyDispose = currentHistory.onStateChange(() => {
          this.postEvent('history.change', currentHistory)
        })
      }
    }
    this.project.onCurrentDocumentChange(() => {
      this.postEvent('current-document.change', this.currentDocument)
      this.postEvent('selection.change', this.currentSelection)
      this.postEvent('history.change', this.currentHistory)
      this.setupSelection()
      setupHistory()
    })
    this.postEvent('init', this)
    this.setupSelection()
    setupHistory()
  }

  setupSelection = () => {
    if (this.selectionDispose) {
      this.selectionDispose()
      this.selectionDispose = undefined
    }
    const { currentSelection } = this
    // TODO: avoid selecting the Page component and select its first child by default; add a rule or check Live mode
    if (
      currentSelection &&
      currentSelection.selected.length === 0 &&
      this.simulatorProps?.designMode === 'live'
    ) {
      const rootNodeChildrens =
        this.currentDocument?.rootNode?.getChildren()?.children
      if (rootNodeChildrens && rootNodeChildrens.length > 0) {
        currentSelection.select(rootNodeChildrens[0].id)
      }
    }
    this.postEvent('selection.change', currentSelection)
    if (currentSelection) {
      this.selectionDispose = currentSelection.onSelectionChange(() => {
        this.postEvent('selection.change', currentSelection)
      })
    }
  }

  postEvent(event: string, ...args: any[]) {
    this.events.emit(`designer.${event}`, ...args)
  }

  get dropLocation() {
    return this._dropLocation
  }

  /**
   * Create the insertion location; consider moving this into dragon
   */
  createLocation(locationData: IPublicTypeLocationData<INode>): DropLocation {
    const loc = new DropLocation(locationData)
    if (
      this._dropLocation &&
      this._dropLocation.document &&
      this._dropLocation.document !== loc.document
    ) {
      this._dropLocation.document.dropLocation = null
    }
    this._dropLocation = loc
    this.postEvent('dropLocation.change', loc)
    if (loc.document) {
      loc.document.dropLocation = loc
    }
    this.activeTracker.track({ node: loc.target, detail: loc.detail })
    return loc
  }

  /**
   * Clear the insertion location
   */
  clearLocation() {
    if (this._dropLocation && this._dropLocation.document) {
      this._dropLocation.document.dropLocation = null
    }
    this.postEvent('dropLocation.change', undefined)
    this._dropLocation = undefined
  }

  createScroller(scrollable: IPublicTypeScrollable): IPublicModelScroller {
    return new Scroller(scrollable)
  }

  createOffsetObserver(nodeInstance: INodeSelector): OffsetObserver | null {
    const oobx = createOffsetObserver(nodeInstance)
    this.clearOobxList()
    if (oobx) {
      this.oobxList.push(oobx)
    }
    return oobx
  }

  private clearOobxList(force?: boolean) {
    let l = this.oobxList.length
    if (l > 20 || force) {
      while (l-- > 0) {
        if (this.oobxList[l].isPurged()) {
          this.oobxList.splice(l, 1)
        }
      }
    }
  }

  touchOffsetObserver() {
    this.clearOobxList(true)
    this.oobxList.forEach((item) => item.compute())
  }

  createSettingEntry(nodes: INode[]): ISettingTopEntry {
    return new SettingTopEntry(nodes)
  }

  setProps(nextProps: Partial<DesignerProps>) {
    const props = { ...this.props, ...nextProps } as DesignerProps
    if (this.props) {
      // check hotkeys
      // TODO:
      // check simulatorConfig
      if (props.simulatorComponent !== this.props.simulatorComponent) {
        this._simulatorComponent.value = props.simulatorComponent
      }
      if (props.simulatorProps !== this.props.simulatorProps) {
        this._simulatorProps.value = props.simulatorProps
        // Re-run setupSelection
        if (
          (props.simulatorProps as any)?.designMode !==
          (this.props.simulatorProps as any)?.designMode
        ) {
          this.setupSelection()
        }
      }
      if (props.suspensed !== this.props.suspensed && props.suspensed != null) {
        this.suspensed = props.suspensed
      }
      if (
        props.componentMetadatas !== this.props.componentMetadatas &&
        props.componentMetadatas != null
      ) {
        this.buildComponentMetasMap(props.componentMetadatas)
      }
    } else {
      // init hotkeys
      // todo:
      // init simulatorConfig
      if (props.simulatorComponent) {
        this._simulatorComponent.value = props.simulatorComponent
      }
      if (props.simulatorProps) {
        this._simulatorProps.value = props.simulatorProps
      }
      // init suspensed
      if (props.suspensed != null) {
        this.suspensed = props.suspensed
      }
      if (props.componentMetadatas != null) {
        this.buildComponentMetasMap(props.componentMetadatas)
      }
    }
    this.props = props
  }

  async loadIncrementalAssets(
    incrementalAssets: IPublicTypeAssetsJson,
  ): Promise<void> {
    const { components, packages } = incrementalAssets
    components && this.buildComponentMetasMap(components)
    if (packages) {
      await this.project.simulator?.setupComponents(packages)
    }

    if (components) {
      // Merge assets
      const assets = this.services.get(AssetsToken)
      // Some assets need a second network download, so await completion before emitting the event
      await assets.set(
        mergeAssets(
          assets.value ?? ({ components: [] } as never),
          incrementalAssets,
        ),
      )
    }
    // TODO: this touches prototype.view; remove it once the renderer changes how the vc view is obtained
    this.refreshComponentMetasMap()
    // Emit an event after the incremental assets are loaded so plugins can listen and react
    this.events.emit('designer.incrementalAssetsReady')
  }

  /**
   * Refresh componentMetasMap, which indirectly triggers buildComponents in the simulator
   */
  refreshComponentMetasMap() {
    triggerRef(this._componentMetasMap)
  }

  get(key: string): any {
    return this.props?.[key]
  }

  get simulatorComponent(): ComponentType<any> | undefined {
    return this._simulatorComponent.value
  }

  private readonly _resolvedSimulatorProps = computed(() => {
    const props = this._simulatorProps.value
    return (typeof props === 'function' ? props(this.project) : props) || {}
  })

  get simulatorProps(): Record<string, any> {
    return this._resolvedSimulatorProps.value
  }

  private readonly _projectSimulatorProps = computed(() => ({
    ...this.simulatorProps,
    project: this.project,
    designer: this,
    onMount: (simulator: any) => {
      this.project.mountSimulator(simulator)
    },
  }))

  /**
   * Props passed to the simulator
   */
  get projectSimulatorProps(): any {
    return this._projectSimulatorProps.value
  }

  get suspensed(): boolean {
    return this._suspensed.value
  }

  set suspensed(flag: boolean) {
    this._suspensed.value = flag
    // Todo afterwards...
    if (flag) {
      // this.project.suspensed = true?
    }
  }

  get schema(): IPublicTypeProjectSchema {
    return this.project.getSchema()
  }

  setSchema(schema?: IPublicTypeProjectSchema) {
    this.project.load(schema)
  }

  buildComponentMetasMap(metas: IPublicTypeComponentMetadata[]) {
    metas.forEach((data) => this.createComponentMeta(data))
  }

  createComponentMeta(
    data: IPublicTypeComponentMetadata,
  ): IComponentMeta | null {
    const key = data.componentName
    if (!key) {
      return null
    }
    let meta = this._componentMetasMap.value.get(key)
    if (meta) {
      meta.setMetadata(data)

      this._componentMetasMap.value.set(key, meta)
    } else {
      meta = this._lostComponentMetasMap.get(key)

      if (meta) {
        meta.setMetadata(data)
        this._lostComponentMetasMap.delete(key)
      } else {
        meta = new ComponentMeta(this, data)
      }

      this._componentMetasMap.value.set(key, meta)
    }
    return meta
  }

  getGlobalComponentActions(): IPublicTypeComponentAction[] | null {
    return this.props?.globalComponentActions || null
  }

  getComponentMeta(
    componentName: string,
    generateMetadata?: () => IPublicTypeComponentMetadata | null,
  ): IComponentMeta {
    if (this._componentMetasMap.value.has(componentName)) {
      return this._componentMetasMap.value.get(componentName)!
    }

    if (this._lostComponentMetasMap.has(componentName)) {
      return this._lostComponentMetasMap.get(componentName)!
    }

    const meta = new ComponentMeta(this, {
      componentName,
      ...(generateMetadata ? generateMetadata() : null),
    })

    this._lostComponentMetasMap.set(componentName, meta)

    return meta
  }

  getComponentMetasMap() {
    return this._componentMetasMap.value
  }

  private readonly _componentsMap = computed(() => {
    const maps: any = {}
    this._componentMetasMap.value.forEach((config, key) => {
      const metaData = config.getMetadata()
      if (metaData.devMode === 'lowCode') {
        maps[key] = metaData.schema
      } else {
        const { view } = config.advanced
        if (view) {
          maps[key] = view
        } else {
          maps[key] = config.npm
        }
      }
    })
    return maps
  })

  get componentsMap(): {
    [key: string]: IPublicTypeNpmInfo | Component
  } {
    return this._componentsMap.value
  }

  transformProps(
    props: IPublicTypePropsMap | IPublicTypePropsList,
    node: Node,
    stage: IPublicEnumTransformStage,
  ): IPublicTypePropsMap | IPublicTypePropsList {
    if (Array.isArray(props)) {
      // current not support, make this future
      return props
    }

    const reducers = this.propsReducers.get(stage)
    if (!reducers) {
      return props
    }

    return reducers.reduce((xprops, reducer: IPublicTypePropsTransducer) => {
      try {
        return reducer(xprops, node.internalToShellNode() as any, { stage })
      } catch (e) {
        // todo: add log
        console.warn(e)
        return xprops
      }
    }, props)
  }

  addPropsReducer(
    reducer: IPublicTypePropsTransducer,
    stage: IPublicEnumTransformStage,
  ) {
    if (!reducer) {
      logger.error('reducer is not available')
      return
    }
    const reducers = this.propsReducers.get(stage)
    if (reducers) {
      reducers.push(reducer)
    } else {
      this.propsReducers.set(stage, [reducer])
    }
  }

  dispose() {
    this.dragon.dispose()
    this.contextMenuActions.dispose()
    this.project.dispose()
    for (const observer of this.oobxList.splice(0)) observer.purge()
  }
}

export interface IDesigner extends Designer {}
