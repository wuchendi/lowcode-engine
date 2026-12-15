import {
  FocusToken,
  HostToken,
  HotkeyToken,
  PluginContextToken,
  TransactionsToken,
} from '@cdlab996/lowcode-engine-core'
import { Disposables } from '@cdlab996/lowcode-shared'
import type { DragState } from '@cdlab996/lowcode-shared/canvas'
import type {
  IPublicTypeComponentInstance,
  IPublicTypeComponentMetadata,
  IPublicTypeNodeInstance,
  IPublicTypeRect,
} from '@cdlab996/lowcode-types'
import { IPublicEnumTransitionType } from '@cdlab996/lowcode-types'
import { shallowRef, watch } from '@vue/reactivity'
import { debounce } from 'lodash'
import type { Designer, ILocateEvent } from '../designer'
import type { IScroller } from '../designer/scroller'
import type { INode } from '../document'
import type { IProject } from '../project'
import type { Component, DropContainer, ISimulatorHost } from '../simulator'
import { isDOMNodeVisible, isElementNode } from '../utils/misc'
import { createCanvasHost } from './canvas-host'
import { canMove, findDropContainer, locateDrop } from './drop'
import { listenToCanvas } from './events'
import { CanvasFrame } from './frame'
import { CanvasInstances } from './instances'
import { LiveEditing } from './live-editing/live-editing'
import type { CanvasProps } from './options'
import { CanvasOptions } from './options'
import type { LibraryItem } from './resources'
import { CanvasResources } from './resources'
import Viewport from './viewport'

/**
 * The canvas to the designer: its options, the frame in use, and what the
 * frame shows. The parts are in the modules beside.
 */
export class CanvasController implements ISimulatorHost<CanvasProps> {
  readonly isSimulator = true

  readonly viewport = new Viewport()

  readonly scroller: IScroller

  readonly liveEditing = new LiveEditing()

  readonly options: CanvasOptions

  readonly resources = new CanvasResources()

  readonly instances: CanvasInstances

  /** Whether the canvas shows its pages once it is ready */
  private autoRender: boolean

  private readonly disposables = new Disposables()

  private readonly _appHelper = shallowRef<any>()

  private readonly _frame = shallowRef<CanvasFrame>()

  private readonly _frameKey = shallowRef(0)

  constructor(
    readonly project: IProject,
    readonly designer: Designer,
  ) {
    this.options = new CanvasOptions(designer.config)
    this.instances = new CanvasInstances(project, () => this.renderer)
    this.scroller = designer.createScroller(this.viewport)
    this.autoRender = !designer.config.get('disableAutoRender', false)
    this._appHelper.value = designer.config.get('appHelper')
    this.disposables.add(
      designer.config.onGot('appHelper', (data) => {
        this._appHelper.value = data
      }),
    )
    // A batch of transactions renders once
    const rerender = debounce(() => this.rerender(), 28)
    this.disposables.add(() => rerender.cancel())
    this.disposables.add(
      designer.services
        .get(TransactionsToken)
        .onEndTransaction(rerender, IPublicEnumTransitionType.REPAINT),
    )
    this.disposables.add(() => this.viewport.dispose())
  }

  get currentDocument() {
    return this.project.currentDocument
  }

  get designMode() {
    return this.options.designMode
  }

  get appHelper() {
    return this._appHelper.value
  }

  get contentWindow() {
    return this._frame.value?.window
  }

  get contentDocument() {
    return this._frame.value?.document
  }

  get renderer() {
    return this._frame.value?.renderer
  }

  /** Key of the canvas frame; a new one replaces the frame */
  get frameKey() {
    return this._frameKey.value
  }

  setProps(props: CanvasProps) {
    this.options.assign(props)
  }

  set(key: string, value: any) {
    this.options.assign({ [key]: value })
  }

  get(key: string): any {
    return this.options.get(key)
  }

  dispose(): void {
    this.releaseFrame()
    this.disposables.dispose()
  }

  mountViewport(viewport: HTMLElement | null) {
    this.viewport.mount(viewport)
  }

  // #region ========= frame =============

  async mountContentFrame(iframe: HTMLIFrameElement | null): Promise<void> {
    if (
      !iframe ||
      this._frame.value?.iframe === iframe ||
      this.disposables.disposed
    )
      return
    const { simulatorUrl, ...assets } = this.options.all
    if (!simulatorUrl) {
      throw new Error(
        'The canvas has no renderer: set the `simulatorUrl` option to the simulator bundle of a renderer package',
      )
    }
    const frame = new CanvasFrame(iframe)
    this._frame.value = frame
    const loaded = frame.write(
      {
        lowcodeEngine: this.designer.services.get(PluginContextToken),
        lowcodeCanvas: createCanvasHost(this, frame),
        _: window._,
      } as Partial<Window>,
      this.resources.forFrame({ ...assets, simulatorUrl }),
    )
    // A document that is gone (reloaded, or detached) does not come back
    frame.window.addEventListener('pagehide', () => {
      if (this._frame.value !== frame) return
      this.releaseFrame()
      this._frameKey.value += 1
    })
    await loaded
    if (frame.disposables.disposed) return

    const { renderer } = frame
    if (!renderer) {
      throw new Error(
        `The simulator bundle did not connect to the designer (lowcodeCanvas.connect): ${JSON.stringify(simulatorUrl)}`,
      )
    }
    const { options } = this
    frame.disposables.add(
      watch(
        () => options.componentsAsset,
        (asset) => asset && renderer.load(asset),
      ),
    )
    if (options.componentsAsset) await renderer.load(options.componentsAsset)
    await this.resources.loadAsync(renderer)
    if (frame.disposables.disposed) return

    frame.ready = true
    if (this.autoRender) renderer.render()
    this.project.setRendererReady(renderer)
    this.viewport.setScrollTarget(frame.window)
    listenToCanvas(iframe, this)
    const { services } = this.designer
    frame.disposables.add(services.get(HostToken).watch(frame.document))
    frame.disposables.add(services.get(HotkeyToken).mount(frame.window))
    frame.disposables.add(services.get(FocusToken).mount(frame.window))
  }

