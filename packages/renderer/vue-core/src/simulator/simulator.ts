import type {
  DataSourceRequestHandlers,
  ProjectUtil,
} from '@cdlab996/lowcode-protocol'
import {
  AssetLoader,
  buildUtils,
  getSubComponent,
} from '@cdlab996/lowcode-protocol'
import type { AppContext } from '@cdlab996/lowcode-renderer-core'
import { createDesignStore } from '@cdlab996/lowcode-renderer-core'
import type {
  CanvasDocument,
  CanvasHost,
} from '@cdlab996/lowcode-shared/canvas'
import {
  setDragCursor,
  setNativeSelection,
} from '@cdlab996/lowcode-shared/canvas'
import type { IPublicTypeComponentSchema } from '@cdlab996/lowcode-types'
import type { Ref } from 'vue'
import { computed, markRaw, reactive, ref, shallowRef } from 'vue'
import type { VueComponent } from '../adapter'
import { getAdapter, getRouterAdapter } from '../adapter'
import type {
  ComponentsMapItem,
  DesignOptions,
  RendererProps,
} from '../renderer'
import { buildComponents, lowCodeComponent, rendererConfig } from '../renderer'
import { vueReactivity } from '../renderer/reactivity'
import { Leaf, Slot } from './builtin-components'
import { canvasFrames } from './builtin-components/frame'
import type {
  ComponentInstance,
  DocumentInstance,
  SimulatorViewLayout,
  VueSimulatorRenderer,
} from './interface'
import { DocumentView, SimulatorRendererView } from './simulator-view'
import type { CompRootData, CompRootHTMLElement } from './utils'
import {
  ComponentRecord,
  deepMerge,
  getClientRects,
  getClosestNodeInstance,
  getClosestNodeInstanceByComponent,
  getCompRootData,
  installLinkGuard,
  isComponentRecord,
  isCompRootHTMLElement,
  setCompRootData,
} from './utils'

const builtinComponents = { Slot, Leaf }

/** What the project gives its pages. */
export interface ProjectContext {
  i18n: Record<string, object>
  locale?: string
  designerLocale?: string
  requestHandlers?: DataSourceRequestHandlers
  appHelper: {
    utils?: Record<string, unknown>
    constants?: Record<string, unknown>
    [x: string]: unknown
  }
}

