// just use types
import type {
  BuiltinSimulatorRenderer,
  Component,
  IDocumentModel,
  INode,
} from '@cdlab996/lowcode-designer'
import type { ProjectUtil } from '@cdlab996/lowcode-protocol'
import { buildUtils } from '@cdlab996/lowcode-protocol'
import type {
  IPublicTypeComponentSchema,
  IPublicTypeNodeInstance,
  IPublicTypeProjectSchema,
} from '@cdlab996/lowcode-types'
import { IPublicEnumTransformStage } from '@cdlab996/lowcode-types'
import type { Asset } from '@cdlab996/lowcode-utils'
import {
  AssetLoader,
  buildComponents,
  cursor,
  getSubComponent,
  isElement,
  isPlainObject,
  setNativeSelection,
} from '@cdlab996/lowcode-utils'
import type { MemoryHistory } from 'history'
import { createMemoryHistory } from 'history'
import { merge } from 'lodash'
import {
  computed,
  configure,
  makeObservable,
  observable,
  observableRef,
  untracked,
} from 'mobx'
import type { ReactInstance } from 'react'
import React, { createElement } from 'react'
import { flushSync } from 'react-dom'
import type { Root } from 'react-dom/client'
import { createRoot } from 'react-dom/client'
import { setBuiltinComponents } from '../core/components/elements'
import LowCodeRenderer from '../index'
import { canvasFrames } from './builtin-components/frame'
import Leaf from './builtin-components/leaf'
import Slot from './builtin-components/slot'
import { host } from './host'
import SimulatorRendererView from './renderer-view'
import { getClientRects } from './utils/get-client-rects'
import { installLinkGuard } from './utils/link-guard'
import {
  getReactInternalFiber,
  reactFindDOMNodes,
} from './utils/react-find-dom-nodes'
import { resolveInstance } from './utils/resolve-instance'
import { withQueryParams } from './utils/url'

const loader = new AssetLoader()
configure({ enforceActions: 'never' })

export class DocumentInstance {
  instancesMap = new Map<string, ReactInstance[]>()

  get schema(): any {
    return this.document.export(IPublicEnumTransformStage.Render)
  }

  private disposeFunctions: Array<() => void> = []

  private _components: any = {}

  get components(): object {
    // Pick different components by device for responsiveness
    // A better approach is to load different component assets, or even a different simulatorUrl, per device
    return this._components
  }

  // context from: utils、constants、history、location、match
  private _appContext = {}

  get context(): any {
    return this._appContext
  }

  private _designMode = 'design'

  get designMode(): any {
    return this._designMode
  }

  private _requestHandlersMap = null

  get requestHandlersMap(): any {
    return this._requestHandlersMap
  }

  private _device = 'default'

  get device() {
    return this._device
  }

  private _componentsMap = {}

  get componentsMap(): any {
    return this._componentsMap
  }

  get suspended(): any {
    return false
  }

  get scope(): any {
    return null
  }

  /** Route of the document: its file name (`index`, `/about`) as a path. */
  get path(): string {
    return `/${(this.document.fileName ?? '').replace(/^\/+/, '')}`
  }

  get id() {
    return this.document.id
  }

  constructor(
    readonly container: SimulatorRendererContainer,
    readonly document: IDocumentModel,
  ) {
    makeObservable<
      this,
      | '_components'
      | '_appContext'
      | '_designMode'
      | '_requestHandlersMap'
      | '_device'
      | '_componentsMap'
    >(this, {
      _components: observableRef,
      components: computed,
      _appContext: observableRef,
      context: computed,
      _designMode: observableRef,
      designMode: computed,
      _requestHandlersMap: observableRef,
      requestHandlersMap: computed,
      _device: observableRef,
      device: computed,
      _componentsMap: observableRef,
      componentsMap: computed,
      suspended: computed,
      scope: computed,
    })
  }

