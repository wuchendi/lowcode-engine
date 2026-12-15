import { buildUtils } from '@cdlab996/lowcode-protocol'
import type { AppContext } from '@cdlab996/lowcode-renderer-core'
import {
  createDesignStore,
  vueReactivity,
} from '@cdlab996/lowcode-renderer-core'
import type {
  CanvasDocument,
  CanvasHost,
  CanvasInstance,
  CanvasRenderer,
  CanvasState,
  DragState,
} from '@cdlab996/lowcode-shared/canvas'
import {
  setDragCursor,
  setNativeSelection,
} from '@cdlab996/lowcode-shared/canvas'
import type {
  IPublicTypeComponentSchema,
  IPublicTypeProjectSchema,
} from '@cdlab996/lowcode-types'
import type { Asset } from '@cdlab996/lowcode-utils'
import {
  AssetLoader,
  buildComponents,
  getSubComponent,
  isElement,
  isPlainObject,
} from '@cdlab996/lowcode-utils'
import { computed, shallowRef } from '@vue/reactivity'
import { merge } from 'lodash'
import type { ComponentType, ReactInstance } from 'react'
import React, { createElement } from 'react'
import { flushSync } from 'react-dom'
import type { Root } from 'react-dom/client'
import { createRoot } from 'react-dom/client'
import type { DesignOptions, RendererProps } from '../runtime'
import { Renderer } from '../runtime'
import { canvasFrames } from './builtin-components/frame'
import Leaf from './builtin-components/leaf'
import Slot from './builtin-components/slot'
import { placeholderOf } from './placeholder'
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

export class DocumentInstance {
  instancesMap = new Map<string, ReactInstance[]>()

  /** What the scope of the page reads from the project. */
  readonly app: AppContext

  /** The live node schemas and the instances of the canvas. */
  readonly design: DesignOptions

  /** Route of the document: its file name (`index`, `/about`) as a path. */
  get path(): string {
    return `/${(this.document.fileName ?? '').replace(/^\/+/, '')}`
  }

  get id() {
    return this.document.id
  }

  /** The schema of the root node, kept up to date. */
  get rootSchema() {
    const { root } = this.document
    return root
      ? (this.design.store.schemaOf(root) as RendererProps['schema'])
      : null
  }

  constructor(
    readonly container: SimulatorRendererContainer,
    readonly document: CanvasDocument,
  ) {
    this.app = {
      locale: () => container.locale ?? 'zh-CN',
      get messages() {
        return container.context?.utils?.i18n?.messages
      },
      get utils() {
        return container.context?.utils
      },
      get constants() {
        return container.context?.constants
      },
      get requestHandlers() {
        return container.host.state.requestHandlers
      },
    }
    this.design = {
      store: createDesignStore(vueReactivity),
      nodeOf: (id) => this.document.getNode(id),
      onInstance: (id, ref, mounted) => {
        if (ref == null) return
        const instance: ReactInstance = resolveInstance(ref)
        if (mounted) this.mountInstance(id, instance)
        else this.unmountInstance(id, instance)
      },
      placeholder: (id, props) =>
        placeholderOf(this.document.getNode(id), props, container.locale),
      overrides: canvasFrames,
    }
  }

  private unmountInstance(id: string, instance: ReactInstance) {
    const instances = this.instancesMap.get(id)
    const i = instances?.indexOf(instance) ?? -1
    if (!instances || i < 0) return
    instances.splice(i, 1)
    if (!instances.length) this.instancesMap.delete(id)
    this.report(id, instances.length ? instances : null)
  }

  private mountInstance(id: string, instance: ReactInstance) {
    const previous = (instance as any)[SYMBOL_VNID]
    // An element another node had is now this node's
    if (previous && previous !== id) this.unmountInstance(previous, instance)
    ;(instance as any)[SYMBOL_VNID] = id
    ;(instance as any)[SYMBOL_VDID] = this.document.id
    const instances = this.instancesMap.get(id) ?? []
    if (instances.includes(instance)) return
    instances.push(instance)
    this.instancesMap.set(id, instances)
    this.report(id, instances)
  }

