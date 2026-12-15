import type { IEventBus } from '@cdlab996/lowcode-engine-core'
import {
  createModuleEventBus,
  FocusToken,
  getPublicPath,
  globalLocale,
  HostToken,
  HotkeyToken,
  TransactionsToken,
} from '@cdlab996/lowcode-engine-core'
import { Disposables } from '@cdlab996/lowcode-shared'
import type {
  IPublicModelNode,
  IPublicTypeComponentInstance,
  IPublicTypeComponentMetadata,
  IPublicTypeLocationChildrenDetail,
  IPublicTypeNodeInstance,
  IPublicTypePackage,
  IPublicTypeRect,
} from '@cdlab996/lowcode-types'
import {
  IPublicEnumDragObjectType,
  IPublicEnumTransitionType,
  IPublicTypeLocationDetailType,
} from '@cdlab996/lowcode-types'
import type { Asset, AssetList } from '@cdlab996/lowcode-utils'
import {
  AssetLevel,
  AssetType,
  assetBundle,
  assetItem,
  getClosestNode,
  isDragAnyObject,
  isDragNodeObject,
  isElement,
  isFormEvent,
  isLocationData,
} from '@cdlab996/lowcode-utils'
import {
  computed,
  effect,
  shallowReactive,
  shallowRef,
  stop,
} from '@vue/reactivity'
import { debounce } from 'lodash'
import type {
  CanvasPoint,
  Designer,
  IDesigner,
  ILocateEvent,
} from '../designer'
import {
  getRectTarget,
  isChildInline,
  isRowContainer,
  isShaken,
} from '../designer'
import type { IScroller } from '../designer/scroller'
import type { INode, Node } from '../document'
import { contains, isLowCodeComponent, isRootNode } from '../document'
import type { IProject, Project } from '../project'
import type { Component, DropContainer, ISimulatorHost } from '../simulator'
import { isDOMNodeVisible, isElementNode } from '../utils/misc'
import { createSimulator } from './create-simulator'
import { LiveEditing } from './live-editing/live-editing'
import type { BuiltinSimulatorRenderer } from './renderer'
import ResourceConsumer from './resource-consumer'
import { getClosestClickableNode } from './utils/clickable'
import Viewport from './viewport'

export type LibraryItem = IPublicTypePackage & {
  package: string
  library: string
  urls?: Asset
  editUrls?: Asset
}

export interface DeviceStyleProps {
  canvas?: object
  viewport?: object
}

export interface BuiltinSimulatorProps {
  // Taken from the documentModel
  // suspended?: boolean;
  designMode?: 'live' | 'design' | 'preview' | 'extend' | 'border'
  device?: 'mobile' | 'iphone' | string
  deviceClassName?: string
  environment?: Asset
  // @TODO add types
  /** @property request handler config */
  requestHandlersMap?: any
  extraEnvironment?: Asset
  library?: LibraryItem[]
  simulatorUrl?: Asset
  theme?: Asset
  componentsAsset?: Asset
  // eslint-disable-next-line @typescript-eslint/member-ordering
  [key: string]: any
}

const defaultSimulatorUrl = (() => {
  const publicPath = getPublicPath()
  let urls: string[]
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_, prefix = '', dev] = /^(.+?)(\/js)?\/?$/.exec(publicPath) || []
  if (dev) {
    urls = [
      `${prefix}/css/react-simulator-renderer.css`,
      `${prefix}/js/react-simulator-renderer.js`,
    ]
  } else if (process.env.NODE_ENV === 'production') {
    urls = [
      `${prefix}/react-simulator-renderer.css`,
      `${prefix}/react-simulator-renderer.js`,
    ]
  } else {
    urls = [
      `${prefix}/react-simulator-renderer.css`,
      `${prefix}/react-simulator-renderer.js`,
    ]
  }
  return urls
})()

const defaultEnvironment = [
  assetItem(
    AssetType.JSText,
    'window.React=parent.React;window.ReactDOM=parent.ReactDOM;window.__is_simulator_env__=true;',
    undefined,
    'react',
  ),
  assetItem(
    AssetType.JSText,
    'window.__REACT_DEVTOOLS_GLOBAL_HOOK__ = window.parent.__REACT_DEVTOOLS_GLOBAL_HOOK__;',
  ),
]