export function createDocumentInstance(
  document: CanvasDocument,
  context: ProjectContext,
  host: CanvasHost,
): DocumentInstance {
  /** Component instances of each node */
  const instancesMap = new Map<string, ComponentInstance[]>()
  /** Vue component instances and their nodes, by component uid */
  const vueInstanceMap = new Map<number, CompRootData>()

  /** Bumped by `rerender`: the pages render anew and read the project again. */
  const renderKey = ref(0)

  const adapter = getAdapter()
  const checkInstanceAlive = (instance: ComponentInstance): boolean =>
    adapter.isAlive(instance)

  const setHostInstance = (
    docId: string,
    nodeId: string,
    instances: ComponentInstance[] | null,
  ) => {
    const instanceRecords = !instances
      ? null
      : instances.map(
          (inst) =>
            new ComponentRecord(docId, nodeId, adapter.instanceId(inst)),
        )
    host.setInstances(docId, nodeId, instanceRecords)
  }

  const getComponentInstance = (id: number) => {
    return vueInstanceMap.get(id)?.instance
  }

  const mountInstance = (id: string, instance: ComponentInstance | null) => {
    const docId = document.id
    if (instance == null) {
      let instances = instancesMap.get(id)
      if (instances) {
        for (const dead of instances.filter((i) => !checkInstanceAlive(i))) {
          vueInstanceMap.delete(adapter.instanceId(dead))
        }
        instances = instances.filter(checkInstanceAlive)
        if (instances.length > 0) {
          instancesMap.set(id, instances)
          setHostInstance(docId, id, instances)
        } else {
          instancesMap.delete(id)
          setHostInstance(docId, id, null)
        }
      }
      return
    }

    const el = instance.$el as CompRootHTMLElement | null
    if (!el) return

    const origId = getCompRootData(el).nodeId
    if (origId && origId !== id) {
      // A known instance updates, its root shared with another node's
      if (instancesMap.get(id)?.includes(instance)) return
      // An instance of another node is reused here: unregister it there
      unmountInstance(origId, instance)
    }

    setCompRootData(el, {
      nodeId: id,
      docId: docId,
      instance: instance,
    })
    if (el.nodeType !== Node.ELEMENT_NODE) {
      // A fragment root: its elements, except those of child nodes (marked first)
      for (const node of adapter.domNodesOf(instance) ?? []) {
        if (node instanceof HTMLElement && !isCompRootHTMLElement(node)) {
          setCompRootData(node, { nodeId: id, docId, instance })
        }
      }
    }
    let instances = instancesMap.get(id)
    if (instances) {
      const l = instances.length
      instances = instances.filter(checkInstanceAlive)
      let updated = instances.length !== l
      if (!instances.includes(instance)) {
        instances.push(instance)
        updated = true
      }
      if (!updated) return
    } else {
      instances = [instance]
    }
    vueInstanceMap.set(adapter.instanceId(instance), {
      nodeId: id,
      docId,
      instance,
    })
    instancesMap.set(id, instances)
    setHostInstance(docId, id, instances)
  }

  const isRegistered = (id: number) => vueInstanceMap.has(id)

  const findDOMNodes: DocumentInstance['findDOMNodes'] = (id) => {
    const instance = getComponentInstance(id)
    if (!instance) return null
    const nodes = adapter.domNodesOf(instance)
    if (nodes) return nodes
    // Nothing in its place: what it shows elsewhere (a dialog)
    const portals = adapter.portalsOf(instance, isRegistered)
    return portals.length ? portals : null
  }

  const getRootData: DocumentInstance['getRootData'] = (instance) =>
    vueInstanceMap.get(adapter.instanceId(instance))

  const isInside = (instance: ComponentInstance, outer: ComponentInstance) => {
    const id = adapter.instanceId(outer)
    for (let up = instance.$parent; up; up = up.$parent) {
      if (adapter.instanceId(up) === id) return true
    }
    return false
  }

  // Read anew: a dialog renders its content when it opens, without an update
  // of the component of the node
  const getOwners: DocumentInstance['getOwners'] = () => {
    const owners = new Map<Node, CompRootData>()
    for (const [nodeId, instances] of instancesMap) {
      for (const instance of instances.filter(checkInstanceAlive)) {
        const nodes = [
          instance.$el,
          ...(adapter.domNodesOf(instance) ?? []),
          ...adapter.portalsOf(instance, isRegistered),
        ]
        for (const node of nodes) {
          if (!node) continue
          const owner = owners.get(node)
          if (owner && isInside(owner.instance, instance)) continue
          owners.set(node, { docId: document.id, nodeId, instance })
        }
      }
    }
    return owners
  }

  const unmountInstance = (id: string, instance: ComponentInstance) => {
    const instances = instancesMap.get(id)
    if (instances) {
      const i = instances.indexOf(instance)
      if (i > -1) {
        const [instance] = instances.splice(i, 1)
        vueInstanceMap.delete(adapter.instanceId(instance))
        setHostInstance(document.id, id, instances)
      }
    }
  }

  const design: DesignOptions = {
    store: createDesignStore(vueReactivity()),
    nodeOf: (id) => document.getNode(id),
    onInstance: mountInstance,
    locale: () => context.designerLocale,
  }

  const rootSchema = () => {
    const { root } = document
    return root
      ? (design.store.schemaOf(root) as RendererProps['schema'])
      : null
  }

  const utils = computed(() => {
    void renderKey.value
    return {
      ...context.appHelper.utils,
      ...buildUtils(host.state.libraryMap, host.state.utils),
    }
  })
  const constants = computed(() => {
    void renderKey.value
    return {
      ...context.appHelper.constants,
      ...host.state.constants,
    }
  })
  const app: AppContext = {
    locale: () => context.locale ?? 'zh-CN',
    get messages() {
      return deepMerge(context.i18n, Reflect.get(rootSchema() ?? {}, 'i18n'))
    },
    get utils() {
      return utils.value
    },
    get constants() {
      return constants.value
    },
    get requestHandlers() {
      return context.requestHandlers
    },
  }

  return reactive({
    id: computed(() => document.id),
    path: computed(() => {
      const { fileName } = document
      return fileName.startsWith('/') ? fileName : `/${fileName}`
    }),
    key: computed(() => `${document.id}:${renderKey.value}`),
    get rootSchema() {
      return rootSchema()
    },
    app: markRaw(app),
    design: markRaw(design),
    document: computed(() => document),
    instancesMap: computed(() => instancesMap),
    mountInstance,
    unmountInstance,
    getComponentInstance,
    findDOMNodes,
    getRootData,
    getOwners,
    rerender: () => {
      // The nodes may have changed with their events off (an undo)
      design.store.dispose()
      renderKey.value++
    },
  }) as DocumentInstance
}