  private releaseFrame() {
    const frame = this._frame.value
    if (!frame) return
    this._frame.value = undefined
    this.liveEditing.saveAndDispose()
    frame.release()
    this.instances.clear()
  }

  rerender() {
    this.designer.refreshComponentMetasMap()
    this.autoRender = true
    if (this._frame.value?.ready) this.renderer?.render()
    this.renderer?.rerender()
  }

  /** Adds libraries to the canvas, also to its next frames. */
  async setupComponents(library: LibraryItem[]) {
    const assets = this.resources.add(library)
    const { renderer } = this
    if (!renderer) return
    await renderer.load(assets)
    await this.resources.loadAsync(renderer)
  }

  // #endregion

  // #region ========= components and instances =============

  getComponent(componentName: string): Component | null {
    return (this.renderer?.getComponent(componentName) as Component) || null
  }

  generateComponentMetadata(
    componentName: string,
  ): IPublicTypeComponentMetadata {
    const isTag = /^[a-z]\w*$/.test(componentName)
    const component: any = isTag ? null : this.getComponent(componentName)
    return { componentName, ...component?.componentMetadata }
  }

  getComponentInstances(node: INode, context?: IPublicTypeNodeInstance) {
    return this.instances.of(node, context)
  }

  getClosestNodeInstance(from: IPublicTypeComponentInstance, specId?: string) {
    return this.instances.closest(from, specId)
  }

  getNodeInstanceFromElement(target: Element | null) {
    return this.instances.at(target)
  }

  findDOMNodes(instance: IPublicTypeComponentInstance, selector?: string) {
    return this.instances.domNodes(instance, selector)
  }

  computeRect(node: INode): IPublicTypeRect | null {
    return this.instances.nodeRect(node)
  }

  computeComponentInstanceRect(
    instance: IPublicTypeComponentInstance,
    selector?: string,
  ): IPublicTypeRect | null {
    return this.instances.rect(instance, selector)
  }

  scrollToNode(node: INode, detail?: any) {
    // The pointer scrolls
    if (this.sensing) return
    const instance = this.instances.of(detail?.near?.node || node)?.[0]
    const element = instance && this.instances.domNodes(instance)?.[0]
    if (
      !element ||
      !isElementNode(element as Element) ||
      isDOMNodeVisible(element as Element, this.viewport)
    )
      return
    const { left, top } = (element as Element).getBoundingClientRect()
    const { scrollTop = 0, scrollLeft = 0 } =
      this.contentDocument?.documentElement || {}
    this.scroller.scrollTo({ left: left + scrollLeft, top: top + scrollTop })
  }

  // #endregion

  // #region ========= drag and drop =============

  /** Whether the pointer drags something over the canvas */
  private sensing = false

  readonly sensorAvailable = true

  setNativeSelection(enabled: boolean) {
    this.renderer?.setNativeSelection(enabled)
  }

  setDragging(state: DragState) {
    this.renderer?.setDragging(state)
  }

  /** Gives an event its point and its target in the canvas. */
  fixEvent(e: ILocateEvent): ILocateEvent {
    if (e.fixed) return e
    const elsewhere = e.originalEvent.view?.document !== this.contentDocument
    if (elsewhere || !('canvasX' in e) || !('canvasY' in e)) {
      const point = this.viewport.toLocalPoint({
        clientX: e.globalX,
        clientY: e.globalY,
      })
      e.canvasX = point.clientX
      e.canvasY = point.clientY
    }
    if (
      (!e.target || elsewhere) &&
      !Number.isNaN(e.canvasX) &&
      !Number.isNaN(e.canvasY)
    ) {
      e.target = this.contentDocument?.elementFromPoint(e.canvasX!, e.canvasY!)
    }
    e.fixed = true
    return e
  }

  isEnter({ globalX, globalY }: ILocateEvent): boolean {
    const { top, bottom, left, right } = this.viewport.bounds
    if (globalY < top || globalY > bottom || globalX < left || globalX > right)
      return false
    // A pane, a dialog or a popup over the canvas is not the canvas
    const canvas = this._frame.value?.iframe.closest(
      '.lc-simulator-canvas-viewport',
    )
    return (
      !canvas || canvas.contains(document.elementFromPoint(globalX, globalY))
    )
  }

  deactiveSensor() {
    this.sensing = false
    this.scroller.cancel()
  }

  locate(e: ILocateEvent): any {
    const nodes = e.dragObject?.nodes as INode[] | null | undefined
    if (nodes && !nodes.some(canMove)) return undefined
    this.sensing = true
    this.scroller.scrolling(e)
    const { currentDocument } = this
    const location =
      currentDocument && locateDrop(e, currentDocument, this.instances)
    return location ? this.designer.createLocation(location) : null
  }

  getDropContainer(e: ILocateEvent): DropContainer | null {
    const { currentDocument } = this
    return currentDocument
      ? findDropContainer(e, currentDocument, this.instances)
      : null
  }

  // #endregion
}