export class BuiltinSimulatorHost
  implements ISimulatorHost<BuiltinSimulatorProps>
{
  readonly isSimulator = true

  readonly project: IProject

  readonly designer: IDesigner

  readonly viewport = new Viewport()

  readonly scroller: IScroller

  readonly emitter: IEventBus = createModuleEventBus('BuiltinSimulatorHost')

  readonly componentsConsumer: ResourceConsumer

  readonly injectionConsumer: ResourceConsumer

  readonly i18nConsumer: ResourceConsumer

  /**
   * Whether the canvas renders automatically
   */
  autoRender = true

  get currentDocument() {
    return this.project.currentDocument
  }

  private readonly _renderEnv = computed((): string => {
    return this.get('renderEnv') || 'default'
  })

  get renderEnv(): string {
    return this._renderEnv.value
  }

  private readonly _device = computed((): string => {
    return this.get('device') || 'default'
  })

  get device(): string {
    return this._device.value
  }

  private readonly _locale = computed((): string => {
    return this.get('locale') || globalLocale.getLocale()
  })

  get locale(): string {
    return this._locale.value
  }

  private readonly _deviceClassName = computed((): string | undefined => {
    return this.get('deviceClassName')
  })

  get deviceClassName(): string | undefined {
    return this._deviceClassName.value
  }

  private readonly _designMode = computed((): 'live' | 'design' | 'preview' => {
    // renderer dependency
    // TODO: switch mouse handling according to the design mode
    return this.get('designMode') || 'design'
  })

  get designMode(): 'live' | 'design' | 'preview' {
    return this._designMode.value
  }

  private readonly _requestHandlersMap = computed((): any => {
    // renderer dependency
    // TODO: switch mouse handling according to the design mode
    return this.get('requestHandlersMap') || null
  })

  get requestHandlersMap(): any {
    return this._requestHandlersMap.value
  }

  get thisRequiredInJSE(): boolean {
    return this.designer.config.get('thisRequiredInJSE') ?? true
  }

  get enableStrictNotFoundMode(): any {
    return this.designer.config.get('enableStrictNotFoundMode') ?? false
  }

  get notFoundComponent(): any {
    return this.designer.config.get('notFoundComponent') ?? null
  }

  get faultComponent(): any {
    return this.designer.config.get('faultComponent') ?? null
  }

  get faultComponentMap(): any {
    return this.designer.config.get('faultComponentMap') ?? null
  }

  private readonly _componentsAsset = computed((): Asset | undefined => {
    return this.get('componentsAsset')
  })

  get componentsAsset(): Asset | undefined {
    return this._componentsAsset.value
  }

  private readonly _theme = computed((): Asset | undefined => {
    return this.get('theme')
  })

  get theme(): Asset | undefined {
    return this._theme.value
  }

  private readonly _componentsMap = computed(() => {
    // renderer dependency
    return this.designer.componentsMap
  })

  get componentsMap() {
    return this._componentsMap.value
  }

  private readonly _deviceStyle = computed((): DeviceStyleProps | undefined => {
    return this.get('deviceStyle')
  })

  get deviceStyle(): DeviceStyleProps | undefined {
    return this._deviceStyle.value
  }

  private readonly _props = shallowRef<BuiltinSimulatorProps>({})

  private readonly _contentWindow = shallowRef<Window | undefined>()

  get contentWindow() {
    return this._contentWindow.value
  }

  private readonly _contentDocument = shallowRef<Document | undefined>()

  private readonly _appHelper = shallowRef<any | undefined>()

  get contentDocument() {
    return this._contentDocument.value
  }

  private _renderer?: BuiltinSimulatorRenderer

  get renderer() {
    return this._renderer
  }

  readonly asyncLibraryMap: { [key: string]: {} } = {}

  readonly libraryMap: { [key: string]: string } = {}

  private _iframe?: HTMLIFrameElement

  /**
   * Key of the canvas frame; a new one replaces the frame
   */
  private readonly _frameKey = shallowRef(0)

  get frameKey() {
    return this._frameKey.value
  }

  /**
   * Libraries added after the initial ones
   */
  private addedLibrary: LibraryItem[] = []

  private disableHovering?: () => void

  private disableDetecting?: () => void

  readonly liveEditing = new LiveEditing()

  /** The instances of the nodes, by document */
  private readonly instancesMap = shallowReactive(
    new Map<string, Map<string, IPublicTypeComponentInstance[]>>(),
  )

  private tryScrollAgain: number | null = null

  private _sensorAvailable = true

  /**
   * @see IPublicModelSensor
   */
  get sensorAvailable(): boolean {
    return this._sensorAvailable
  }

  private sensing = false

  private readonly disposables = new Disposables()

  /** What belongs to the content frame in use, released with it */
  private frame = new Disposables()

  constructor(project: Project, designer: Designer) {
    this.project = project
    this.designer = designer
    this.scroller = this.designer.createScroller(this.viewport)
    this.autoRender = !this.designer.config.get('disableAutoRender', false)
    this._appHelper.value = this.designer.config.get('appHelper')
    this.componentsConsumer = new ResourceConsumer<Asset | undefined>(
      () => this.componentsAsset,
    )
    this.injectionConsumer = new ResourceConsumer(() => {
      return {
        appHelper: this._appHelper.value,
      }
    })

    this.disposables.add(
      this.designer.config.onGot('appHelper', (data) => {
        // Fires the injectionConsumer.consume callback after appHelper is changed via config.set
        this._appHelper.value = data
      }),
    )

    this.i18nConsumer = new ResourceConsumer(() => this.project.i18n)
    for (const consumer of [
      this.componentsConsumer,
      this.injectionConsumer,
      this.i18nConsumer,
    ])
      this.disposables.add(() => consumer.dispose())

    const transactions = this.designer.services.get(TransactionsToken)
    this.disposables.add(
      transactions.onStartTransaction(() => {
        this.stopAutoRepaintNode()
      }, IPublicEnumTransitionType.REPAINT),
    )
    // Avoid multiple rerenders when transaction is called in batches
    const rerender = debounce(this.rerender.bind(this), 28)
    this.disposables.add(() => rerender.cancel())
    this.disposables.add(
      transactions.onEndTransaction(() => {
        rerender()
        this.enableAutoRepaintNode()
      }, IPublicEnumTransitionType.REPAINT),
    )
    this.disposables.add(() => this.viewport.dispose())
  }

  stopAutoRepaintNode() {
    this.renderer?.stopAutoRepaintNode()
  }

  enableAutoRepaintNode() {
    this.renderer?.enableAutoRepaintNode()
  }

  /**
   * @see ISimulator
   */
  setProps(props: BuiltinSimulatorProps) {
    // Those of `set`, like the environment, are for the next frames too
    this._props.value = { ...this._props.value, ...props }
  }

  set(key: string, value: any) {
    this._props.value = {
      ...this._props.value,
      [key]: value,
    }
  }

  get(key: string): any {
    if (key === 'device') {
      return (
        this.designer.config
          .get('deviceMapper')
          ?.transform?.(this._props.value.device) || this._props.value.device
      )
    }
    return this._props.value[key]
  }

  /**
   * A Renderer process has connected; set up synchronization
   */
  connect(renderer: BuiltinSimulatorRenderer, fn: () => void): () => void {
    this._renderer = renderer
    return this.effect(fn)
  }

  /**
   * Runs `fn` now and again after what it read of the designer's state
   * changes; returns a disposer. The canvas reads the designer's state
   * through it: its frame has a reactive system of its own.
   */
  effect(fn: () => void): () => void {
    const runner = effect(fn)
    return this.frame.add(() => stop(runner))
  }

  dispose(): void {
    if (this._iframe) this.releaseContentFrame()
    this.disposables.dispose()
  }

  mountViewport(viewport: HTMLElement | null) {
    this.viewport.mount(viewport)
  }

  /**
   * {
   *   "title":"BizCharts",
   *   "package":"bizcharts",
   *   "exportName":"bizcharts",
   *   "version":"4.0.14",
   *   "urls":[
   *      "https://cdn.example.com/bizcharts/4.0.14/BizCharts.js"
   *   ],
   *   "library":"BizCharts"
   * }
   * package: npm package name of the resource
   * exportName: name exported by the UMD bundle, for materials whose define
   *   name differs (e.g. BizCharts exposed as bizcharts)
   * version: version
   * urls: resource URLs, UMD only (.js or .css)
   * library: name the UMD bundle exports directly
   */
  buildLibrary(library?: LibraryItem[]) {
    const _library = library || (this.get('library') as LibraryItem[])
    const libraryAsset: AssetList = []
    const libraryExportList: string[] = []
    const functionCallLibraryExportList: string[] = []

    if (_library && _library.length) {
      _library.forEach((item) => {
        const { exportMode, exportSourceLibrary } = item
        this.libraryMap[item.package] = item.library
        if (item.async) {
          this.asyncLibraryMap[item.package] = item
        }
        if (item.exportName && item.library) {
          libraryExportList.push(
            `Object.defineProperty(window,'${item.exportName}',{get:()=>window.${item.library}});`,
          )
        }
        if (exportMode === 'functionCall' && exportSourceLibrary) {
          functionCallLibraryExportList.push(
            `window["${item.library}"] = window["${exportSourceLibrary}"]("${item.library}", "${item.package}");`,
          )
        }
        if (item.editUrls) {
          libraryAsset.push(item.editUrls)
        } else if (item.urls) {
          libraryAsset.push(item.urls)
        }
      })
    }
    libraryAsset.unshift(
      assetItem(AssetType.JSText, libraryExportList.join('')),
    )
    libraryAsset.push(
      assetItem(AssetType.JSText, functionCallLibraryExportList.join('')),
    )
    return libraryAsset
  }

  rerender() {
    this.designer.refreshComponentMetasMap()
    this.renderer?.rerender?.()
  }

  async mountContentFrame(iframe: HTMLIFrameElement | null): Promise<void> {
    if (!iframe || this._iframe === iframe || this.disposables.disposed) {
      return
    }
    this._iframe = iframe

    this._contentWindow.value = iframe.contentWindow!
    this._contentDocument.value = this._contentWindow.value.document

    const libraryAsset: AssetList = this.buildLibrary([
      ...((this.get('library') as LibraryItem[]) || []),
      ...this.addedLibrary,
    ])

    const vendors = [
      // required & use once
      assetBundle(
        this.get('environment') || defaultEnvironment,
        AssetLevel.Environment,
      ),
      // required & use once
      assetBundle(this.get('extraEnvironment'), AssetLevel.Environment),

      // required & use once
      assetBundle(libraryAsset, AssetLevel.Library),
      // required & TODO: think of update
      assetBundle(this.theme, AssetLevel.Theme),
      // required & use once
      assetBundle(
        this.get('simulatorUrl') || defaultSimulatorUrl,
        AssetLevel.Runtime,
      ),
    ]

    // wait for the iframe content and library injection
    const simulator = createSimulator(this, iframe, vendors)
    this._contentWindow.value.addEventListener('pagehide', () =>
      this.replaceContentFrame(iframe),
    )
    const renderer = await simulator

    // wait for the first consumption of business components, otherwise rendering fails
    await this.componentsConsumer.waitFirstConsume()

    // wait for the runtime context
    await this.injectionConsumer.waitFirstConsume()

    if (Object.keys(this.asyncLibraryMap).length > 0) {
      // Load async libraries
      await renderer.loadAsyncLibrary(this.asyncLibraryMap)
      Object.keys(this.asyncLibraryMap).forEach((key) => {
        delete this.asyncLibraryMap[key]
      })
    }

    // The frame was replaced meanwhile
    if (this._iframe !== iframe) {
      return
    }

    // step 5 ready & render
    renderer.run()

    // init events, overlays
    this.viewport.setScrollTarget(this._contentWindow.value)
    this.setupEvents()

    const { services } = this.designer
    this.frame.add(
      services.get(HostToken).watch(this._contentWindow.value.document),
    )
    this.frame.add(services.get(HotkeyToken).mount(this._contentWindow.value))
    this.frame.add(services.get(FocusToken).mount(this._contentWindow.value))
  }

  /**
   * Replaces a frame whose document is gone (reloaded, or detached): its
   * written document and the renderer do not come back with it.
   */
  private replaceContentFrame(iframe: HTMLIFrameElement) {
    if (this._iframe !== iframe) {
      return
    }
    this.releaseContentFrame()
    this._frameKey.value += 1
  }

  private releaseContentFrame() {
    this._iframe = undefined
    this.liveEditing.saveAndDispose()
    const win = this._contentWindow.value as any
    if (win.SimulatorRenderer) {
      // The renderer disposes itself then; the browser is silent on a detach
      win.dispatchEvent(new Event('beforeunload'))
    }
    this.frame.dispose()
    this.frame = new Disposables()
    this.instancesMap.clear()
  }

  async setupComponents(library: LibraryItem[]) {
    this.addedLibrary = [
      ...this.addedLibrary.filter(
        (added) => !library.some((item) => item.package === added.package),
      ),
      ...library,
    ]
    const libraryAsset: AssetList = this.buildLibrary(library)
    await this.renderer?.load(libraryAsset)
    if (Object.keys(this.asyncLibraryMap).length > 0) {
      // Load async libraries
      await this.renderer?.loadAsyncLibrary(this.asyncLibraryMap)
      Object.keys(this.asyncLibraryMap).forEach((key) => {
        delete this.asyncLibraryMap[key]
      })
    }
  }

  setupEvents() {
    // TODO: Thinkof move events control to simulator renderer
    //       just listen special callback
    // because iframe maybe reload
    this.setupDragAndClick()
    this.setupDetecting()
    this.setupLiveEditing()
    this.setupContextMenu()
  }

  postEvent(eventName: string, ...data: any[]) {
    this.emitter.emit(eventName, ...data)
  }

  setupDragAndClick() {
    const { designer } = this
    const doc = this.contentDocument!

    // TODO: think of lock when edit a node
    // Event routing
    doc.addEventListener(
      'mousedown',
      (downEvent: MouseEvent) => {
        // fix for popups close logic
        document.dispatchEvent(new Event('mousedown'))
        const documentModel = this.project.currentDocument
        if (this.liveEditing.editing || !documentModel) {
          return
        }
        const { selection } = documentModel
        let isMulti = false
        if (this.designMode === 'design') {
          isMulti = downEvent.metaKey || downEvent.ctrlKey
        } else if (!downEvent.metaKey) {
          return
        }
        // FIXME: dirty fix remove label-for fro liveEditing
        const downTarget = downEvent.target as Element | null
        downTarget?.removeAttribute('for')
        const nodeInst = this.getNodeInstanceFromElement(downTarget)
        const { focusNode } = documentModel
        const node = getClosestClickableNode(
          nodeInst?.node || focusNode,
          downEvent,
        )
        // No clickable node found; return directly
        if (!node) {
          return
        }
        // Fire the onMouseDownHook hook
        const onMouseDownHook =
          node.componentMeta.advanced.callbacks?.onMouseDownHook
        if (onMouseDownHook) {
          onMouseDownHook(downEvent, node.internalToShellNode())
        }
        const rglNode = node?.getParent()
        const isRGLNode = rglNode?.isRGLContainer
        if (isRGLNode) {
          // Skip directly when dragging the bottom-right handle of a tile block
          if (downTarget?.classList.contains('react-resizable-handle')) return
          // Disable multi-select
          isMulti = false
          designer.dragon.emitter.emit('rgl.switch', {
            action: 'start',
            rglNode,
          })
        } else {
          // stop response document focus event
          // Prevent native dragging
          downEvent.stopPropagation()
          downEvent.preventDefault()
        }
        // if (!node?.isValidComponent()) {
        //   // Return directly for unregistered components
        //   return;
        // }
        const isLeftButton = downEvent.which === 1 || downEvent.button === 0
        const checkSelect = (e: MouseEvent) => {
          doc.removeEventListener('mouseup', checkSelect, true)
          // Cancel the move;
          designer.dragon.emitter.emit('rgl.switch', {
            action: 'end',
            rglNode,
          })
          // Did the mouse move? - Mouse jitter should still allow selection (a click sometimes failed to select), so tile blocks skip the shaken check
          if (!isShaken(downEvent, e) || isRGLNode) {
            let { id } = node
            designer.activeTracker.track({ node, instance: nodeInst?.instance })
            if (
              isMulti &&
              focusNode &&
              !node.contains(focusNode) &&
              selection.has(id)
            ) {
              selection.remove(id)
            } else {
              // TODO: avoid selecting the Page component and select its first child by default; add a rule or check Live mode
              if (
                node.isPage() &&
                node.getChildren()?.notEmpty() &&
                this.designMode === 'live'
              ) {
                const firstChildId = node.getChildren()?.get(0)?.getId()
                if (firstChildId) id = firstChildId
              }
              if (focusNode) {
                selection.select(node.contains(focusNode) ? focusNode.id : id)
              }

              // dirty code should refector
              const events = this.designer.events
              const npm = node?.componentMeta?.npm
              const selected =
                [npm?.package, npm?.componentName]
                  .filter((item) => !!item)
                  .join('-') ||
                node?.componentMeta?.componentName ||
                ''
              events.emit('designer.builtinSimulator.select', {
                selected,
              })
            }
          }
        }

        if (isLeftButton && focusNode && !node.contains(focusNode)) {
          let nodes: INode[] = [node]
          let ignoreUpSelected = false
          if (isMulti) {
            // multi select mode, directily add
            if (!selection.has(node.id)) {
              designer.activeTracker.track({
                node,
                instance: nodeInst?.instance,
              })
              selection.add(node.id)
              ignoreUpSelected = true
            }
            focusNode?.id && selection.remove(focusNode.id)
            // Get the top-level nodes
            nodes = selection.getTopNodes()
          } else if (selection.containsNode(node, true)) {
            nodes = selection.getTopNodes()
          } else {
            // will clear current selection & select dragment in dragstart
          }
          designer.dragon.boost(
            {
              type: IPublicEnumDragObjectType.Node,
              nodes,
            },
            downEvent,
            isRGLNode ? rglNode : undefined,
          )
          if (ignoreUpSelected) {
            // multi select mode has add selected, should return
            return
          }
        }

        doc.addEventListener('mouseup', checkSelect, true)
      },
      true,
    )

    doc.addEventListener(
      'click',
      (e) => {
        // fix for popups close logic
        const x = new Event('click')
        x.initEvent('click', true)
        this._iframe?.dispatchEvent(x)
        const target = e.target as Element | null

        const customizeIgnoreSelectors = this.designer.config.get(
          'customizeIgnoreSelectors',
        )
        // TODO: need more elegant solution to ignore click events of components in designer
        const defaultIgnoreSelectors: string[] = [
          // form controls of the Ant Design materials (antd, ant-design-vue)
          '.ant-input',
          '.ant-input-affix-wrapper',
          '.ant-input-number',
          '.ant-select',
          '.ant-picker',
          '.ant-checkbox-wrapper',
          '.ant-radio-wrapper',
          '.ant-segmented',
          '.ant-slider',
          '.ant-rate',
          '.ant-switch',
          '.ant-upload',
          '.ant-picker-calendar',
          '.editor-container', // rich text component
        ]
        const ignoreSelectors =
          customizeIgnoreSelectors?.(defaultIgnoreSelectors, e) ||
          defaultIgnoreSelectors
        const ignoreSelectorsString = ignoreSelectors.join(',')
        // When customizeIgnoreSelectors is provided, skip the isFormEvent() check
        if (
          (!customizeIgnoreSelectors && isFormEvent(e)) ||
          target?.closest(ignoreSelectorsString)
        ) {
          e.preventDefault()
          e.stopPropagation()
        }
        // stop response document click event
        // todo: catch link redirect
      },
      true,
    )
  }

  /**
   * Set up hover handling
   */
  setupDetecting() {
    const doc = this.contentDocument!
    const { detecting, dragon } = this.designer
    const hover = (e: MouseEvent) => {
      if (!detecting.enable || this.designMode !== 'design') {
        return
      }
      const nodeInst = this.getNodeInstanceFromElement(e.target as Element)
      if (nodeInst?.node) {
        let { node } = nodeInst
        const focusNode = node.document?.focusNode
        if (focusNode && node.contains(focusNode)) {
          node = focusNode
        }
        detecting.capture(node)
      } else {
        detecting.capture(null)
      }
      if (
        !this.designer.config.get(
          'enableMouseEventPropagationInCanvas',
          false,
        ) ||
        dragon.dragging
      ) {
        e.stopPropagation()
      }
    }
    const leave = () => {
      this.project.currentDocument &&
        detecting.leave(this.project.currentDocument)
    }

    doc.addEventListener('mouseover', hover, true)
    doc.addEventListener('mouseleave', leave, false)

    // TODO: refactor this line, contains click, mousedown, mousemove
    doc.addEventListener(
      'mousemove',
      (e: Event) => {
        if (
          !this.designer.config.get(
            'enableMouseEventPropagationInCanvas',
            false,
          ) ||
          dragon.dragging
        ) {
          e.stopPropagation()
        }
      },
      true,
    )

    // this.disableDetecting = () => {
    //   detecting.leave(this.project.currentDocument);
    //   doc.removeEventListener('mouseover', hover, true);
    //   doc.removeEventListener('mouseleave', leave, false);
    //   this.disableDetecting = undefined;
    // };
  }

  setupLiveEditing() {
    const doc = this.contentDocument!
    // cause edit
    doc.addEventListener(
      'dblclick',
      (e: MouseEvent) => {
        // stop response document dblclick event
        e.stopPropagation()
        e.preventDefault()

        const targetElement = e.target as HTMLElement
        const nodeInst = this.getNodeInstanceFromElement(targetElement)
        if (!nodeInst) {
          return
        }
        const focusNode = this.project.currentDocument?.focusNode
        const node = nodeInst.node || focusNode
        if (!node || isLowCodeComponent(node)) {
          return
        }

        const rootElement = this.findDOMNodes(
          nodeInst.instance,
          node.componentMeta.rootSelector,
        )?.find(
          (item) =>
            // May be [null];
            item && item.contains(targetElement),
        ) as HTMLElement
        if (!rootElement) {
          return
        }

        this.liveEditing.apply({
          node,
          rootElement,
          event: e,
        })
      },
      true,
    )
  }

  /**
   * @see ISimulator
   */
  setSuspense(/** _suspended: boolean */) {
    return false
    // if (suspended) {
    //   /*
    //   if (this.disableDetecting) {
    //     this.disableDetecting();
    //   }
    //   */
    //   // sleep some autorun reaction
    // } else {
    //   // weekup some autorun reaction
    //   /*
    //   if (!this.disableDetecting) {
    //     this.setupDetecting();
    //   }
    //   */
    // }
  }

  setupContextMenu() {
    const doc = this.contentDocument!
    doc.addEventListener('contextmenu', (e: MouseEvent) => {
      const targetElement = e.target as HTMLElement
      const nodeInst = this.getNodeInstanceFromElement(targetElement)
      const events = this.designer.events
      if (!nodeInst) {
        events.emit('designer.builtinSimulator.contextmenu', {
          originalEvent: e,
        })
        return
      }
      const node = nodeInst.node || this.project.currentDocument?.focusNode
      if (!node) {
        events.emit('designer.builtinSimulator.contextmenu', {
          originalEvent: e,
        })
        return
      }

      // dirty code should refector
      const npm = node?.componentMeta?.npm
      const selected =
        [npm?.package, npm?.componentName].filter((item) => !!item).join('-') ||
        node?.componentMeta?.componentName ||
        ''
      events.emit('designer.builtinSimulator.contextmenu', {
        selected,
        ...nodeInst,
        instanceRect: this.computeComponentInstanceRect(nodeInst.instance),
        originalEvent: e,
      })
    })
  }

  /**
   * @see ISimulator
   */
  generateComponentMetadata(
    componentName: string,
  ): IPublicTypeComponentMetadata {
    // if html tags
    if (isHTMLTag(componentName)) {
      return {
        componentName,
        // TODO: read builtins html metadata
      }
    }

    const component = this.getComponent(componentName)

    if (!component) {
      return {
        componentName,
      }
    }

    return {
      componentName,
      ...(component as any).componentMetadata,
    }
  }

  /**
   * @see ISimulator
   */
  getComponent(componentName: string): Component | null {
    return this.renderer?.getComponent(componentName) || null
  }

  createComponent(
    /** _schema: IPublicTypeComponentSchema */
  ): Component | null {
    return null
    // return this.renderer?.createComponent(schema) || null;
  }

  setInstance(
    docId: string,
    id: string,
    instances: IPublicTypeComponentInstance[] | null,
  ) {
    let instancesOfDoc = this.instancesMap.get(docId)
    if (!instancesOfDoc) {
      instancesOfDoc = shallowReactive(new Map())
      this.instancesMap.set(docId, instancesOfDoc)
    }
    if (instances == null) {
      instancesOfDoc.delete(id)
    } else {
      instancesOfDoc.set(id, instances.slice())
    }
  }

  /**
   * @see ISimulator
   */
  getComponentInstances(
    node: INode,
    context?: IPublicTypeNodeInstance,
  ): IPublicTypeComponentInstance[] | null {
    const docId = node.document?.id
    if (!docId) {
      return null
    }

    const instances = this.instancesMap.get(docId)?.get(node.id) || null
    if (!instances || !context) {
      return instances
    }

    // filter with context
    return instances.filter((instance) => {
      return (
        this.getClosestNodeInstance(instance, context?.nodeId)?.instance ===
        context.instance
      )
    })
  }

  /**
   * @see ISimulator
   */
  getComponentContext(/* node: Node */): any {
    throw new Error('Method not implemented.')
  }

  /**
   * @see ISimulator
   */
  getClosestNodeInstance(
    from: IPublicTypeComponentInstance,
    specId?: string,
  ): IPublicTypeNodeInstance<IPublicTypeComponentInstance> | null {
    return this.renderer?.getClosestNodeInstance(from, specId) || null
  }

  /**
   * @see ISimulator
   */
  computeRect(node: INode): IPublicTypeRect | null {
    const instances = this.getComponentInstances(node)
    if (!instances) {
      return null
    }
    return this.computeComponentInstanceRect(
      instances[0],
      node.componentMeta.rootSelector,
    )
  }

  /**
   * @see ISimulator
   */
  computeComponentInstanceRect(
    instance: IPublicTypeComponentInstance,
    selector?: string,
  ): IPublicTypeRect | null {
    const renderer = this.renderer!
    const elements = this.findDOMNodes(instance, selector)
    if (!elements) {
      return null
    }

    const elems = elements.slice()
    let rects: DOMRect[] | undefined
    let last: { x: number; y: number; r: number; b: number } | undefined
    let _computed = false
    while (true) {
      if (!rects || rects.length < 1) {
        const elem = elems.pop()
        if (!elem) {
          break
        }
        rects = renderer.getClientRects(elem)
      }
      const rect = rects.pop()
      if (!rect) {
        break
      }
      if (rect.width === 0 && rect.height === 0) {
        continue
      }
      if (!last) {
        last = {
          x: rect.left,
          y: rect.top,
          r: rect.right,
          b: rect.bottom,
        }
        continue
      }
      if (rect.left < last.x) {
        last.x = rect.left
        _computed = true
      }
      if (rect.top < last.y) {
        last.y = rect.top
        _computed = true
      }
      if (rect.right > last.r) {
        last.r = rect.right
        _computed = true
      }
      if (rect.bottom > last.b) {
        last.b = rect.bottom
        _computed = true
      }
    }

    if (last) {
      const r: IPublicTypeRect = new DOMRect(
        last.x,
        last.y,
        last.r - last.x,
        last.b - last.y,
      )
      r.elements = elements
      r.computed = _computed
      return r
    }

    return null
  }

  /**
   * @see ISimulator
   */
  findDOMNodes(
    instance: IPublicTypeComponentInstance,
    selector?: string,
  ): Array<Element | Text> | null {
    const elements = this._renderer?.findDOMNodes(instance)
    if (!elements) {
      return null
    }

    if (selector) {
      const matched = getMatched(elements, selector)
      if (!matched) {
        return null
      }
      return [matched]
    }
    return elements
  }

  /**
   * Get the node from a DOM node, relying on the simulator interface
   */
  getNodeInstanceFromElement(
    target: Element | null,
  ): IPublicTypeNodeInstance<IPublicTypeComponentInstance, INode> | null {
    if (!target) {
      return null
    }

    const nodeInstance = this.getClosestNodeInstance(target)
    if (!nodeInstance) {
      return null
    }
    const { docId } = nodeInstance
    const doc = this.project.getDocument(docId)!
    const node = doc.getNode(nodeInstance.nodeId)
    return {
      ...nodeInstance,
      node,
    }
  }

  /**
   * @see ISimulator
   */
  /* istanbul ignore next */
  scrollToNode(node: Node, detail?: any /* , tryTimes = 0 */) {
    this.tryScrollAgain = null
    if (this.sensing) {
      // active sensor
      return
    }

    const opt: any = {}
    let scroll = false

    const componentInstance = this.getComponentInstances(
      detail?.near?.node || node,
    )?.[0]
    if (!componentInstance) return
    const domNode = this.findDOMNodes(componentInstance)?.[0] as Element
    if (!domNode) return
    if (isElementNode(domNode) && !isDOMNodeVisible(domNode, this.viewport)) {
      const { left, top } = domNode.getBoundingClientRect()
      const { scrollTop = 0, scrollLeft = 0 } =
        this.contentDocument?.documentElement || {}
      opt.left = left + scrollLeft
      opt.top = top + scrollTop
      scroll = true
    }

    if (scroll && this.scroller) {
      this.scroller.scrollTo(opt)
    }
  }

  // #region ========= drag and drop helpers =============
  /**
   * @see ISimulator
   */
  setNativeSelection(enableFlag: boolean) {
    this.renderer?.setNativeSelection(enableFlag)
  }

  /**
   * @see ISimulator
   */
  setDraggingState(state: boolean) {
    this.renderer?.setDraggingState(state)
  }

  /**
   * @see ISimulator
   */
  setCopyState(state: boolean) {
    this.renderer?.setCopyState(state)
  }

  /**
   * @see ISimulator
   */
  clearState() {
    this.renderer?.clearState()
  }

  /**
   * @see IPublicModelSensor
   */
  fixEvent(e: ILocateEvent): ILocateEvent {
    if (e.fixed) {
      return e
    }

    const notMyEvent = e.originalEvent.view?.document !== this.contentDocument
    // fix canvasX canvasY: coordinate system of the currently active document canvas
    if (notMyEvent || !('canvasX' in e) || !('canvasY' in e)) {
      const l = this.viewport.toLocalPoint({
        clientX: e.globalX,
        clientY: e.globalY,
      })
      e.canvasX = l.clientX
      e.canvasY = l.clientY
    }

    // fix target: browser event target
    if (!e.target || notMyEvent) {
      if (!isNaN(e.canvasX!) && !isNaN(e.canvasY!)) {
        e.target = this.contentDocument?.elementFromPoint(
          e.canvasX!,
          e.canvasY!,
        )
      }
    }

    // Event has been fixed
    e.fixed = true
    return e
  }

  /**
   * @see IPublicModelSensor
   */
  isEnter(e: ILocateEvent): boolean {
    const rect = this.viewport.bounds
    if (
      e.globalY < rect.top ||
      e.globalY > rect.bottom ||
      e.globalX < rect.left ||
      e.globalX > rect.right
    ) {
      return false
    }
    // a pane, a dialog or a popup over the canvas is not the canvas
    const canvas = this._iframe?.closest('.lc-simulator-canvas-viewport')
    return (
      !canvas ||
      canvas.contains(document.elementFromPoint(e.globalX, e.globalY))
    )
  }

  /**
   * @see IPublicModelSensor
   */
  deactiveSensor() {
    this.sensing = false
    this.scroller.cancel()
  }

  // ========= drag location logic: helper for locate ==========

  /**
   * @see IPublicModelSensor
   */
  locate(e: ILocateEvent): any {
    const { dragObject } = e

    // the designer's drag objects carry internal nodes
    const nodes = dragObject?.nodes as INode[] | null | undefined

    const operationalNodes = nodes?.filter((node) => {
      const onMoveHook = node.componentMeta?.advanced.callbacks?.onMoveHook
      const canMove =
        onMoveHook && typeof onMoveHook === 'function'
          ? onMoveHook(node.internalToShellNode()!)
          : true

      let parentContainerNode: INode | null = null
      let parentNode = node.parent

      while (parentNode) {
        if (parentNode.isContainer()) {
          parentContainerNode = parentNode
          break
        }

        parentNode = parentNode.parent
      }

      const onChildMoveHook =
        parentContainerNode?.componentMeta?.advanced.callbacks?.onChildMoveHook

      const childrenCanMove =
        onChildMoveHook &&
        parentContainerNode &&
        typeof onChildMoveHook === 'function'
          ? onChildMoveHook(
              node.internalToShellNode()!,
              parentContainerNode.internalToShellNode()!,
            )
          : true

      return canMove && childrenCanMove
    })

    if (nodes && (!operationalNodes || operationalNodes.length === 0)) {
      return
    }

    this.sensing = true
    this.scroller.scrolling(e)
    const document = this.project.currentDocument
    if (!document) {
      return null
    }
    const dropContainer = this.getDropContainer(e)
    const lockedNode = getClosestNode(
      dropContainer?.container,
      (node) => node.isLocked,
    )
    if (lockedNode) return null
    if (!dropContainer) {
      return null
    }

    if (isLocationData<INode>(dropContainer)) {
      return this.designer.createLocation(dropContainer)
    }

    const { container, instance: containerInstance } = dropContainer

    const edge = this.computeComponentInstanceRect(
      containerInstance,
      container.componentMeta.rootSelector,
    )

    if (!edge) {
      return null
    }

    const { children } = container

    const detail: IPublicTypeLocationChildrenDetail = {
      type: IPublicTypeLocationDetailType.Children,
      index: 0,
      edge,
    }

    const locationData = {
      target: container,
      detail,
      source: `simulator${document.id}`,
      event: e,
    }

    if (
      e.dragObject &&
      e.dragObject.nodes &&
      e.dragObject.nodes.length &&
      e.dragObject.nodes[0]!.componentMeta!.isModal &&
      document.focusNode
    ) {
      return this.designer.createLocation({
        target: document.focusNode,
        detail,
        source: `simulator${document.id}`,
        event: e,
      })
    }

    if (!children || children.size < 1 || !edge) {
      return this.designer.createLocation(locationData)
    }

    let nearRect: IPublicTypeRect | null = null
    let nearIndex: number = 0
    let nearNode: INode | null = null
    let nearDistance: number | null = null
    let minTop: number | null = null
    let maxBottom: number | null = null

    for (let i = 0, l = children.size; i < l; i++) {
      const node = children.get(i)!
      const index = i
      const instances = this.getComponentInstances(node)
      const inst = instances
        ? instances.length > 1
          ? instances.find(
              (_inst) =>
                this.getClosestNodeInstance(_inst, container.id)?.instance ===
                containerInstance,
            )
          : instances[0]
        : null
      const rect = inst
        ? this.computeComponentInstanceRect(
            inst,
            node.componentMeta.rootSelector,
          )
        : null

      if (!rect) {
        continue
      }

      const distance = isPointInRect(e as any, rect)
        ? 0
        : distanceToRect(e as any, rect)

      if (distance === 0) {
        nearDistance = distance
        nearNode = node
        nearIndex = index
        nearRect = rect
        break
      }

      // Mark as the top-most child
      if (minTop === null || rect.top < minTop) {
        minTop = rect.top
      }
      // Mark as the bottom-most child
      if (maxBottom === null || rect.bottom > maxBottom) {
        maxBottom = rect.bottom
      }

      if (nearDistance === null || distance < nearDistance) {
        nearDistance = distance
        nearNode = node
        nearIndex = index
        nearRect = rect
      }
    }

    detail.index = nearIndex

    if (nearNode && nearRect) {
      const el = getRectTarget(nearRect)
      const inline = el ? isChildInline(el) : false
      const row = el ? isRowContainer(el.parentElement!) : false
      const vertical = inline || row

      // TODO: fix type
      const near: {
        node: IPublicModelNode
        pos: 'before' | 'after' | 'replace'
        rect?: IPublicTypeRect
        align?: 'V' | 'H'
      } = {
        node: nearNode.internalToShellNode()!,
        pos: 'before',
        align: vertical ? 'V' : 'H',
      }
      detail.near = near
      if (isNearAfter(e as any, nearRect, vertical)) {
        near.pos = 'after'
        detail.index = nearIndex + 1
      }
      if (!row && nearDistance !== 0) {
        const edgeDistance = distanceToEdge(e as any, edge)
        if (edgeDistance.distance < nearDistance!) {
          const { nearAfter } = edgeDistance
          if (minTop == null) {
            minTop = edge.top
          }
          if (maxBottom == null) {
            maxBottom = edge.bottom
          }
          near.rect = new DOMRect(
            edge.left,
            minTop,
            edge.width,
            maxBottom - minTop,
          )
          near.align = 'H'
          near.pos = nearAfter ? 'after' : 'before'
          detail.index = nearAfter ? children.size : 0
        }
      }
    }

    return this.designer.createLocation(locationData)
  }

  /**
   * Find a suitable drop container
   */
  getDropContainer(e: ILocateEvent): DropContainer | null {
    const { target, dragObject } = e
    const isAny = isDragAnyObject(dragObject)
    const document = this.project.currentDocument!
    const { currentRoot } = document
    let container: INode | null
    let nodeInstance:
      | IPublicTypeNodeInstance<IPublicTypeComponentInstance, INode>
      | undefined

    if (target) {
      const ref = this.getNodeInstanceFromElement(target)
      if (ref?.node) {
        nodeInstance = ref
        container = ref.node
      } else if (isAny) {
        return null
      } else {
        container = currentRoot
      }
    } else if (isAny) {
      return null
    } else {
      container = currentRoot
    }

    if (!container?.isParental()) {
      container = container?.parent || currentRoot
    }

    // TODO: use spec container to accept specialData
    if (isAny) {
      // will return locationData
      return null
    }

    // get common parent, avoid drop container contains by dragObject
    const drillDownExcludes = new Set<INode>()
    if (isDragNodeObject<INode>(dragObject)) {
      const { nodes } = dragObject
      let i = nodes.length
      let p: any = container
      while (i-- > 0) {
        if (contains(nodes[i], p)) {
          p = nodes[i].parent
        }
      }
      if (p !== container) {
        container = p || document.focusNode
        container && drillDownExcludes.add(container)
      }
    }

    let instance: any
    if (nodeInstance) {
      if (nodeInstance.node === container) {
        instance = nodeInstance.instance
      } else {
        instance = this.getClosestNodeInstance(
          nodeInstance.instance as any,
          container?.id,
        )?.instance
      }
    } else {
      instance = container && this.getComponentInstances(container)?.[0]
    }

    let dropContainer: DropContainer = {
      container: container as any,
      instance,
    }

    let res: any
    let upward: DropContainer | null = null
    while (container) {
      res = this.handleAccept(dropContainer, e)
      // if (isLocationData(res)) {
      //   return res;
      // }
      if (res === true) {
        return dropContainer
      }
      if (!res) {
        drillDownExcludes.add(container)
        if (upward) {
          dropContainer = upward
          container = dropContainer.container
          upward = null
        } else if (container.parent) {
          container = container.parent
          instance = this.getClosestNodeInstance(
            dropContainer.instance,
            container.id,
          )?.instance
          dropContainer = {
            container,
            instance,
          }
        } else {
          return null
        }
      }
    }
    return null
  }

  isAcceptable(_container?: INode): boolean {
    return false
  }

  /**
   * Control acceptance
   */
  handleAccept({ container }: DropContainer, e: ILocateEvent): boolean {
    const { dragObject } = e
    const document = this.currentDocument!
    const { focusNode } = document
    if (isRootNode(container) || container.contains(focusNode!)) {
      return document.checkNesting(focusNode!, dragObject as any)
    }

    const meta = (container as Node).componentMeta

    // FIXME: get containerInstance for accept logic use
    const acceptable: boolean = this.isAcceptable(container)
    if (!meta.isContainer && !acceptable) {
      return false
    }

    // check nesting
    return document.checkNesting(container, dragObject as any)
  }

  /**
   * Find the nearest container
   */
  getNearByContainer(
    { container, instance }: DropContainer,
    drillDownExcludes: Set<INode>,
  ) {
    const { children } = container
    if (!children || children.isEmpty()) {
      return null
    }

    const nearBy: any = null
    for (let i = 0, l = children.size; i < l; i++) {
      let child = children.get(i)

      if (!child) {
        continue
      }
      if (child.conditionGroup) {
        const bn = child.conditionGroup
        i = (bn.index || 0) + bn.length - 1
        child = bn.visibleNode
      }
      if (!child.isParental() || drillDownExcludes.has(child)) {
        continue
      }
      // TODO:
      this.findDOMNodes(instance)
      this.getComponentInstances(child)
      const rect = this.computeRect(child)
      if (!rect) {
        continue
      }
    }

    return nearBy
  }
  // #endregion
}