  private report(id: string, instances: ReactInstance[] | null) {
    this.container.host.setInstances(this.document.id, id, instances)
  }

  dispose() {
    this.design.store.dispose()
    this.instancesMap = new Map()
  }
}

export class SimulatorRendererContainer implements CanvasRenderer {
  private disposeFunctions: Array<() => void> = []
  private readonly _documentInstances = shallowRef<DocumentInstance[]>([])
  get documentInstances() {
    return this._documentInstances.value
  }

  private readonly _layout = shallowRef<any>(null)

  get layout(): any {
    // TODO: parse layout Component
    return this._layout.value
  }

  set layout(value: any) {
    this._layout.value = value
  }

  private _libraryMap: { [key: string]: string } = {}

  private readonly _components = shallowRef<Record<
    string,
    React.FC | React.ComponentClass
  > | null>({})

  get components(): Record<string, React.FC | React.ComponentClass> {
    return this._components.value || {}
  }

  private readonly _currentDocumentInstance =
    shallowRef<DocumentInstance | null>(null)

  /** The document the canvas shows: the current one of the project. */
  get currentDocumentInstance() {
    return this._currentDocumentInstance.value
  }

  private readonly _renderKey = shallowRef(0)

  /** Changed by `rerender()`, so that the pages render anew. */
  get renderKey() {
    return this._renderKey.value
  }
  private readonly _appHelper = shallowRef<CanvasState['appHelper']>()
  private readonly _messages = shallowRef<CanvasState['messages']>({})
  /** The utils of the canvas with those of the engine's `appHelper`. */
  private readonly _appContext = computed(() => {
    const { router } = this
    const locale = this.locale
    const context: any = merge(
      {
        utils: {
          router,
          i18n: {
            setLocale: (value: string) => {
              this._locale.value = value
            },
            currentLocale: locale,
          },
        },
        constants: {},
      },
      this._appHelper.value,
    )
    context.utils.i18n.messages = this._messages.value
    return context
  })
  /** The context of the pages, with the utils and constants of the project. */
  get context(): any {
    const context = this._appContext.value
    return {
      ...context,
      utils: {
        ...context.utils,
        ...buildUtils(this._libraryMap, this.host.state.utils),
      },
      constants: {
        ...context.constants,
        ...this.host.state.constants,
      },
    }
  }
  private readonly _designMode = shallowRef('design')
  get designMode(): any {
    return this._designMode.value
  }
  private readonly _device = shallowRef('default')
  get device() {
    return this._device.value
  }
  private readonly _locale = shallowRef<string | undefined>()
  get locale() {
    return this._locale.value
  }
  private readonly _componentsMap = shallowRef<any>({})
  get componentsMap(): any {
    return this._componentsMap.value
  }

