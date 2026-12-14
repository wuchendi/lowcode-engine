import type {
  AppContext,
  NodeSchema,
  RootSchema,
} from '@cdlab996/lowcode-renderer-core'
import { createRoot } from '@cdlab996/lowcode-renderer-core'
import type { PropType } from 'vue'
import {
  computed,
  defineComponent,
  onBeforeUnmount,
  onErrorCaptured,
  onMounted,
  onUpdated,
  shallowReactive,
  watch,
} from 'vue'
import type { VueComponent } from '../adapter'
import { getAdapter } from '../adapter'
import { rendererConfig } from './config'
import type { DesignOptions, NodeContext } from './node'
import { renderNode } from './node'
import { vueReactivity } from './reactivity'

export interface RendererProps {
  /** A page, block or component schema. */
  schema: RootSchema & { children?: unknown; props?: Record<string, unknown> }
  components: Record<string, VueComponent>
  /** The props of a block or component root. */
  props?: Record<string, unknown>
  app: AppContext
  design?: DesignOptions
}

/**
 * Renders a root schema as its root node, with its lifecycles called around
 * it. Its attributes go to the root's element.
 */
export const Renderer = defineComponent({
  name: 'LowCodeRenderer',
  props: {
    schema: {
      type: Object as PropType<RendererProps['schema']>,
      required: true,
    },
    components: {
      type: Object as PropType<Record<string, VueComponent>>,
      required: true,
    },
    props: { type: Object as PropType<Record<string, unknown>> },
    app: { type: Object as PropType<AppContext>, required: true },
    design: { type: Object as PropType<DesignOptions> },
  },
  setup(rawProps) {
    const props = rawProps as unknown as RendererProps
    const adapter = getAdapter()
    const rootProps = shallowReactive({ ...props.props })
    const root = createRoot(props.schema, {
      app: props.app,
      reactivity: vueReactivity(),
      props: rootProps,
    })
    // Before the render: Vue 2 renders a component again only for the
    // props its render reads
    watch(
      () => props.props,
      (next = {}) => {
        for (const key of Object.keys(rootProps)) {
          if (!(key in next)) adapter.del(rootProps, key)
        }
        for (const [key, value] of Object.entries(next)) {
          if (rootProps[key] !== value) adapter.set(rootProps, key, value)
        }
      },
    )
    onMounted(() => root.run('componentDidMount'))
    onUpdated(() => root.run('componentDidUpdate'))
    onBeforeUnmount(() => {
      root.run('componentWillUnmount')
      root.dispose()
    })
    onErrorCaptured((error, _instance, info) => {
      root.run('componentDidCatch', error, info)
    })

    const components = computed(() => {
      const result: Record<string, VueComponent> = {}
      for (const [name, component] of Object.entries(props.components)) {
        result[name] = adapter.normalizeComponent(component)
      }
      return Object.assign(result, rendererConfig.getBuiltins())
    })
    const instanceProps = new Map<string, Record<string, unknown>>()

    const renderRoot = () => {
      const ctx: NodeContext = {
        root,
        components: components.value,
        design: props.design,
        instanceProps,
      }
      const schema = props.schema as NodeSchema
      const node = schema.id ? props.design?.nodeOf(schema.id) : null
      const live = node ? props.design!.store.schemaOf(node) : schema
      return renderNode(live, root.scope, 'root', ctx, true)
    }

    return () => {
      const configProvider = rendererConfig.getConfigProvider()
      return configProvider
        ? adapter.h(
            configProvider,
            { locale: props.app.locale() },
            { default: renderRoot },
          )
        : renderRoot()[0]
    }
  },
}) as unknown as VueComponent