function isHTMLTag(name: string) {
  return /^[a-z]\w*$/.test(name)
}

function isPointInRect(point: CanvasPoint, rect: IPublicTypeRect) {
  return (
    point.canvasY >= rect.top &&
    point.canvasY <= rect.bottom &&
    point.canvasX >= rect.left &&
    point.canvasX <= rect.right
  )
}

function distanceToRect(point: CanvasPoint, rect: IPublicTypeRect) {
  let minX = Math.min(
    Math.abs(point.canvasX - rect.left),
    Math.abs(point.canvasX - rect.right),
  )
  let minY = Math.min(
    Math.abs(point.canvasY - rect.top),
    Math.abs(point.canvasY - rect.bottom),
  )
  if (point.canvasX >= rect.left && point.canvasX <= rect.right) {
    minX = 0
  }
  if (point.canvasY >= rect.top && point.canvasY <= rect.bottom) {
    minY = 0
  }

  return Math.sqrt(minX ** 2 + minY ** 2)
}

function distanceToEdge(point: CanvasPoint, rect: IPublicTypeRect) {
  const distanceTop = Math.abs(point.canvasY - rect.top)
  const distanceBottom = Math.abs(point.canvasY - rect.bottom)

  return {
    distance: Math.min(distanceTop, distanceBottom),
    nearAfter: distanceBottom < distanceTop,
  }
}

function isNearAfter(
  point: CanvasPoint,
  rect: IPublicTypeRect,
  inline: boolean,
) {
  if (inline) {
    return (
      Math.abs(point.canvasX - rect.left) + Math.abs(point.canvasY - rect.top) >
      Math.abs(point.canvasX - rect.right) +
        Math.abs(point.canvasY - rect.bottom)
    )
  }
  return (
    Math.abs(point.canvasY - rect.top) > Math.abs(point.canvasY - rect.bottom)
  )
}

function getMatched(
  elements: Array<Element | Text>,
  selector: string,
): Element | null {
  let firstQueried: Element | null = null
  for (const elem of elements) {
    if (isElement(elem)) {
      if (elem.matches(selector)) {
        return elem
      }

      if (!firstQueried) {
        firstQueried = elem.querySelector(selector)
      }
    }
  }
  return firstQueried
}
