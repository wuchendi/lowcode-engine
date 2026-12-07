import type {
  INode,
  IPublicTypePropChangeOptions,
} from '@cdlab996/lowcode-designer'
import { isNil } from '@cdlab996/lowcode-protocol'
import type {
  IPublicTypeEngineOptions,
  IPublicTypeNodeSchema,
} from '@cdlab996/lowcode-types'
import { GlobalEvent, IPublicEnumTransformStage } from '@cdlab996/lowcode-types'
import {
  cloneEnumerableProperty,
  isReactComponent,
} from '@cdlab996/lowcode-utils'
import adapter from '../adapter'
import type * as types from '../types/index'
import { debounce } from '../utils/common'
import logger from '../utils/logger'

export interface IComponentHocInfo {
  schema: any
  baseRenderer: types.IBaseRendererInstance
  componentInfo: any
  scope: any
}

export interface IComponentHocProps {
  __tag: any
  componentId: any
  _leaf: any
  forwardedRef?: any
}

export interface IComponentHocState {
  childrenInState: boolean
  nodeChildren: any
  nodeCacheProps: any

  /** Controls visibility */
  visible: boolean

  /** Controls whether to render */
  condition: boolean
  nodeProps: any
}

type DesignMode = Pick<IPublicTypeEngineOptions, 'designMode'>['designMode']

export interface IComponentHoc {
  designMode: DesignMode | DesignMode[]
  hoc: IComponentConstruct
}

export type IComponentConstruct = (
  Comp: types.IBaseRenderComponent,
  info: IComponentHocInfo,
) => types.IGeneralConstructor

interface IProps {
  _leaf: INode | undefined

  visible: boolean

  componentId: number

  children?: INode[]

  __tag: number

  forwardedRef?: any
}

enum RerenderType {
  All = 'All',
  ChildChanged = 'ChildChanged',
  PropsChanged = 'PropsChanged',
  VisibleChanged = 'VisibleChanged',
  MinimalRenderUnit = 'MinimalRenderUnit',
}

// Cache Leaf-level components to avoid re-render issues
class LeafCache {
  /** Component cache */
  component = new Map()

  /**
   * State cache. Scenario: after a prop change the component is destroyed, state is empty and the changed prop is not shown
   */
  state = new Map()

  /**
   * Cache of subscribed events that trigger a rerender
   */
  event = new Map()

  ref = new Map()

  constructor(
    public documentId: string,
    public device: string,
  ) {}
}

let cache: LeafCache

/** Fallback for nodes that were not rendered, or rendered without a LeafWrapper */
function initRerenderEvent({ schema, __debug, container, getNode }: any) {
  const leaf = getNode?.(schema.id)
  if (
    !leaf ||
    cache.event.get(schema.id)?.clear ||
    leaf === cache.event.get(schema.id)
  ) {
    return
  }
  cache.event
    .get(schema.id)
    ?.dispose.forEach((disposeFn: any) => disposeFn && disposeFn())
  const debounceRerender = debounce(() => {
    container.rerender()
  }, 20)
  cache.event.set(schema.id, {
    clear: false,
    leaf,
    dispose: [
      leaf?.onPropChange?.(() => {
        if (!container.autoRepaintNode) {
          return
        }
        __debug(
          `${schema.componentName}[${schema.id}] leaf not render in SimulatorRendererView, leaf onPropsChange make rerender`,
        )
        debounceRerender()
      }),
      leaf?.onChildrenChange?.(() => {
        if (!container.autoRepaintNode) {
          return
        }
        __debug(
          `${schema.componentName}[${schema.id}] leaf not render in SimulatorRendererView, leaf onChildrenChange make rerender`,
        )
        debounceRerender()
      }) as Function,
      leaf?.onVisibleChange?.(() => {
        if (!container.autoRepaintNode) {
          return
        }
        __debug(
          `${schema.componentName}[${schema.id}] leaf not render in SimulatorRendererView, leaf onVisibleChange make rerender`,
        )
        debounceRerender()
      }),
    ],
  })
}

/** Clear the globally registered events of rendered nodes */
function clearRerenderEvent(id: string): void {
  if (cache.event.get(id)?.clear) {
    return
  }
  cache.event
    .get(id)
    ?.dispose?.forEach((disposeFn: any) => disposeFn && disposeFn())
  cache.event.set(id, {
    clear: true,
    dispose: [],
  })
}

