/* eslint-disable no-console */
/* eslint-disable max-len */
import {
  createDataSourceManager,
  fileClassNameOf,
  isJSSlot,
  isNodeData,
  isNodeSchemaLike,
  loopArgsOf,
  parseI18n,
  splitNodeSchema,
} from '@cdlab996/lowcode-protocol'
import type {
  IPublicTypeCompositeValue,
  IPublicTypeJSONValue,
  IPublicTypeNodeData,
  IPublicTypeNodeSchema,
} from '@cdlab996/lowcode-types'
import {
  isI18nData,
  isJSExpression,
  isJSFunction,
} from '@cdlab996/lowcode-utils'
import classnames from 'classnames'
import adapter from '../adapter'
import divFactory from '../components/Div'
import { resolveComponent } from '../components/elements'
import visualDomFactory from '../components/VisualDom'
import contextFactory from '../context'
import { compWrapper } from '../hoc'
import type { IComponentConstruct } from '../hoc/leaf'
import { leafWrapper } from '../hoc/leaf'
import type {
  IBaseRenderComponent,
  IBaseRendererContext,
  IBaseRendererProps,
  INodeInfo,
  IRendererAppHelper,
} from '../types'
import {
  capitalizeFirstLetter,
  forEach,
  getI18n,
  getValue,
  isEmpty,
  isFileSchema,
  parseData,
  parseExpression,
  parseThisRequiredExpression,
  transformArrayToMap,
  transformStringToFunction,
} from '../utils'
import isUseLoop from '../utils/is-use-loop'
import logger from '../utils/logger'

/**
 * execute method in schema.lifeCycles with context
 * @PRIVATE
 */
export function executeLifeCycleMethod(
  context: any,
  schema: IPublicTypeNodeSchema,
  method: string,
  args: any,
  thisRequiredInJSE: boolean | undefined,
): any {
  if (!context || !isNodeSchemaLike(schema) || !method) {
    return
  }
  const lifeCycleMethods = getValue(schema, 'lifeCycles', {}) ?? {}
  let fn = lifeCycleMethods[method]

  if (!fn) {
    return
  }

  // TODO: cache
  if (isJSExpression(fn) || isJSFunction(fn)) {
    fn = thisRequiredInJSE
      ? parseThisRequiredExpression(fn, context)
      : parseExpression(fn, context)
  }

  if (typeof fn !== 'function') {
    logger.error(`Lifecycle method ${method} is not a function`, fn)
    return
  }

  try {
    return fn.apply(context, args)
  } catch (e) {
    logger.error(
      `[${schema.componentName}] lifecycle method ${method} failed`,
      e,
    )
  }
}

/**
 * A value key of a `dataSource` config: JSON with sorted object keys, so a
 * re-parsed copy of the schema keeps its key; functions count by their source.
 * @PRIVATE
 */
export function dataSourceKeyOf(dataSource: unknown): string {
  return (
    JSON.stringify(dataSource ?? null, (_key, value) => {
      if (typeof value === 'function') return String(value)
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        return Object.fromEntries(
          Object.keys(value)
            .sort()
            .map((key) => [key, value[key]]),
        )
      }
      return value
    }) ?? ''
  )
}

/**
 * The children a node renders, read like the code generator does
 * (`splitNodeSchema`): the `children` slot, else a `children` prop that is
 * node data, else the node children.
 * @PRIVATE
 */
export function getSchemaChildren(schema: IPublicTypeNodeSchema | undefined) {
  if (!schema) {
    return
  }
  const { slots, children } = splitNodeSchema(schema)
  if (slots.default) {
    return slots.default.children as IPublicTypeNodeData | IPublicTypeNodeData[]
  }
  return children.length ? (children as IPublicTypeNodeData[]) : undefined
}