  private unmountInstance(id: string, instance: ReactInstance) {
    const instances = this.instancesMap.get(id)
    if (instances) {
      const i = instances.indexOf(instance)
      if (i > -1) {
        instances.splice(i, 1)
        host.setInstance(this.document.id, id, instances)
      }
    }
  }

  mountInstance(id: string, ref: ReactInstance | null) {
    const docId = this.document.id
    const { instancesMap } = this
    if (ref == null) {
      let instances = this.instancesMap.get(id)
      if (instances) {
        instances = instances.filter(checkInstanceMounted)
        if (instances.length > 0) {
          instancesMap.set(id, instances)
          host.setInstance(this.document.id, id, instances)
        } else {
          instancesMap.delete(id)
          host.setInstance(this.document.id, id, null)
        }
      }
      return
    }
    const instance: ReactInstance = resolveInstance(ref)
    const unmountInstance = this.unmountInstance.bind(this)
    const origId = (instance as any)[SYMBOL_VNID]
    if (origId && origId !== id) {
      // Another node's instance is reused here; unmount it from its original place
      unmountInstance(origId, instance)
    }
    if (isElement(instance)) {
      cacheReactKey(instance)
    } else if (origId !== id) {
      // Covers origId == null || origId !== id
      let origUnmount: any = instance.componentWillUnmount
      if (origUnmount && origUnmount.origUnmount) {
        origUnmount = origUnmount.origUnmount
      }
      // hack! delete instance from map
      const newUnmount = function (this: any) {
        unmountInstance(id, instance)
        origUnmount && origUnmount.call(this)
      }
      ;(newUnmount as any).origUnmount = origUnmount
      instance.componentWillUnmount = newUnmount
    }

    ;(instance as any)[SYMBOL_VNID] = id
    ;(instance as any)[SYMBOL_VDID] = docId
    let instances = this.instancesMap.get(id)
    if (instances) {
      const l = instances.length
      instances = instances.filter(checkInstanceMounted)
      let updated = instances.length !== l
      if (!instances.includes(instance)) {
        instances.push(instance)
        updated = true
      }
      if (!updated) {
        return
      }
    } else {
      instances = [instance]
    }
    instancesMap.set(id, instances)
    host.setInstance(this.document.id, id, instances)
  }

  mountContext() {}

  getNode(id: string): INode | null {
    return this.document.getNode(id)
  }

  dispose() {
    this.disposeFunctions.forEach((fn) => fn())
    this.instancesMap = new Map()
  }
}

export class SimulatorRendererContainer implements BuiltinSimulatorRenderer {
  readonly isSimulatorRenderer = true
  private disposeFunctions: Array<() => void> = []
  readonly history: MemoryHistory

  private _documentInstances: DocumentInstance[] = []
  private _requestHandlersMap: any
  get documentInstances() {
    return this._documentInstances
  }

  private _layout: any = null

  get layout(): any {
    // TODO: parse layout Component
    return this._layout
  }

  set layout(value: any) {
    this._layout = value
  }

  private _libraryMap: { [key: string]: string } = {}

  private _components: Record<string, React.FC | React.ComponentClass> | null =
    {}

  get components(): Record<string, React.FC | React.ComponentClass> {
    // Pick different components by device for responsiveness
    // A better approach is to load different component assets, or even a different simulatorUrl, per device
    return this._components || {}
  }
  // context from: utils、constants、history、location、match
  private _appContext: any = {}
  /** The context of the pages, with the utils and constants of the project. */
  get context(): any {
    const context = this._appContext
    return {
      ...context,
      utils: {
        ...context.utils,
        ...buildUtils(
          this._libraryMap,
          host.project.get('utils') as ProjectUtil[] | undefined,
        ),
      },
      constants: {
        ...context.constants,
        ...(host.project.get('constants') as object | undefined),
      },
    }
  }
  private _designMode: string = 'design'
  get designMode(): any {
    return this._designMode
  }
  private _device: string = 'default'
  get device() {
    return this._device
  }
  private _locale: string | undefined = undefined
  get locale() {
    return this._locale
  }
  private _componentsMap = {}
  get componentsMap(): any {
    return this._componentsMap
  }

