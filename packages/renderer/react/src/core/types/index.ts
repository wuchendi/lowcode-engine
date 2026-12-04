import type {
  BuiltinSimulatorHost,
  BuiltinSimulatorRenderer,
} from '@cdlab996/lowcode-designer'
import type { DataSourceRequestHandlers } from '@cdlab996/lowcode-protocol'
import type {
  IPublicTypeNodeSchema,
  IPublicTypeRootSchema,
} from '@cdlab996/lowcode-types'
import type { ComponentLifecycle, CSSProperties } from 'react'

export type ISchema = IPublicTypeNodeSchema | IPublicTypeRootSchema

/*
 ** Structural type of a React class component
 */
interface IGeneralComponent<P = {}, S = {}, SS = any>
  extends ComponentLifecycle<P, S, SS> {
  readonly props: Readonly<P> & Readonly<{ children?: any | undefined }>
  state: Readonly<S>
  context: any
  setState<K extends keyof S>(
    state:
      | ((prevState: Readonly<S>, props: Readonly<P>) => Pick<S, K> | S | null)
      | (Pick<S, K> | S | null),
    callback?: () => void,
  ): void
  forceUpdate(callback?: () => void): void
  render(): any
}

export type IGeneralConstructor<
  T = {
    [key: string]: any
  },
  S = {
    [key: string]: any
  },
  D = any,
> = new <TT = T, SS = S, DD = D>(
  props: TT,
  context: any,
) => IGeneralComponent<TT, SS, DD>

/**
 * duck-typed History
 *
 * @see https://github.com/ReactTraining/history/tree/master/docs/api-reference.md
 */
interface IHistoryLike {
  readonly action: any
  readonly location: ILocationLike
  createHref: (to: any) => string
  push: (to: any, state?: any) => void
  replace: (to: any, state?: any) => void
  go: (delta: any) => void
  back: () => void
  forward: () => void
  listen: (listener: any) => () => void
  block: (blocker: any) => () => void
}

/**
 * duck-typed History.Location
 *
 * @see https://github.com/remix-run/history/blob/dev/docs/api-reference.md#location
 */
export interface ILocationLike {
  pathname: any
  search: any
  state: any
  hash: any
  key?: any
}

export type IRendererAppHelper = Partial<{
  /** Global utility functions */
  utils: Record<string, any>

  /** Global constants */
  constants: Record<string, any>

  /** react-router location instance */
  location: ILocationLike

  /** react-router history instance */
  history: IHistoryLike

  /** @experimental Internal use */
  logParams: Record<string, any>

  /** @experimental Internal use */
  addons: Record<string, any>

  /** @experimental Internal use */
  requestHandlersMap: DataSourceRequestHandlers
}>

/**
 * Options available to the renderer
 *
 * @see @todo
 */
export interface IRendererProps {
  /** Data conforming to the low-code building protocol */
  schema: IPublicTypeRootSchema | IPublicTypeNodeSchema

  /** Instances the components depend on */
  components: Record<string, IGeneralComponent>

  /** CSS class name */
  className?: string

  /** style */
  style?: CSSProperties

  /** id */
  id?: string | number

  /** Locale */
  locale?: string

  /**
   * i18n messages, as described in the component description protocol (2.6 i18n)
   * */
  messages?: Record<string, any>

  /** Global context of the renderer; its contents are accessible from low-code via this, e.g. this.utils */
  appHelper?: IRendererAppHelper

  /**
   * Components map, as described in the component description protocol.
   * Used while designing to improve the editing experience.
   *
   * > Not needed in production
   */
  componentsMap?: { [key: string]: any }

  /** Design mode: live or design */
  designMode?: string

  /** Whether the renderer is suspended. When true, shouldComponentUpdate of the outermost container always returns false; used for drill-down editing and multi-engine rendering. */
  suspended?: boolean

  /** Hook called when a component ref is obtained */
  onCompGetRef?: (schema: IPublicTypeNodeSchema, ref: any) => void

  /** Callback for component ctx updates */
  onCompGetCtx?: (schema: IPublicTypeNodeSchema, ref: any) => void

  /** Whether the incoming schema has changed */
  getSchemaChangedSymbol?: () => boolean

  /** Set whether the schema has changed */
  setSchemaChangedSymbol?: (symbol: boolean) => void

  /** Custom hook for creating elements */
  customCreateElement?: (Component: any, props: any, children: any) => any

  /** Render type of the current module */
  rendererName?: 'LowCodeRenderer' | 'PageRenderer' | string

  /** Component shown when a component is not found */
  notFoundComponent?: IGeneralComponent

  /** Component shown when a component fails to render */
  faultComponent?: IGeneralComponent

  /**  */
  faultComponentMap?: {
    [prop: string]: IGeneralComponent
  }

  /** Device info */
  device?: string

  /**
   * @default true
   * Whether JSExpression may access context variables only via this
   */
  thisRequiredInJSE?: boolean