export default function baseRendererFactory(): IBaseRenderComponent {
  const { BaseRenderer: customBaseRenderer } = adapter.getRenderers()

  if (customBaseRenderer) {
    return customBaseRenderer
  }

  const { Component, createElement } = adapter.getRuntime()
  const Div = divFactory()
  const VisualDom = visualDomFactory()
  const AppContext = contextFactory()

  const DESIGN_MODE = {
    EXTEND: 'extend',
    BORDER: 'border',
    PREVIEW: 'preview',
  }
  // antd overlays render nothing in place: a div keeps them selectable
  const OVERLAY_LIST = ['Modal', 'Drawer']
  let scopeIdx = 0

  return class BaseRenderer extends Component<
    IBaseRendererProps,
    Record<string, any>
  > {
    [key: string]: any

    static displayName = 'BaseRenderer'

    static defaultProps = {
      __schema: {},
    }

    static contextType = AppContext

    i18n: any
    getLocale: any
    setLocale: any
    dataSourceMap: Record<string, any> = {}

    __namespace = 'base'
    __compScopes: Record<string, any> = {}
    __instanceMap: Record<string, any> = {}
    /** The current data source manager: its config key, active until replaced or unmounted. */
    __dataSource?: { key: string; active: boolean }

    /**
     * keep track of customMethods added to this context
     *
     * @type {any}
     */
    __customMethodsList: any[] = []
    __parseExpression: any
    __ref: any

    /**
     * reference of style element contains schema.css
     *
     * @type {any}
     */
    __styleElement: any

    constructor(props: IBaseRendererProps, context: IBaseRendererContext) {
      super(props, context)
      this.context = context
      this.__parseExpression = (str: string, self: any) => {
        return parseExpression({
          str,
          self,
          thisRequired: props?.thisRequiredInJSE,
          logScope: props.componentName,
        })
      }
      this.__beforeInit(props)
      this.__init(props)
      this.__afterInit(props)
      this.__debug(`constructor - ${props?.__schema?.fileName}`)
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    __beforeInit(_props: IBaseRendererProps) {}

    __init(props: IBaseRendererProps) {
      this.__compScopes = {}
      this.__instanceMap = {}
      this.__bindCustomMethods(props)
      this.__initI18nAPIs()
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    __afterInit(_props: IBaseRendererProps) {}

    static getDerivedStateFromProps(props: IBaseRendererProps, state: any) {
      const result = executeLifeCycleMethod(
        this,
        props?.__schema,
        'getDerivedStateFromProps',
        [props, state],
        props.thisRequiredInJSE,
      )
      return result === undefined ? null : result
    }

    async getSnapshotBeforeUpdate(...args: any[]) {
      this.__executeLifeCycleMethod('getSnapshotBeforeUpdate', args)
      this.__debug(
        `getSnapshotBeforeUpdate - ${this.props?.__schema?.fileName}`,
      )
    }

    async componentDidMount(...args: any[]) {
      this.reloadDataSource()
      this.__executeLifeCycleMethod('componentDidMount', args)
      this.__debug(`componentDidMount - ${this.props?.__schema?.fileName}`)
    }

    async componentDidUpdate(...args: any[]) {
      this.__executeLifeCycleMethod('componentDidUpdate', args)
      this.__debug(`componentDidUpdate - ${this.props.__schema.fileName}`)
    }

    async componentWillUnmount(...args: any[]) {
      this.__executeLifeCycleMethod('componentWillUnmount', args)
      this.__deactivateDataSource()
      this.__styleElement?.remove()
      this.__styleElement = undefined
      this.__debug(`componentWillUnmount - ${this.props?.__schema?.fileName}`)
    }

    async componentDidCatch(...args: any[]) {
      this.__executeLifeCycleMethod('componentDidCatch', args)
      logger.warn(args)
    }

    reloadDataSource = (): Promise<any> => Promise.resolve({})

    shouldComponentUpdate() {
      if (
        this.props.getSchemaChangedSymbol?.() &&
        this.props.__container?.rerender
      ) {
        this.props.__container?.rerender()
        return false
      }
      return true
    }

    forceUpdate() {
      if (this.shouldComponentUpdate()) {
        super.forceUpdate()
      }
    }

    /**
     * execute method in schema.lifeCycles
     * @PRIVATE
     */
    __executeLifeCycleMethod = (method: string, args?: any) => {
      executeLifeCycleMethod(
        this,
        this.props.__schema,
        method,
        args,
        this.props.thisRequiredInJSE,
      )
    }

    __bindCustomMethods = (props: IBaseRendererProps) => {
      const { __schema } = props
      const customMethodsList = Object.keys(__schema.methods || {}) || []
      ;(this.__customMethodsList || []).forEach((item: any) => {
        if (!customMethodsList.includes(item)) {
          delete this[item]
        }
      })
      this.__customMethodsList = customMethodsList
      forEach(__schema.methods, (val: any, key: string) => {
        let value = val
        if (isJSExpression(value) || isJSFunction(value)) {
          value = this.__parseExpression(value, this)
        }
        if (typeof value !== 'function') {
          logger.error(
            `custom method ${key} can not be parsed to a valid function`,
            value,
          )
          return
        }
        this[key] = value.bind(this)
      })
    }

    __generateCtx = (ctx: Record<string, any>) => {
      const { pageContext, compContext } = this.context
      const obj = {
        page: pageContext,
        component: compContext,
        ...ctx,
      }
      forEach(obj, (val: any, key: string) => {
        this[key] = val
      })
    }

    __parseData = (data: any, ctx?: Record<string, any>) => {
      const { __ctx, thisRequiredInJSE, componentName } = this.props
      return parseData(data, ctx || __ctx || this, {
        thisRequiredInJSE,
        logScope: componentName,
      })
    }

    /**
     * Evaluates a data source value of the schema: JSFunction to a function
     * bound to this renderer, anything else through `__parseData`.
     */
    __parseDataSourceValue = (value: unknown): any => {
      if (isJSFunction(value)) {
        const fn = this.__parseExpression(value, this)
        return typeof fn === 'function' ? fn.bind(this) : fn
      }
      return this.__parseData(value)
    }

    /**
     * Creates the data source manager of the schema's `dataSource`, once per
     * renderer instance: it is replaced only when the config changes by value,
     * so re-renders keep the items' status, data and error.
     */
    __initDataSource = (props: IBaseRendererProps) => {
      if (!props) {
        return
      }
      const dataSource = props.__schema?.dataSource
      const key = dataSourceKeyOf(dataSource)
      if (this.__dataSource && this.__dataSource.key === key) {
        return
      }
      this.__deactivateDataSource()
      // Results of a replaced or unmounted manager are ignored
      const owner = { key, active: true }
      this.__dataSource = owner
      const { dataSourceMap, reloadDataSource } = createDataSourceManager(
        dataSource ?? { list: [] },
        {
          parse: this.__parseDataSourceValue,
          setState: (state) => {
            if (owner.active) this.setState(state)
          },
          requestHandlersMap: props.__appHelper?.requestHandlersMap,
          scope: this,
        },
      )
      this.reloadDataSource = () => {
        this.__debug('reload data source')
        return reloadDataSource().then(
          () => ({}),
          (error: unknown) => {
            if (owner.active) logger.error('data source load failed', error)
            return {}
          },
        )
      }
      this.dataSourceMap = dataSourceMap
    }

    __deactivateDataSource = () => {
      if (this.__dataSource) this.__dataSource.active = false
    }

    /**
     * init i18n apis
     * @PRIVATE
     */
    __initI18nAPIs = () => {
      this.i18n = (key: string, values = {}) => {
        const { locale, messages } = this.props
        return getI18n(key, values, locale, messages)
      }
      this.getLocale = () => this.props.locale
      this.setLocale = (loc: string) => {
        const setLocaleFn = this.appHelper?.utils?.i18n?.setLocale
        if (!setLocaleFn || typeof setLocaleFn !== 'function') {
          logger.warn(
            'initI18nAPIs Failed, i18n only works when appHelper.utils.i18n.setLocale() exists',
          )
          return undefined
        }
        return setLocaleFn(loc)
      }
    }

    /**
     * write props.__schema.css to document as a style element,
     * which will be added once and only once.
     * @PRIVATE
     */
    __writeCss = (props: IBaseRendererProps) => {
      const css = getValue(props.__schema, 'css', '')
      this.__debug('create this.styleElement with css', css)
      let style = this.__styleElement
      if (!this.__styleElement) {
        style = document.createElement('style')
        style.type = 'text/css'
        style.setAttribute('from', 'style-sheet')

        const head = document.head || document.getElementsByTagName('head')[0]
        head.appendChild(style)
        this.__styleElement = style
        this.__debug('this.styleElement is created', this.__styleElement)
      }

      if (style.innerHTML === css) {
        return
      }

      style.innerHTML = css
    }

    __render = () => {
      const schema = this.props.__schema
      this.__executeLifeCycleMethod('render')
      this.__writeCss(this.props)

      const { engine } = this.context
      if (engine) {
        engine.props.onCompGetCtx(schema, this)
        // Only the canvas needs custom methods re-bound on every render
        if (this.__designModeIsDesign) {
          this.__bindCustomMethods(this.props)
          this.__initDataSource(this.props)
        }
      }
    }

    __getRef = (ref: any) => {
      const { engine } = this.context
      const { __schema } = this.props
      ref && engine?.props?.onCompGetRef(__schema, ref)
      this.__ref = ref
    }

    __createDom = () => {
      const { __schema, __ctx, __components = {} } = this.props
      // merge defaultProps
      const scopeProps = {
        ...__schema.defaultProps,
        ...this.props,
      }
      const scope: any = {
        props: scopeProps,
      }
      scope.__proto__ = __ctx || this

      const _children = getSchemaChildren(__schema)
      let Comp = __components[__schema.componentName]

      if (!Comp) {
        this.__debug(`${__schema.componentName} is invalid!`)
      }
      const parentNodeInfo = {
        schema: __schema,
        Comp: this.__getHOCWrappedComponent(Comp, __schema, scope),
      } as INodeInfo
      return this.__createVirtualDom(_children, scope, parentNodeInfo)
    }

    /**
     * Convert the schema structure into a React element
     * @param originalSchema schema
     * @param originalScope scope
     * @param parentInfo Parent component info, including schema and Comp
     * @param idx Loop index when rendering in a loop
     */
    __createVirtualDom = (
      originalSchema: IPublicTypeNodeData | IPublicTypeNodeData[] | undefined,
      originalScope: any,
      parentInfo: INodeInfo,
      idx: string | number = '',
    ): any => {
      if (originalSchema === null || originalSchema === undefined) {
        return null
      }
      let scope = originalScope
      let schema = originalSchema
      const { engine } = this.context || {}
      if (!engine) {
        this.__debug('this.context.engine is invalid!')
        return null
      }
      try {
        const { __appHelper: appHelper, __components: components = {} } =
          this.props || {}

        if (isJSExpression(schema)) {
          return this.__parseExpression(schema, scope)
        }
        if (isI18nData(schema)) {
          return parseI18n(schema, scope)
        }
        if (isJSSlot(schema)) {
          return this.__createVirtualDom(
            schema.value as IPublicTypeNodeData,
            scope,
            parentInfo,
          )
        }

        if (typeof schema === 'string') {
          return schema
        }

        if (typeof schema === 'number' || typeof schema === 'boolean') {
          return String(schema)
        }

        if (Array.isArray(schema)) {
          if (schema.length === 1) {
            return this.__createVirtualDom(schema[0], scope, parentInfo)
          }
          return schema.map((item, idy) =>
            this.__createVirtualDom(
              item,
              scope,
              parentInfo,
              (item as IPublicTypeNodeSchema)?.__ctx?.lceKey ? '' : String(idy),
            ),
          )
        }

        // @ts-expect-error Return it directly if already converted
        if (schema.$$typeof) {
          return schema
        }

        const _children = getSchemaChildren(schema)
        if (!schema.componentName) {
          logger.error(
            'The componentName in the schema is invalid, please check the schema: ',
            schema,
          )
          return
        }
        // A Fragment with children renders them inline; like other nodes, a
        // loop repeats them with the loop arguments in scope and the
        // condition is evaluated for each item
        if (schema.componentName === 'Fragment' && _children) {
          const fragment = schema
          const renderChildren = (childScope: any) => {
            if (
              fragment.condition != null &&
              !this.__parseData(fragment.condition, childScope)
            ) {
              return null
            }
            const tarChildren = isJSExpression(_children)
              ? this.__parseExpression(_children, childScope)
              : _children
            return this.__createVirtualDom(tarChildren, childScope, parentInfo)
          }
          // A falsy literal loop is no loop: the children render once
          if (fragment.loop) {
            const loop = this.__parseData(fragment.loop, scope)
            if (Array.isArray(loop) && loop.length === 0) return null
            if (isUseLoop(loop, this.__designModeIsDesign)) {
              if (!Array.isArray(loop)) return null
              const [itemArg, indexArg] = loopArgsOf(fragment)
              return loop.map((item: any, i: number) => {
                const loopSelf: any = { [itemArg]: item, [indexArg]: i }
                loopSelf.__proto__ = scope
                const vdom = renderChildren(loopSelf)
                // Each item in its own array: its keys stay apart
                return Array.isArray(vdom) ? vdom : [vdom]
              })
            }
          }
          return renderChildren(scope)
        }

        if (
          schema.componentName === 'Text' &&
          typeof schema.props?.text === 'string'
        ) {
          const text: string = schema.props?.text
          schema = { ...schema }
          schema.children = [text]
        }

        if (!isNodeSchemaLike(schema)) {
          return null
        }
        let Comp = resolveComponent(
          schema.componentName,
          components[schema.componentName] ||
            this.props.__container?.components?.[schema.componentName],
        )

        // Container component context is passed via props to avoid nesting issues with React context
        const otherProps: any = isFileSchema(schema)
          ? {
              __schema: schema,
              __appHelper: appHelper,
              __components: components,
            }
          : {}

        if (!Comp) {
          logger.error(
            `${schema.componentName} component is not found in components list! component list is:`,
            components || this.props.__container?.components,
          )
          return engine.createElement(
            engine.getNotFoundComponent(),
            {
              componentName: schema.componentName,
              componentId: schema.id,
              enableStrictNotFoundMode: engine.props.enableStrictNotFoundMode,
              ref: (ref: any) => {
                ref && engine.props?.onCompGetRef(schema, ref)
              },
            },
            this.__getSchemaChildrenVirtualDom(schema, scope, Comp),
          )
        }

        // A falsy literal loop is no loop: the node renders once
        if (schema.loop) {
          const loop = this.__parseData(schema.loop, scope)
          if (Array.isArray(loop) && loop.length === 0) return null
          const useLoop = isUseLoop(loop, this.__designModeIsDesign)
          if (useLoop) {
            return this.__createLoopVirtualDom(
              {
                ...schema,
                loop,
              },
              scope,
              parentInfo,
              idx,
            )
          }
        }
        const condition =
          schema.condition == null
            ? true
            : this.__parseData(schema.condition, scope)

        // In design mode, go through the Leaf HOC to register the related events
        const displayInHook = this.__designModeIsDesign
        if (!condition && !displayInHook) {
          return null
        }

        let scopeKey = ''
        // Check whether the component needs a scope; generate it only once and store it on this.__compScopes
        if (Comp.generateScope) {
          const key = this.__parseExpression(schema.props?.key, scope)
          if (key) {
            // Use the component's own key if it sets one
            scopeKey = key
          } else if (!schema.__ctx) {
            // In production the schema has no __ctx, so generate an lceKey manually
            schema.__ctx = {
              lceKey: `lce${++scopeIdx}`,
            }
            scopeKey = schema.__ctx.lceKey
          } else {
            // Account for loops
            scopeKey =
              schema.__ctx.lceKey + (idx !== undefined ? `_${idx}` : '')
          }
          if (!this.__compScopes[scopeKey]) {
            this.__compScopes[scopeKey] = Comp.generateScope(this, schema)
          }
        }
        // If the component sets a scope, create a new scope context for it
        if (scopeKey && this.__compScopes[scopeKey]) {
          const compSelf = { ...this.__compScopes[scopeKey] }
          compSelf.__proto__ = scope
          scope = compSelf
        }

        if (engine.props?.designMode) {
          otherProps.__designMode = engine.props.designMode
        }
        if (this.__designModeIsDesign) {
          otherProps.__tag = Math.random()
        }
        const componentInfo: any = {}
        const props: any =
          this.__getComponentProps(schema, scope, Comp, {
            ...componentInfo,
            props: transformArrayToMap(componentInfo.props, 'name'),
          }) || {}

        this.__componentHOCs.forEach(
          (ComponentConstruct: IComponentConstruct) => {
            Comp = ComponentConstruct(Comp, {
              schema,
              componentInfo,
              baseRenderer: this,
              scope,
            })
          },
        )

        otherProps.ref = (ref: any) => {
          this.$(props.fieldId || props.ref, ref) // Collect the ref
          const refProps = props.ref
          if (refProps && typeof refProps === 'string') {
            this[refProps] = ref
          }
          ref && engine.props?.onCompGetRef(schema, ref)
        }

        // Pass the scope to the component
        if (scopeKey && this.__compScopes[scopeKey]) {
          props.__scope = this.__compScopes[scopeKey]
        }
        if (schema?.__ctx?.lceKey) {
          if (!isFileSchema(schema)) {
            engine.props?.onCompGetCtx(schema, scope)
          }
          props.key =
            props.key ||
            `${schema.__ctx.lceKey}_${schema.__ctx.idx || 0}_${idx !== undefined ? idx : ''}`
        } else if (
          (typeof idx === 'number' || typeof idx === 'string') &&
          !props.key
        ) {
          // Only reached in the loop case
          props.key = idx
        }

        props.__id = schema.id
        if (!props.key) {
          props.key = props.__id
        }

        let child = this.__getSchemaChildrenVirtualDom(
          schema,
          scope,
          Comp,
          condition,
        )
        const renderComp = (innerProps: any) =>
          engine.createElement(Comp, innerProps, child)
        // Special handling in design mode
        if (
          engine &&
          [DESIGN_MODE.EXTEND, DESIGN_MODE.BORDER].includes(
            engine.props.designMode,
          )
        ) {
          // Components such as overlay and dialog need an outer div to be visible in design mode
          if (OVERLAY_LIST.includes(schema.componentName)) {
            const { ref, ...overlayProps } = otherProps
            return createElement(
              Div,
              {
                ref,
                __designMode: engine.props.designMode,
              },
              renderComp({ ...props, ...overlayProps }),
            )
          }
          // Virtual DOM display
          if (componentInfo?.parentRule) {
            const parentList = componentInfo.parentRule.split(',')
            const {
              schema: parentSchema = { componentName: '' },
              Comp: parentComp,
            } = parentInfo
            if (
              !parentList.includes(parentSchema.componentName) ||
              parentComp !== components[parentSchema.componentName]
            ) {
              props.__componentName = schema.componentName
              Comp = VisualDom
            } else {
              // If the virtual DOM is in a normal render context, skip the design-mode display
              props.__disableDesignMode = true
            }
          }
        }
        return renderComp({
          ...props,
          ...otherProps,
          __inner__: {
            hidden: schema.hidden,
            condition,
          },
        })
      } catch (e) {
        return engine.createElement(engine.getFaultComponent(), {
          error: e,
          schema,
          self: scope,
          parentInfo,
          idx,
        })
      }
    }

    /**
     * get Component HOCs
     *
     * @readonly
     * @type {IComponentConstruct[]}
     */
    get __componentHOCs(): IComponentConstruct[] {
      if (this.__designModeIsDesign) {
        return [leafWrapper, compWrapper]
      }
      return [compWrapper]
    }

    __getSchemaChildrenVirtualDom = (
      schema: IPublicTypeNodeSchema | undefined,
      scope: any,
      Comp: any,
      condition = true,
    ) => {
      // A `children` slot with params is a render function, like other slots
      const slot = schema?.props?.children
      if (condition && isJSSlot(slot) && slot.params?.length) {
        return this.__parseProps(slot, scope, 'children', { schema, Comp })
      }
      let children = condition ? getSchemaChildren(schema) : null

      // @todo Complete the Element definition here
      let result: any = []
      if (children) {
        if (!Array.isArray(children)) {
          children = [children]
        }

        children.forEach((child: any) => {
          const childVirtualDom = this.__createVirtualDom(
            isJSExpression(child)
              ? this.__parseExpression(child, scope)
              : child,
            scope,
            {
              schema,
              Comp,
            },
          )

          result.push(childVirtualDom)
        })
      }

      if (result && result.length > 0) {
        return result
      }
      return null
    }

    __getComponentProps = (
      schema: IPublicTypeNodeSchema | undefined,
      scope: any,
      Comp: any,
      componentInfo?: any,
    ) => {
      if (!schema) {
        return {}
      }
      return (
        this.__parseProps(schema?.props, scope, '', {
          schema,
          Comp,
          componentInfo: {
            ...(componentInfo || {}),
            props: transformArrayToMap((componentInfo || {}).props, 'name'),
          },
        }) || {}
      )
    }

    __createLoopVirtualDom = (
      schema: IPublicTypeNodeSchema,
      scope: any,
      parentInfo: INodeInfo,
      idx: number | string,
    ) => {
      if (isFileSchema(schema)) {
        logger.warn('file type not support Loop')
        return null
      }
      if (!Array.isArray(schema.loop)) {
        return null
      }
      const [itemArg, indexArg] = loopArgsOf(schema)
      const { loop } = schema
      return loop.map(
        (item: IPublicTypeJSONValue | IPublicTypeCompositeValue, i: number) => {
          const loopSelf: any = {
            [itemArg]: item,
            [indexArg]: i,
          }
          loopSelf.__proto__ = scope
          return this.__createVirtualDom(
            {
              ...schema,
              loop: undefined,
              props: {
                ...schema.props,
                // In a loop the key must not be a constant, or duplicate keys break rendering
                key: isJSExpression(schema.props?.key)
                  ? schema.props?.key
                  : null,
              },
            },
            loopSelf,
            parentInfo,
            idx ? `${idx}_${i}` : i,
          )
        },
      )
    }

    get __designModeIsDesign() {
      const { engine } = this.context || {}
      return engine?.props?.designMode === 'design'
    }

    __parseProps = (
      originalProps: any,
      scope: any,
      path: string,
      info: INodeInfo,
    ): any => {
      let props = originalProps
      const { schema, Comp, componentInfo = {} } = info
      const propInfo = getValue(componentInfo.props, path)
      const parseReactNode = (data: any, params: any) => {
        if (isEmpty(params)) {
          const virtualDom = this.__createVirtualDom(data, scope, {
            schema,
            Comp,
          } as INodeInfo)
          return virtualDom
        }
        return (...argValues: any[]) => {
          const args: any = {}
          if (Array.isArray(params) && params.length) {
            params.forEach((item, idx) => {
              if (typeof item === 'string') {
                args[item] = argValues[idx]
              } else if (item && typeof item === 'object') {
                args[item.name] = argValues[idx]
              }
            })
          }
          args.__proto__ = scope
          return scope.__createVirtualDom(data, args, {
            schema,
            Comp,
          } as INodeInfo)
        }
      }

      if (isJSExpression(props)) {
        props = this.__parseExpression(props, scope)
        // Only keep parsing when the variable resolves to a schema structure
        if (!isNodeSchemaLike(props) && !isJSSlot(props)) {
          return props
        }
      }

      if (isI18nData(props)) {
        return parseI18n(props, scope)
      }

      if (isJSFunction(props)) {
        props = transformStringToFunction(props.value)
      }
      if (isJSSlot(props)) {
        const { params, value } = props
        if (isEmpty(value) || !isNodeData(value)) {
          return undefined
        }
        return parseReactNode(value, params)
      }

      // Also support detection via componentInfo
      if (isNodeSchemaLike(props)) {
        const isReactNodeFunction = !!(
          propInfo?.type === 'ReactNode' && propInfo?.props?.type === 'function'
        )

        const isMixinReactNodeFunction = !!(
          propInfo?.type === 'Mixin' &&
          propInfo?.props?.types?.indexOf('ReactNode') > -1 &&
          propInfo?.props?.reactNodeProps?.type === 'function'
        )

        let params = null
        if (isReactNodeFunction) {
          params = propInfo?.props?.params
        } else if (isMixinReactNodeFunction) {
          params = propInfo?.props?.reactNodeProps?.params
        }
        return parseReactNode(props, params)
      }
      if (Array.isArray(props)) {
        return props.map((item, idx) =>
          this.__parseProps(
            item,
            scope,
            path ? `${path}.${idx}` : `${idx}`,
            info,
          ),
        )
      }
      if (typeof props === 'function') {
        return props.bind(scope)
      }
      if (props && typeof props === 'object') {
        if (props.$$typeof) {
          return props
        }
        const res: any = {}
        forEach(props, (val: any, key: string) => {
          if (key.startsWith('__')) {
            res[key] = val
            return
          }
          res[key] = this.__parseProps(
            val,
            scope,
            path ? `${path}.${key}` : key,
            info,
          )
        })
        return res
      }
      return props
    }

    $(filedId: string, instance?: any) {
      this.__instanceMap = this.__instanceMap || {}
      if (!filedId || typeof filedId !== 'string') {
        return this.__instanceMap
      }
      if (instance) {
        this.__instanceMap[filedId] = instance
      }
      return this.__instanceMap[filedId]
    }

    __debug = (...args: any[]) => {
      logger.debug(...args)
    }

    __renderContextProvider = (customProps?: object, children?: any) => {
      return createElement(AppContext.Provider, {
        value: {
          ...this.context,
          blockContext: this,
          ...(customProps || {}),
        },
        children: children || this.__createDom(),
      })
    }

    __renderContextConsumer = (children: any) => {
      return createElement(AppContext.Consumer, {}, children)
    }

    __getHOCWrappedComponent(OriginalComp: any, schema: any, scope: any) {
      let Comp = OriginalComp
      this.__componentHOCs.forEach(
        (ComponentConstruct: IComponentConstruct) => {
          Comp = ComponentConstruct(Comp || Div, {
            schema,
            componentInfo: {},
            baseRenderer: this,
            scope,
          })
        },
      )

      return Comp
    }

    __renderComp(OriginalComp: any, ctxProps: object) {
      let Comp = OriginalComp
      const { __schema, __ctx } = this.props
      const scope: any = {}
      scope.__proto__ = __ctx || this
      Comp = this.__getHOCWrappedComponent(Comp, __schema, scope)
      const data = this.__parseProps(__schema?.props, scope, '', {
        schema: __schema,
        Comp,
        componentInfo: {},
      })
      const { className } = data
      const otherProps: any = {}
      const { engine } = this.context || {}
      if (!engine) {
        return null
      }

      if (this.__designModeIsDesign) {
        otherProps.__tag = Math.random()
      }

      const child = engine.createElement(
        Comp,
        {
          ...data,
          ...this.props,
          ref: this.__getRef,
          className: classnames(
            fileClassNameOf(__schema?.fileName),
            className,
            this.props.className,
          ),
          __id: __schema?.id,
          ...otherProps,
        },
        this.__createDom(),
      )
      return this.__renderContextProvider(ctxProps, child)
    }

    __renderContent(children: any) {
      const { __schema } = this.props
      const parsedProps = this.__parseData(__schema.props)
      const className = classnames(
        `lce-${this.__namespace}`,
        fileClassNameOf(__schema.fileName),
        parsedProps.className,
        this.props.className,
      )
      const style = {
        ...(parsedProps.style || {}),
        ...(typeof this.props.style === 'object' ? this.props.style : {}),
      }
      const id = this.props.id || parsedProps.id
      return createElement(
        'div',
        {
          ref: this.__getRef,
          className,
          id,
          style,
        },
        children,
      )
    }

    __checkSchema = (
      schema: IPublicTypeNodeSchema | undefined,
      originalExtraComponents: string | string[] = [],
    ) => {
      let extraComponents = originalExtraComponents
      if (typeof extraComponents === 'string') {
        extraComponents = [extraComponents]
      }

      const builtin = capitalizeFirstLetter(this.__namespace)
      const componentNames = [builtin, ...extraComponents]
      return (
        !isNodeSchemaLike(schema) ||
        !componentNames.includes(schema?.componentName ?? '')
      )
    }

    get appHelper(): IRendererAppHelper {
      return this.props.__appHelper
    }

    get requestHandlersMap() {
      return this.appHelper?.requestHandlersMap
    }

    get utils() {
      return this.appHelper?.utils
    }

    get constants() {
      return this.appHelper?.constants
    }

    get history() {
      return this.appHelper?.history
    }

    get location() {
      return this.appHelper?.location
    }

    render() {
      return null
    }
  }
}