  /**
   * Whether the canvas renders automatically
   */
  autoRender = true

  /**
   * Whether the canvas listens to events to redraw nodes automatically
   */
  autoRepaintNode = true

  private _running = false

  /** The React root of the canvas, created by `run()`. */
  root: Root | undefined

  constructor() {
    makeObservable<
      this,
      | '_documentInstances'
      | '_layout'
      | '_appContext'
      | '_designMode'
      | '_device'
      | '_locale'
      | '_componentsMap'
    >(this, {
      _documentInstances: observableRef,
      _layout: observable,
      layout: computed,
      _appContext: observableRef,
      _designMode: observableRef,
      designMode: computed,
      _device: observableRef,
      device: computed,
      _locale: observableRef,
      locale: computed,
      _componentsMap: observableRef,
      componentsMap: computed,
    })
    this.autoRender = host.autoRender
    setBuiltinComponents(canvasFrames)
    this.disposeFunctions.push(
      installLinkGuard(() => this._designMode === 'design'),
    )

    this.disposeFunctions.push(
      host.connect(this, () => {
        // sync layout config
        this._layout = host.project.get('config')!.layout

        // todo: split with others, not all should recompute
        if (
          this._libraryMap !== host.libraryMap ||
          this._componentsMap !== host.designer.componentsMap
        ) {
          this._libraryMap = host.libraryMap || {}
          this._componentsMap = host.designer.componentsMap
          this.buildComponents()
        }

        // sync designMode
        this._designMode = host.designMode

        this._locale = host.locale

        // sync requestHandlersMap
        this._requestHandlersMap = host.requestHandlersMap

        // sync device
        this._device = host.device
      }),
    )
    const documentInstanceMap = new Map<string, DocumentInstance>()
    let initialEntry = '/'
    let firstRun = true
    this.disposeFunctions.push(
      host.autorun(() => {
        this._documentInstances = host.project.documents.map((doc) => {
          let inst = documentInstanceMap.get(doc.id)
          if (!inst) {
            inst = new DocumentInstance(this, doc)
            documentInstanceMap.set(doc.id, inst)
          }
          return inst
        })
        const path = host.project.currentDocument
          ? documentInstanceMap.get(host.project.currentDocument.id)!.path
          : '/'
        if (firstRun) {
          initialEntry = path
          firstRun = false
        } else if (this.history.location.pathname !== path) {
          this.history.replace(path)
        }
      }),
    )
    const history = createMemoryHistory({
      initialEntries: [initialEntry],
    })
    this.history = history
    history.listen(({ location }) => {
      const instance = [...documentInstanceMap.values()].find(
        (item) => item.path === location.pathname,
      )
      if (instance) host.project.open(instance.id)
    })
    host.componentsConsumer.consume(async (componentsAsset) => {
      if (componentsAsset) {
        await this.load(componentsAsset)
        this.buildComponents()
      }
    })
    this._appContext = {
      utils: {
        router: {
          push(path: string, params?: object) {
            history.push(withQueryParams(path, params))
          },
          replace(path: string, params?: object) {
            history.replace(withQueryParams(path, params))
          },
        },
        i18n: {
          setLocale: (loc: string) => {
            this._appContext.utils.i18n.currentLocale = loc
            this._locale = loc
          },
          currentLocale: this.locale,
          messages: {},
        },
      },
      constants: {},
      requestHandlersMap: this._requestHandlersMap,
    }

    host.injectionConsumer.consume((data) => {
      // TODO: sync utils, i18n, contants,... config
      const newCtx = {
        ...this._appContext,
      }
      merge(newCtx, data.appHelper || {})
      this._appContext = newCtx
    })

    host.i18nConsumer.consume((data) => {
      const newCtx = {
        ...this._appContext,
      }
      newCtx.utils.i18n.messages = data || {}
      this._appContext = newCtx
    })
  }

