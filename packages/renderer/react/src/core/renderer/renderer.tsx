import type {
  IPublicTypeNodeSchema,
  IPublicTypeRootSchema,
} from '@cdlab996/lowcode-types'
import adapter from '../adapter'
import divFactory from '../components/Div'
import contextFactory from '../context'
import type { IRenderComponent, IRendererProps, IRendererState } from '../types'
import { isEmpty, isFileSchema } from '../utils'
import logger from '../utils/logger'
import baseRendererFactory from './base'

export default function rendererFactory(): IRenderComponent {
  const { PureComponent, Component, createElement, findDOMNode } =
    adapter.getRuntime()
  const RENDERER_COMPS: any = adapter.getRenderers()
  const BaseRenderer = baseRendererFactory()
  const AppContext = contextFactory()
  const Div = divFactory()

  class FaultComponent extends PureComponent<IPublicTypeNodeSchema | any> {
    render() {
      logger.error(
        `%c${this.props.componentName || ''} failed to render, reason: ${this.props.error?.message || this.props.error || 'unknown'}`,
        'color: #ff0000;',
      )
      return createElement(
        Div,
        {
          style: {
            width: '100%',
            height: '50px',
            lineHeight: '50px',
            textAlign: 'center',
            fontSize: '15px',
            color: '#ff0000',
            border: '2px solid #ff0000',
          },
        },
        `${this.props.componentName || ''} failed to render, see the console log`,
      )
    }
  }

  class NotFoundComponent extends PureComponent<
    {
      componentName: string
    } & IRendererProps
  > {
    render() {
      if (this.props.enableStrictNotFoundMode) {
        return `${this.props.componentName || ''} Component Not Found`
      }
      return createElement(
        Div,
        this.props,
        this.props.children ||
          `${this.props.componentName || ''} Component Not Found`,
      )
    }
  }

  return class Renderer extends Component<IRendererProps> {
    static displayName = 'Renderer'

    state: Partial<IRendererState> = {}

    __ref: any

    static defaultProps: IRendererProps = {
      appHelper: undefined,
      components: {},
      designMode: '',
      suspended: false,
      schema: {} as IPublicTypeRootSchema,
      onCompGetRef: () => {},
      onCompGetCtx: () => {},
      thisRequiredInJSE: true,
    }

    static findDOMNode = findDOMNode

    constructor(props: IRendererProps, context: any) {
      super(props, context)
      this.state = {}
      logger.debug(`entry.constructor - ${props?.schema?.componentName}`)
    }

    async componentDidMount() {
      logger.debug(
        `entry.componentDidMount - ${this.props.schema && this.props.schema.componentName}`,
      )
    }

    async componentDidUpdate() {
      logger.debug(
        `entry.componentDidUpdate - ${this.props?.schema?.componentName}`,
      )
    }

    async componentWillUnmount() {
      logger.debug(
        `entry.componentWillUnmount - ${this.props?.schema?.componentName}`,
      )
    }

    componentDidCatch(error: Error) {
      this.state.engineRenderError = true
      this.state.error = error
    }

    shouldComponentUpdate(nextProps: IRendererProps) {
      return !nextProps.suspended
    }

    __getRef = (ref: any) => {
      this.__ref = ref
      if (ref) {
        this.props.onCompGetRef?.(this.props.schema, ref)
      }
    }

    isValidComponent(SetComponent: any) {
      return SetComponent
    }

    createElement(SetComponent: any, props: any, children?: any) {
      return (this.props.customCreateElement || createElement)(
        SetComponent,
        props,
        children,
      )
    }

    getNotFoundComponent() {
      return this.props.notFoundComponent || NotFoundComponent
    }

    getFaultComponent() {
      const { faultComponent, faultComponentMap, schema } = this.props
      if (faultComponentMap) {
        const { componentName } = schema
        return (
          faultComponentMap[componentName] || faultComponent || FaultComponent
        )
      }
      return faultComponent || FaultComponent
    }

    getComp() {
      const { schema, components } = this.props
      const { componentName } = schema
      const allComponents = { ...RENDERER_COMPS, ...components }
      let Comp =
        allComponents[componentName] ||
        RENDERER_COMPS[`${componentName}Renderer`]
      if (Comp && Comp.prototype) {
        if (!(Comp.prototype instanceof BaseRenderer)) {
          Comp = RENDERER_COMPS[`${componentName}Renderer`]
        }
      }
      return Comp
    }

    render() {
      const { schema, designMode, appHelper, components } = this.props
      if (isEmpty(schema)) {
        return null
      }
      // Compatibility with Lego block templates
      if (schema.componentName !== 'Div' && !isFileSchema(schema)) {
        logger.error(
          'The root component name needs to be one of Page、Block、Component, please check the schema: ',
          schema,
        )
        return 'Invalid schema structure'
      }
      logger.debug('entry.render')
      const allComponents = { ...RENDERER_COMPS, ...components }
      let Comp = this.getComp()

      if (this.state && this.state.engineRenderError) {
        return createElement(this.getFaultComponent(), {
          ...this.props,
          error: this.state.error,
        })
      }

      if (Comp) {
        return createElement(
          AppContext.Provider,
          {
            value: {
              appHelper,
              components: allComponents,
              engine: this,
            },
          },
          createElement(Comp, {
            key:
              schema.__ctx &&
              `${schema.__ctx.lceKey}_${schema.__ctx.idx || '0'}`,
            ref: this.__getRef,
            __appHelper: appHelper,
            __components: allComponents,
            __schema: schema,
            __designMode: designMode,
            ...this.props,
          }),
        )
      }
      return null
    }
  }
}