  /**
   * @default false
   * In strict not-found mode the renderer does not fall back to a default container component
   */
  enableStrictNotFoundMode?: boolean
}

export interface IRendererState {
  engineRenderError?: boolean
  error?: Error
}

/**
 * Options available to internal renderer modules
 */
export interface IBaseRendererProps {
  locale?: string
  messages: Record<string, any>
  __appHelper: IRendererAppHelper
  __components: Record<string, any>
  __ctx: Record<string, any>
  __schema: IPublicTypeRootSchema
  __host?: BuiltinSimulatorHost
  __container?: BuiltinSimulatorRenderer
  config?: Record<string, any>
  designMode?: 'design'
  className?: string
  style?: CSSProperties
  id?: string | number
  getSchemaChangedSymbol?: () => boolean
  setSchemaChangedSymbol?: (symbol: boolean) => void
  thisRequiredInJSE?: boolean
  documentId?: string
  getNode?: any

  /**
   * Device type, default: 'default'
   */
  device?: 'default' | 'mobile' | string
  componentName?: string
}

export interface INodeInfo {
  schema?: IPublicTypeNodeSchema
  Comp: any
  componentInfo?: any
  componentChildren?: any
}

export interface JSExpression {
  type: string
  value: string
}

export interface IRuntime {
  [key: string]: any
  Component: IGeneralConstructor
  PureComponent: IGeneralConstructor
  createElement: (...args: any) => any
  createContext: (...args: any) => any
  forwardRef: (...args: any) => any
  findDOMNode: (...args: any) => any
}

export interface IRendererModules {
  BaseRenderer?: IBaseRenderComponent
  PageRenderer: IBaseRenderComponent
  ComponentRenderer: IBaseRenderComponent
  BlockRenderer?: IBaseRenderComponent
  AddonRenderer?: IBaseRenderComponent
  TempRenderer?: IBaseRenderComponent
  DivRenderer?: IBaseRenderComponent
}

export interface IBaseRendererContext {
  appHelper: IRendererAppHelper
  components: Record<string, IGeneralComponent>
  engine: IRuntime
  pageContext?: IBaseRenderComponent
  compContext?: IBaseRenderComponent
}

export type IBaseRendererInstance = IGeneralComponent<
  IBaseRendererProps,
  Record<string, any>,
  any
> & {
  reloadDataSource(): Promise<any>
  __beforeInit(props: IBaseRendererProps): void
  __init(props: IBaseRendererProps): void
  __afterInit(props: IBaseRendererProps): void
  __executeLifeCycleMethod(method: string, args?: any[]): void
  __bindCustomMethods(props: IBaseRendererProps): void
  __generateCtx(ctx: Record<string, any>): void
  __parseData(data: any, ctx?: any): any
  __initDataSource(props: IBaseRendererProps): void
  __render(): void
  __getRef(ref: any): void
  __getSchemaChildrenVirtualDom(
    schema: IPublicTypeNodeSchema | undefined,
    Comp: any,
    nodeChildrenMap?: any,
  ): any
  __getComponentProps(
    schema: IPublicTypeNodeSchema | undefined,
    scope: any,
    Comp: any,
    componentInfo?: any,
  ): any
  __createDom(): any
  __createVirtualDom(
    schema: any,
    self: any,
    parentInfo: INodeInfo,
    idx: string | number,
  ): any
  __createLoopVirtualDom(
    schema: any,
    self: any,
    parentInfo: INodeInfo,
    idx: number | string,
  ): any
  __parseProps(props: any, self: any, path: string, info: INodeInfo): any
  __initDebug?(): void
  __debug(...args: any[]): void
  __renderContextProvider(customProps?: object, children?: any): any
  __renderContextConsumer(children: any): any
  __renderContent(children: any): any
  __checkSchema(
    schema: IPublicTypeNodeSchema | undefined,
    extraComponents?: string | string[],
  ): any
  __renderComp(Comp: any, ctxProps: object): any
  $(filedId: string, instance?: any): any
}

export interface IBaseRenderComponent {
  new (props: IBaseRendererProps, context: any): IBaseRendererInstance
}

export interface IRenderComponent {
  displayName: string
  defaultProps: IRendererProps
  findDOMNode: (...args: any) => any

  new (
    props: IRendererProps,
    context: any,
  ): IGeneralComponent<IRendererProps, IRendererState> & {
    [x: string]: any
    __getRef: (ref: any) => void
    componentDidMount(): Promise<void> | void
    componentDidUpdate(): Promise<void> | void
    componentWillUnmount(): Promise<void> | void
    componentDidCatch(e: any): Promise<void> | void
    shouldComponentUpdate(nextProps: IRendererProps): boolean
    isValidComponent(SetComponent: any): any
    createElement(SetComponent: any, props: any, children?: any): any
    getNotFoundComponent(): any
    getFaultComponent(): any
  }
}