/** Query parameters of the designer page, readable through `$route.query`. */
function getDesignerQuery(): Record<string, string> {
  const params = new URLSearchParams(window.parent.location.search)
  return Object.fromEntries(params.entries())
}

export function createSimulatorRenderer(
  host: CanvasHost,
): VueSimulatorRenderer {
  const { state } = host
  const adapter = getAdapter()
  const loader = new AssetLoader()
  const layout: Ref<SimulatorViewLayout> = shallowRef({})
  const device: Ref<string> = shallowRef('default')
  const locale: Ref<string | undefined> = shallowRef()
  const designMode: Ref<string> = shallowRef('design')
  const libraryMap: Ref<Record<string, string>> = shallowRef({})
  const components: Ref<Record<string, VueComponent>> = shallowRef({})
  const componentsMap: Ref<Record<string, ComponentsMapItem>> = shallowRef({})
  const documentInstances: Ref<DocumentInstance[]> = shallowRef([])

  // Every key up front: Vue 2 tracks no added key
  const context: ProjectContext = reactive({
    i18n: {},
    appHelper: {
      utils: {},
      constants: {},
    },
    locale: undefined,
    designerLocale: undefined,
    requestHandlers: undefined,
  })

  const disposeFunctions: Array<() => void> = []
  disposeFunctions.push(installLinkGuard(() => designMode.value === 'design'))
  rendererConfig.setBuiltins(canvasFrames)

  const documentInstanceMap = new Map<string, DocumentInstance>()

  function _buildComponents() {
    components.value = {
      ...builtinComponents,
      ...buildComponents(
        libraryMap.value,
        componentsMap.value,
        simulator.createComponent,
      ),
    }
  }

  const router = getRouterAdapter().createMemoryRouter()
  disposeFunctions.push(
    router.guard({
      query: getDesignerQuery,
      onBlocked: () =>
        console.warn('Route navigation is not allowed in design mode'),
    }),
  )

  const simulator = reactive({
    config: markRaw(rendererConfig),
    router: markRaw(router),
    app: null,
    layout,
    device,
    locale,
    designMode,
    libraryMap,
    components,
    componentsMap,
    documentInstances,
  }) as unknown as VueSimulatorRenderer

  simulator.getComponent = (componentName) => {
    const paths = componentName.split('.')
    const subs: string[] = []
    while (paths.length > 0) {
      const component = components.value[componentName]
      if (component) {
        return getSubComponent(component, subs)
      }
      const sub = paths.pop()
      if (!sub) break
      subs.unshift(sub)
      componentName = paths.join('.')
    }
    return null
  }

  simulator.getClosestNodeInstance = (el, specId) => {
    if (isComponentRecord(el)) {
      const { cid, did } = el
      const documentInstance = documentInstanceMap.get(did)
      const instance = documentInstance?.getComponentInstance(cid) ?? null
      return (
        instance &&
        getClosestNodeInstanceByComponent(
          instance,
          specId,
          documentInstance?.getRootData,
        )
      )
    }
    return getClosestNodeInstance(
      el as Element,
      specId,
      // Most elements of a page that hold others are roots of a node
      isCompRootHTMLElement(el as Element)
        ? undefined
        : simulator.getCurrentDocument()?.getOwners(),
    )
  }

  simulator.findDOMNodes = (instance: ComponentRecord) => {
    if (instance) {
      const { did, cid, portal } = instance
      if (portal?.isConnected) return [portal]
      const documentInstance = documentInstanceMap.get(did)
      return documentInstance?.findDOMNodes(cid) ?? null
    }
    return null
  }

  simulator.getClientRects = (element) => getClientRects(element)
  simulator.setNativeSelection = setNativeSelection
  simulator.setDragging = setDragCursor

  const componentApp: AppContext = {
    locale: () => context.locale ?? 'zh-CN',
    get messages() {
      return context.i18n as AppContext['messages']
    },
    get utils() {
      return context.appHelper.utils
    },
    get constants() {
      return context.appHelper.constants
    },
  }
  /** A low-code component: renders its schema with the current components. */
  simulator.createComponent = (schema: IPublicTypeComponentSchema) =>
    lowCodeComponent(schema, () => ({
      components: components.value,
      app: componentApp,
    }))

  simulator.load = async (assets) => {
    await loader.load(assets)
    _buildComponents()
  }
  simulator.loadAsyncLibrary = async (asyncLibraryMap) => {
    await loader.loadAsyncLibrary(asyncLibraryMap)
    _buildComponents()
  }

  simulator.rerender = () => {
    for (const doc of documentInstances.value) doc.rerender()
  }
  simulator.dispose = () => {
    simulator.app?.unmount()
    for (const fn of disposeFunctions) fn()
  }
  simulator.getCurrentDocument = () => {
    const crr = state.currentDocument
    const docs = documentInstances.value
    return crr ? docs.find((doc) => doc.id === crr.id) : undefined
  }

  simulator.render = () => {
    if (simulator.app) return
    const containerId = 'app'
    let container = document.getElementById(containerId)
    if (!container) {
      container = document.createElement('div')
      document.body.appendChild(container)
      container.id = containerId
    }
    document.documentElement.classList.add('engine-page')
    document.body.classList.add('engine-document')
    simulator.app = markRaw(
      adapter.mount(SimulatorRendererView, { simulator }, container, router),
    )
  }

  disposeFunctions.push(
    host.effect(() => {
      layout.value = (state.layout as SimulatorViewLayout | undefined) ?? {}

      if (
        libraryMap.value !== state.libraryMap ||
        componentsMap.value !== state.componentsMap
      ) {
        libraryMap.value = state.libraryMap
        componentsMap.value = state.componentsMap as Record<
          string,
          ComponentsMapItem
        >
        _buildComponents()
      }

      locale.value = state.locale
      device.value = state.device
      designMode.value = state.designMode
      context.locale = state.locale
      context.designerLocale = state.designerLocale
      context.requestHandlers = state.requestHandlers
    }),
  )

  disposeFunctions.push(
    host.effect(() => {
      const { documents } = state
      const liveIds = new Set(documents.map((doc) => doc.id))
      for (const id of [...documentInstanceMap.keys()]) {
        if (!liveIds.has(id)) {
          documentInstanceMap.delete(id)
          router.removeRoute(id)
        }
      }

      documentInstances.value = documents.map((doc) => {
        let documentInstance = documentInstanceMap.get(doc.id)
        if (!documentInstance) {
          const created = createDocumentInstance(doc, context, host)
          documentInstance = created
          documentInstanceMap.set(doc.id, created)
          router.addRoute({
            name: created.id,
            path: created.path,
            component: DocumentView,
            props: () => ({ documentInstance: created, simulator }),
          })
        }
        return documentInstance
      })

      const inst = simulator.getCurrentDocument()
      if (inst && inst.id !== router.currentRouteName) {
        router.replace(inst.id)
      }
    }),
  )

  disposeFunctions.push(
    host.effect(() => {
      const { appHelper } = state
      if (!appHelper) return
      const { utils, constants, ...others } = appHelper
      Object.assign(context.appHelper, {
        utils: Array.isArray(utils)
          ? buildUtils(state.libraryMap, utils as ProjectUtil[])
          : (utils ?? {}),
        constants: constants ?? {},
        ...others,
      })
    }),
    host.effect(() => {
      context.i18n = state.messages
    }),
  )

  return simulator
}