  private buildComponents() {
    this._components = buildComponents(
      this._libraryMap,
      this._componentsMap,
      this.createComponent.bind(this),
    )
    this._components = {
      ...builtinComponents,
      ...this._components,
    }
  }

  /**
   * Load assets
   */
  load(asset: Asset): Promise<any> {
    return loader.load(asset)
  }

  async loadAsyncLibrary(asyncLibraryMap: Record<string, any>) {
    await loader.loadAsyncLibrary(asyncLibraryMap)
    this.buildComponents()
  }

  getComponent(componentName: string) {
    const paths = componentName.split('.')
    const subs: string[] = []

    while (true) {
      const component = this._components?.[componentName]
      if (component) {
        return getSubComponent(component, subs)
      }

      const sub = paths.pop()
      if (!sub) {
        return null
      }
      subs.unshift(sub)
      componentName = paths.join('.')
    }
  }

  getClosestNodeInstance(
    from: ReactInstance,
    nodeId?: string,
  ): IPublicTypeNodeInstance<ReactInstance> | null {
    return getClosestNodeInstance(from, nodeId)
  }

  findDOMNodes(instance: ReactInstance): Array<Element | Text> | null {
    return reactFindDOMNodes(instance)
  }

  getClientRects(element: Element | Text) {
    return getClientRects(element)
  }

  setNativeSelection(enableFlag: boolean) {
    setNativeSelection(enableFlag)
  }

  setDraggingState(state: boolean) {
    cursor.setDragging(state)
  }

  setCopyState(state: boolean) {
    cursor.setCopy(state)
  }

  clearState() {
    cursor.release()
  }

  createComponent(
    schema: IPublicTypeProjectSchema<IPublicTypeComponentSchema>,
  ): Component | null {
    const _schema: IPublicTypeProjectSchema<IPublicTypeComponentSchema> = {
      ...schema,
    }

    const componentsTreeSchema = _schema.componentsTree[0]

    if (
      componentsTreeSchema.componentName === 'Component' &&
      componentsTreeSchema.css
    ) {
      const doc = window.document
      const s = doc.createElement('style')
      s.setAttribute('type', 'text/css')
      s.setAttribute('id', `Component-${componentsTreeSchema.id || ''}`)
      s.appendChild(doc.createTextNode(componentsTreeSchema.css || ''))
      doc.getElementsByTagName('head')[0].appendChild(s)
    }

    const renderer = this

    class LowCodeComp extends React.Component<any, any> {
      render() {
        const extraProps = getLowCodeComponentProps(this.props)
        return createElement(LowCodeRenderer, {
          ...extraProps, // Placed first so it cannot override the built-in props below
          // Use _schema so low-code components can use variables during page design, like React components
          schema: componentsTreeSchema,
          components: renderer.components,
          designMode: '',
          locale: renderer.locale,
          messages: _schema.i18n || {},
          device: renderer.device,
          appHelper: renderer.context,
          rendererName: 'LowCodeRenderer',
          thisRequiredInJSE: host.thisRequiredInJSE,
          faultComponent: host.faultComponent,
          faultComponentMap: host.faultComponentMap,
          customCreateElement: (Comp: any, props: any, children: any) => {
            const componentMeta = host.currentDocument?.getComponentMeta(
              Comp.displayName,
            )
            if (componentMeta?.isModal) {
              return null
            }

            const { __id, __designMode, ...viewProps } = props
            // Mock _leaf to reduce overhead
            const _leaf = {
              isEmpty: () => false,
              isMock: true,
            }
            viewProps._leaf = _leaf
            return createElement(Comp, viewProps, children)
          },
        })
      }
    }

    return LowCodeComp
  }