  /** Navigation of the pages: opens the document of the path. */
  private readonly router = (() => {
    const open = (path: string, params?: object) => {
      const pathname = withQueryParams(path, params).split(/[?#]/)[0]
      const instance = this.documentInstances.find(
        (item) => item.path === pathname,
      )
      if (instance) this.host.openDocument(instance.id)
    }
    return { push: open, replace: open }
  })()

  /** The React root of the canvas, created by `render()`. */
  private root: Root | undefined

  constructor(readonly host: CanvasHost) {
    const { state } = host
    this.disposeFunctions.push(
      installLinkGuard(() => this._designMode.value === 'design'),
    )

    this.disposeFunctions.push(
      host.effect(() => {
        this._layout.value = state.layout

        // todo: split with others, not all should recompute
        if (
          this._libraryMap !== state.libraryMap ||
          this._componentsMap.value !== state.componentsMap
        ) {
          this._libraryMap = state.libraryMap
          this._componentsMap.value = state.componentsMap
          this.buildComponents()
        }

        this._designMode.value = state.designMode
        this._locale.value = state.locale
        this._device.value = state.device
      }),
    )
    const documentInstanceMap = new Map<string, DocumentInstance>()
    this.disposeFunctions.push(
      host.effect(() => {
        this._documentInstances.value = state.documents.map((doc) => {
          let inst = documentInstanceMap.get(doc.id)
          if (!inst) {
            inst = new DocumentInstance(this, doc)
            documentInstanceMap.set(doc.id, inst)
          }
          return inst
        })
        const current = state.currentDocument
        this._currentDocumentInstance.value = current
          ? (documentInstanceMap.get(current.id) ?? null)
          : null
      }),
    )
    this.disposeFunctions.push(
      host.effect(() => {
        this._appHelper.value = state.appHelper
      }),
      host.effect(() => {
        this._messages.value = state.messages
      }),
    )
  }

  private buildComponents() {
    this._components.value = {
      ...builtinComponents,
      ...buildComponents(
        this._libraryMap,
        this._componentsMap.value,
        this.createComponent.bind(this),
      ),
    }
  }

  async load(assets: Parameters<CanvasRenderer['load']>[0]) {
    await loader.load(assets as Asset)
    this.buildComponents()
  }

  async loadAsyncLibrary(asyncLibraryMap: Record<string, any>) {
    await loader.loadAsyncLibrary(asyncLibraryMap)
    this.buildComponents()
  }

  getComponent(componentName: string) {
    const paths = componentName.split('.')
    const subs: string[] = []

    while (true) {
      const component = this._components.value?.[componentName]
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
  ): CanvasInstance<ReactInstance> | null {
    return getClosestNodeInstance(from, nodeId)
  }

  findDOMNodes(instance: ReactInstance): Array<Element | Text> | null {
    return reactFindDOMNodes(instance)
  }

  getClientRects(element: Element | Text) {
    return getClientRects(element)
  }

  setNativeSelection(enabled: boolean) {
    setNativeSelection(enabled)
  }

  setDragging(state: DragState) {
    setDragCursor(state)
  }

  createComponent(
    schema: IPublicTypeProjectSchema<IPublicTypeComponentSchema>,
  ): ComponentType<any> {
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
        return createElement(Renderer, {
          schema: componentsTreeSchema as RendererProps['schema'],
          components: renderer.components,
          props: getLowCodeComponentProps(this.props),
          app: {
            locale: () => renderer.locale ?? 'zh-CN',
            messages: _schema.i18n,
            get utils() {
              return renderer.context?.utils
            },
            get constants() {
              return renderer.context?.constants
            },
          },
        })
      }
    }

    return LowCodeComp
  }

  render() {
    if (this.root) return
    const containerId = 'app'
    let container = document.getElementById(containerId)
    if (!container) {
      container = document.createElement('div')
      document.body.appendChild(container)
      container.id = containerId
    }

    document.documentElement.classList.add('engine-page')
    document.body.classList.add('engine-document')

    const root = createRoot(container)
    this.root = root
    // Synchronously: the host reads the rendered instances once ready
    flushSync(() =>
      root.render(
        createElement(SimulatorRendererView, { rendererContainer: this }),
      ),
    )
  }

  /**
   * Refresh the renderer
   */
  rerender() {
    // The nodes may have changed with their events off (an undo)
    for (const instance of this.documentInstances)
      instance.design.store.dispose()
    this._renderKey.value++
  }

  dispose() {
    this.disposeFunctions.forEach((fn) => fn())
    this.documentInstances.forEach((docInst) => docInst.dispose())
    this._componentsMap.value = {}
    this._components.value = null
    this.root?.unmount()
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
): CanvasInstance<ReactInstance> | null {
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
): CanvasInstance<ReactInstance> | null {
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