// Wrap every component in a Leaf HOC so it re-renders itself when its own props change
export function leafWrapper(
  Comp: types.IBaseRenderComponent,
  { schema, baseRenderer, componentInfo, scope }: IComponentHocInfo,
) {
  const {
    __debug,
    __getComponentProps: getProps,
    __getSchemaChildrenVirtualDom: getChildren,
    __parseData,
  } = baseRenderer
  const { engine } = baseRenderer.context
  const host = baseRenderer.props?.__host
  const curDocumentId = baseRenderer.props?.documentId ?? ''
  const curDevice = baseRenderer.props?.device ?? ''
  const getNode = baseRenderer.props?.getNode
  const container = baseRenderer.props?.__container
  const setSchemaChangedSymbol = baseRenderer.props?.setSchemaChangedSymbol
  const editor = host?.designer?.editor
  const runtime = adapter.getRuntime()
  const { forwardRef, createElement } = runtime
  const Component = runtime.Component as types.IGeneralConstructor<
    IComponentHocProps,
    IComponentHocState
  >

  const componentCacheId = schema.id

  if (
    !cache ||
    (curDocumentId && curDocumentId !== cache.documentId) ||
    (curDevice && curDevice !== cache.device)
  ) {
    cache?.event.forEach((event) => {
      event.dispose?.forEach((disposeFn: any) => disposeFn && disposeFn())
    })
    cache = new LeafCache(curDocumentId, curDevice)
  }

  if (!isReactComponent(Comp)) {
    logger.error(`${schema.componentName} component may be has errors: `, Comp)
  }

  initRerenderEvent({
    schema,
    __debug,
    container,
    getNode,
  })

  if (
    curDocumentId &&
    cache.component.has(componentCacheId) &&
    cache.component.get(componentCacheId).Comp === Comp
  ) {
    return cache.component.get(componentCacheId).LeafWrapper
  }

  const getLeaf = (props: IComponentHocProps): INode | undefined => {
    if (props._leaf?.isMock) {
      // A low-code component updates as a whole; its inner components need not listen to these events
      return undefined
    }

    return getNode?.(componentCacheId)
  }

  const getDefaultState = (props: any) => {
    const { hidden = false, condition } =
      props.__inner__ ||
      getLeaf(props)?.export?.(IPublicEnumTransformStage.Render) ||
      {}
    return {
      nodeChildren: null,
      childrenInState: false,
      visible: !hidden,
      condition: __parseData?.(condition ?? true, scope),
      nodeCacheProps: {},
      nodeProps: {},
    }
  }

  class LeafHoc extends Component {
    recordInfo: {
      startTime?: number | null
      type?: string
      node?: INode
    } = {}

    private curEventLeaf: INode | undefined

    static displayName = schema.componentName

    disposeFunctions: Array<(() => void) | Function> = []

    __component_tag = 'leafWrapper'

    renderUnitInfo: {
      minimalUnitId?: string
      minimalUnitName?: string
      singleRender?: boolean
    }

    // Debounce the minimal render unit
    makeUnitRenderDebounced = debounce(() => {
      this.beforeRender(RerenderType.MinimalRenderUnit)
      const schema = this.leaf?.export?.(IPublicEnumTransformStage.Render)
      if (!schema) {
        return
      }
      const nextProps = getProps(schema, scope, Comp, componentInfo)
      const children = getChildren(schema, scope, Comp)
      const nextState = {
        nodeProps: nextProps,
        nodeChildren: children,
        childrenInState: true,
      }
      if (!isNil(nextProps.children)) {
        nextState.nodeChildren = nextProps.children
      }

      __debug(
        `${this.leaf?.componentName}(${this.props.componentId}) MinimalRenderUnit Render!`,
      )
      this.setState(nextState)
    }, 20)

    constructor(props: IProps, context: any) {
      super(props, context)
      // Listen to the following events and update on change
      __debug(
        `${schema.componentName}[${this.props.componentId}] leaf render in SimulatorRendererView`,
      )
      clearRerenderEvent(componentCacheId)
      this.curEventLeaf = this.leaf

      cache.ref.set(componentCacheId, {
        makeUnitRender: this.makeUnitRender,
      })

      let cacheState = cache.state.get(componentCacheId)
      if (!cacheState || cacheState.__tag !== props.__tag) {
        cacheState = getDefaultState(props)
      }

      this.state = { ...cacheState, __tag: props.__tag }
    }

    recordTime = () => {
      if (!this.recordInfo.startTime) {
        return
      }
      const endTime = Date.now()
      const nodeCount = host?.designer?.currentDocument?.getNodeCount?.()
      const componentName =
        this.recordInfo.node?.componentName ||
        this.leaf?.componentName ||
        'UnknownComponent'
      editor?.eventBus.emit(GlobalEvent.Node.Rerender, {
        componentName,
        time: endTime - this.recordInfo.startTime,
        type: this.recordInfo.type,
        nodeCount,
      })
      this.recordInfo.startTime = null
    }

    makeUnitRender = () => {
      this.makeUnitRenderDebounced()
    }

    get autoRepaintNode() {
      return container?.autoRepaintNode
    }

    static getDerivedStateFromProps(props: IProps, state: any) {
      if (props.__tag === state.__tag) {
        return null
      }
      const { visible, ...resetState } = getDefaultState(props)
      return { ...resetState, __tag: props.__tag }
    }

    componentDidUpdate(prevProps: IProps) {
      if (prevProps.__tag !== this.props.__tag) {
        const _leaf = getNode?.(this.props.componentId)
        if (_leaf && this.curEventLeaf && _leaf !== this.curEventLeaf) {
          this.disposeFunctions.forEach((fn) => fn())
          this.disposeFunctions = []
          this.initOnChildrenChangeEvent(_leaf)
          this.initOnPropsChangeEvent(_leaf)
          this.initOnVisibleChangeEvent(_leaf)
          this.curEventLeaf = _leaf
        }
      }
      this.recordTime()
    }

    componentDidMount() {
      const _leaf = this.leaf
      this.initOnPropsChangeEvent(_leaf)
      this.initOnChildrenChangeEvent(_leaf)
      this.initOnVisibleChangeEvent(_leaf)
      this.recordTime()
      // The node's instance, whatever the component gives as its ref
      engine.props?.onCompGetRef?.(schema, this)
    }

    setState(state: any) {
      cache.state.set(componentCacheId, {
        ...this.state,
        ...state,
        __tag: this.props.__tag,
      })
      super.setState(state)
    }

    /** Runs before a render triggered by an internal prop change */
    beforeRender(type: string, node?: INode): void {
      this.recordInfo.startTime = Date.now()
      this.recordInfo.type = type
      this.recordInfo.node = node
      setSchemaChangedSymbol?.(true)
    }

    judgeMiniUnitRender() {
      if (!this.renderUnitInfo) {
        this.getRenderUnitInfo()
      }

      const renderUnitInfo = this.renderUnitInfo || {
        singleRender: true,
      }

      if (renderUnitInfo.singleRender) {
        return
      }

      const ref = cache.ref.get(renderUnitInfo.minimalUnitId)

      if (!ref) {
        __debug('Cant find minimalRenderUnit ref! This make rerender!')
        container?.rerender()
        return
      }
      __debug(
        `${this.leaf?.componentName}(${this.props.componentId}) need render, make its minimalRenderUnit ${renderUnitInfo.minimalUnitName}(${renderUnitInfo.minimalUnitId})`,
      )
      ref.makeUnitRender()
    }

    getRenderUnitInfo(leaf = this.leaf) {
      // The leaf may be mocked inside a low-code component; skip the minimal render unit check
      if (!leaf || typeof leaf.isRoot !== 'function') {
        return
      }

      if (leaf.isRootNode) {
        this.renderUnitInfo = {
          singleRender: true,
          ...(this.renderUnitInfo || {}),
        }
      }
      if (leaf.componentMeta.isMinimalRenderUnit) {
        this.renderUnitInfo = {
          minimalUnitId: leaf.id,
          minimalUnitName: leaf.componentName,
          singleRender: false,
        }
      }
      if (leaf.hasLoop()) {
        // For an element with a loop config, the parent is the minimal render unit
        this.renderUnitInfo = {
          minimalUnitId: leaf?.parent?.id,
          minimalUnitName: leaf?.parent?.componentName,
          singleRender: false,
        }
      }
      if (leaf.parent) {
        this.getRenderUnitInfo(leaf.parent)
      }
    }

    /** Listen to prop changes */
    initOnPropsChangeEvent(leaf = this.leaf): void {
      // The changes since the last render, by key
      const changes = new Map<
        IPublicTypePropChangeOptions['key'],
        IPublicTypePropChangeOptions['newValue']
      >()
      const handlePropsChange = debounce(() => {
        const changed = new Map(changes)
        changes.clear()
        const node = leaf

        // If the loop condition changes, re-render from the root node
        // With nested loops we cannot tell which level to re-render from yet, so use this blunt approach for now
        if (changed.delete('___loop___')) {
          __debug('key is ___loop___, render a page!')
          container?.rerender()
          // The scope changed, so clear the cache and use the new scope
          cache.component.delete(componentCacheId)
        }

        // One setState: the state cache is taken from the state before it
        const conditionState: Partial<IComponentHocState> = {}
        if (changed.delete('___condition___')) {
          const { condition } =
            this.leaf?.export(IPublicEnumTransformStage.Render) || {}
          const conditionValue = __parseData?.(condition ?? true, scope)
          __debug(
            `key is ___condition___, change condition value to [${condition}]`,
          )
          // The condition expression changed
          conditionState.condition = conditionValue
          if (!changed.size) this.setState(conditionState)
        }

        if (!changed.size) return
        this.beforeRender(RerenderType.PropsChanged)
        const { state } = this
        const { nodeCacheProps } = state
        const nodeSchema = node?.export?.(
          IPublicEnumTransformStage.Render,
        ) as IPublicTypeNodeSchema
        const nodeProps = getProps(nodeSchema, scope, Comp, componentInfo)
        for (const [key, newValue] of changed) {
          if (key && !(key in nodeProps) && key in this.props) {
            // When the key is in this.props but not in the computed values, override the this.props value with newValue
            nodeCacheProps[key] = newValue
          }
        }
        __debug(
          `${leaf?.componentName}[${this.props.componentId}] component trigger onPropsChange!`,
          nodeProps,
          nodeCacheProps,
          changed,
        )
        this.setState(
          'children' in nodeProps || changed.has('children')
            ? {
                ...conditionState,
                // Without a `children` prop, the node children show again
                nodeChildren: isNil(nodeProps.children)
                  ? getChildren(nodeSchema, scope, Comp)
                  : nodeProps.children,
                nodeProps,
                childrenInState: true,
                nodeCacheProps,
              }
            : {
                ...conditionState,
                nodeProps,
                nodeCacheProps,
              },
        )

        this.judgeMiniUnitRender()
      })
      const dispose = leaf?.onPropChange?.(
        (propChangeInfo: IPublicTypePropChangeOptions) => {
          if (!this.autoRepaintNode) {
            return
          }
          changes.set(propChangeInfo.key, propChangeInfo.newValue)
          handlePropsChange()
        },
      )

      dispose && this.disposeFunctions.push(dispose)
    }

    /**
     * Listen to visibility changes
     */
    initOnVisibleChangeEvent(leaf = this.leaf) {
      const dispose = leaf?.onVisibleChange?.((flag: boolean) => {
        if (!this.autoRepaintNode) {
          return
        }
        if (this.state.visible === flag) {
          return
        }

        __debug(
          `${leaf?.componentName}[${this.props.componentId}] component trigger onVisibleChange(${flag}) event`,
        )
        this.beforeRender(RerenderType.VisibleChanged)
        this.setState({
          visible: flag,
        })
        this.judgeMiniUnitRender()
      })

      dispose && this.disposeFunctions.push(dispose)
    }

    /**
     * Listen to child changes (drag, delete...)
     */
    initOnChildrenChangeEvent(leaf = this.leaf) {
      const dispose = leaf?.onChildrenChange?.((param): void => {
        if (!this.autoRepaintNode) {
          return
        }
        const { type, node } = param || {}
        this.beforeRender(`${RerenderType.ChildChanged}-${type}`, node)
        // TODO: cache the children of sibling elements.
        // Caching second-level children breaks the Next query filter component
        // Caching first-level children breaks the Next Tab component
        const nextChild = getChildren(
          leaf?.export?.(IPublicEnumTransformStage.Render) as types.ISchema,
          scope,
          Comp,
        )
        __debug(
          `${schema.componentName}[${this.props.componentId}] component trigger onChildrenChange event`,
          nextChild,
        )
        this.setState({
          nodeChildren: nextChild,
          childrenInState: true,
        })
        this.judgeMiniUnitRender()
      })
      dispose && this.disposeFunctions.push(dispose)
    }

    componentWillUnmount() {
      this.disposeFunctions.forEach((fn) => fn())
    }

    get hasChildren(): boolean {
      if (!this.state.childrenInState) {
        return 'children' in this.props
      }

      return true
    }

    get children(): any {
      if (this.state.childrenInState) {
        return this.state.nodeChildren
      }
      if (this.props.children && !Array.isArray(this.props.children)) {
        return [this.props.children]
      }
      if (this.props.children && this.props.children.length) {
        return this.props.children
      }
      return this.props.children
    }

    get leaf(): INode | undefined {
      return getLeaf(this.props)
    }

    render() {
      if (!this.state.visible || !this.state.condition) {
        return null
      }

      const { forwardedRef, ...rest } = this.props

      const compProps = {
        ...rest,
        ...(this.state.nodeCacheProps || {}),
        ...(this.state.nodeProps || {}),
        children: [],
        __id: this.props.componentId,
        ref: forwardedRef,
      }

      // biome-ignore lint/performance/noDelete: the key must be absent, not undefined
      delete compProps.__inner__

      if (this.hasChildren) {
        return engine.createElement(Comp, compProps, this.children)
      }

      return engine.createElement(Comp, compProps)
    }
  }

  let LeafWrapper = forwardRef((props: any, ref: any) => {
    return createElement(LeafHoc, {
      ...props,
      forwardedRef: ref,
    })
  })

  LeafWrapper = cloneEnumerableProperty(LeafWrapper, Comp)

  LeafWrapper.displayName = (Comp as any).displayName

  cache.component.set(componentCacheId, {
    LeafWrapper,
    Comp,
  })

  return LeafWrapper
}