  run() {
    if (this._running) {
      return
    }
    this._running = true
    const containerId = 'app'
    let container = document.getElementById(containerId)
    if (!container) {
      container = document.createElement('div')
      document.body.appendChild(container)
      container.id = containerId
    }

    document.documentElement.classList.add('engine-page')
    document.body.classList.add('engine-document')

    this.root = createRoot(container)
    // Synchronously: the host reads the rendered instances once ready
    flushSync(() =>
      this.root!.render(
        createElement(SimulatorRendererView, { rendererContainer: this }),
      ),
    )
    host.project.setRendererReady(this)
  }

  /**
   * Refresh the renderer
   */
  rerender() {
    this.autoRender = true
    // TODO: Not very elegant
    this._appContext = { ...this._appContext }
  }

  stopAutoRepaintNode() {
    this.autoRepaintNode = false
  }

  enableAutoRepaintNode() {
    this.autoRepaintNode = true
  }

  dispose() {
    this.disposeFunctions.forEach((fn) => fn())
    this.documentInstances.forEach((docInst) => docInst.dispose())
    untracked(() => {
      this._componentsMap = {}
      this._components = null
      this._appContext = null
    })
  }
}

// Slot/Leaf and Fragment|FunctionComponent polyfill(ref)

const builtinComponents = {
  Slot,
  Leaf,
}

let REACT_KEY = ''
function cacheReactKey(el: Element): Element {
  if (REACT_KEY !== '') {
    return el
  }
  // React 17 uses the __reactFiber prefix
  REACT_KEY =
    Object.keys(el).find(
      (key) =>
        key.startsWith('__reactInternalInstance$') ||
        key.startsWith('__reactFiber$'),
    ) || ''
  if (!REACT_KEY && (el as HTMLElement).parentElement) {
    return cacheReactKey((el as HTMLElement).parentElement!)
  }
  return el
}

const SYMBOL_VNID = Symbol('_LCNodeId')
const SYMBOL_VDID = Symbol('_LCDocId')

function getClosestNodeInstance(
  from: ReactInstance,
  specId?: string,
): IPublicTypeNodeInstance<ReactInstance> | null {
  let el: any = from
  if (el) {
    if (isElement(el)) {
      el = cacheReactKey(el)
    } else {
      return getNodeInstance(getReactInternalFiber(el), specId)
    }
  }
  while (el) {
    if (SYMBOL_VNID in el) {
      const nodeId = el[SYMBOL_VNID]
      const docId = el[SYMBOL_VDID]
      if (!specId || specId === nodeId) {
        return {
          docId,
          nodeId,
          instance: el,
        }
      }
    }
    // get fiberNode from element
    if (el[REACT_KEY]) {
      return getNodeInstance(el[REACT_KEY], specId)
    }
    el = el.parentElement
  }
  return null
}

function getNodeInstance(
  fiberNode: any,
  specId?: string,
): IPublicTypeNodeInstance<ReactInstance> | null {
  for (let fiber = fiberNode; fiber; fiber = fiber.return) {
    const instance = fiber.stateNode
    if (instance && SYMBOL_VNID in instance) {
      const nodeId = instance[SYMBOL_VNID]
      const docId = instance[SYMBOL_VDID]
      if (!specId || specId === nodeId) {
        return {
          docId,
          nodeId,
          instance,
        }
      }
    }
  }
  return null
}

function checkInstanceMounted(instance: any): boolean {
  if (isElement(instance)) {
    return instance.parentElement != null && window.document.contains(instance)
  }
  return true
}

function getLowCodeComponentProps(props: any) {
  if (!props || !isPlainObject(props)) {
    return props
  }
  const newProps: any = {}
  Object.keys(props).forEach((k) => {
    if (
      [
        'children',
        'componentId',
        '__designMode',
        '_componentName',
        '_leaf',
      ].includes(k)
    ) {
      return
    }
    newProps[k] = props[k]
  })
  newProps['componentName'] = props['_componentName']
  return newProps
}

export default new SimulatorRendererContainer()
