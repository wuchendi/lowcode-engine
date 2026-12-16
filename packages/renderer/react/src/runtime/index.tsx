/**
 * The React adapter of `@cdlab996/lowcode-renderer-core`.
 *
 * A node's element carries its evaluated props, as a component would get
 * them, so that a parent component may read or clone its children (antd's
 * Tooltip, Splitter, Select). Each element is a computed: a state change
 * evaluates again the nodes that read it, and re-renders them and the
 * nodes above them; their siblings keep their elements and are skipped.
 */
import type {
  AppContext,
  DesignStore,
  NodeData,
  NodeSchema,
  Root,
  RootSchema,
  Scope,
  Slot,
} from '@cdlab996/lowcode-renderer-core'
import {
  createRoot,
  evaluateNode,
  instancesOf,
  isNodeChild,
  loopPathOf,
  rootClassOf,
  slotScope,
  textOf,
  vueReactivity,
} from '@cdlab996/lowcode-renderer-core'
import { queueJob } from '@cdlab996/lowcode-shared'
import type { CanvasNode } from '@cdlab996/lowcode-shared/canvas'
import { observer } from '@cdlab996/lowcode-shared/react'
import type { ComputedRef } from '@vue/reactivity'
import { computed, shallowReactive } from '@vue/reactivity'
import type { ComponentType, ReactElement, ReactNode, Ref } from 'react'
import {
  Component,
  createContext,
  createElement,
  Fragment,
  isValidElement,
  memo,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { resolveComponent } from './elements'

/** What the canvas adds to a renderer: live node schemas and instances. */
export interface DesignOptions {
  store: DesignStore
  /** The designer node of a schema node. */
  nodeOf(id: string): CanvasNode | null
  /**
   * An instance of a node is mounted or unmounted: the view of the node, or
   * what its `ref` got when a parent rendered it out of its props.
   */
  onInstance(id: string, instance: unknown, mounted: boolean): void
  /** The content of a node rendered without children, if any. */
  placeholder?(id: string, props: Record<string, unknown>): ReactNode
  /** Components used instead of the given ones (the canvas frames). */
  overrides?: Record<string, unknown>
}

/** What every node of a root renders with. */
interface RootContext {
  root: Root
  components: Record<string, unknown>
  design?: DesignOptions
  /** Called after a part of the page rendered again. */
  updated(): void
}

const Context = createContext<RootContext | null>(null)

const VOID_TAG =
  /^(?:area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/

/** The prop of a node's element holding what the node view needs. */
const NODE = '__node'

interface NodeMeta {
  schema: NodeSchema
  scope: Scope
  /** The `ref` name of the schema. */
  ref?: string
  /** The ref of the element on the canvas, which reports its instance. */
  designRef?: (instance: unknown) => void
  isRoot?: boolean
}

const slotValues = new WeakMap<object, WeakMap<Scope, unknown>>()

/**
 * The React value of a slot: a render function when it takes arguments,
 * else an element. The same value for the same slot and scope.
 */
function slotValue(slot: Slot): unknown {
  let byScope = slotValues.get(slot.source)
  if (!byScope) slotValues.set(slot.source, (byScope = new WeakMap()))
  if (!byScope.has(slot.scope)) {
    byScope.set(
      slot.scope,
      slot.params.length ? (
        (...args: unknown[]) => <SlotView slot={slot} args={args} />
      ) : (
        <SlotView slot={slot} args={[]} />
      ),
    )
  }
  return byScope.get(slot.scope)
}

/** Calls `updated` of the root after each render but the first. */
function useUpdated({ updated }: RootContext) {
  const mounted = useRef(false)
  useEffect(() => {
    if (mounted.current) updated()
    mounted.current = true
  })
  useEffect(
    () => () => {
      mounted.current = false
    },
    [],
  )
}

/** Slot content, evaluated where the component puts it. */
const SlotView = observer(function SlotView({
  slot,
  args,
}: {
  slot: Slot
  args: unknown[]
}) {
  const context = useContext(Context)!
  useUpdated(context)
  return <>{nodeElements(slot.children, slotScope(slot, args), context)}</>
})

/** The elements of node children: texts, and an element per instance. */
function nodeElements(
  children: NodeData[],
  scope: Scope,
  context: RootContext,
): ReactNode[] {
  return children.flatMap((child, i): ReactNode[] => {
    const text = textOf(child, scope)
    if (text !== null) return [text]
    if (!isNodeChild(child)) return []
    const schema = liveSchema(child, context)
    if (!schema) return []
    return instancesOf(schema, scope, child.id ?? String(i)).map((instance) =>
      cachedElement(schema, instance.scope, instance.key, context),
    )
  })
}

/** The current schema of a node; null for a node hidden on the canvas. */
function liveSchema(schema: NodeSchema, { design }: RootContext) {
  const node = design && schema.id ? design.nodeOf(schema.id) : null
  if (!design || !node) return schema
  const live = design.store.schemaOf(node)
  return live.hidden ? null : live
}

const designRefs = new WeakMap<
  RootContext,
  WeakMap<Scope, Map<string, (instance: unknown) => void>>
>()

/** The canvas ref of a node instance, the same for the same instance. */
function designRefOf(id: string, scope: Scope, context: RootContext) {
  let byScope = designRefs.get(context)
  if (!byScope) designRefs.set(context, (byScope = new WeakMap()))
  let byId = byScope.get(scope)
  if (!byId) byScope.set(scope, (byId = new Map()))
  let ref = byId.get(id)
  if (!ref) {
    const design = context.design!
    let current: unknown = null
    ref = (instance: unknown) => {
      if (current) design.onInstance(id, current, false)
      current = instance
      if (instance) design.onInstance(id, instance, true)
    }
    byId.set(id, ref)
  }
  return ref
}

type ElementCache = WeakMap<
  NodeSchema,
  WeakMap<Scope, Map<string, ComputedRef<ReactElement>>>
>
const elementCaches = new WeakMap<RootContext, ElementCache>()

/**
 * The element of a node instance, computed: it is evaluated again only when
 * what it read changes, and else stays the same object.
 */
function cachedElement(
  schema: NodeSchema,
  scope: Scope,
  key: string,
  context: RootContext,
  isRoot = false,
): ReactElement {
  let bySchema = elementCaches.get(context)
  if (!bySchema) elementCaches.set(context, (bySchema = new WeakMap()))
  let byScope = bySchema.get(schema)
  if (!byScope) bySchema.set(schema, (byScope = new WeakMap()))
  let byKey = byScope.get(scope)
  if (!byKey) byScope.set(scope, (byKey = new Map()))
  let element = byKey.get(key)
  if (!element) {
    element = computed(() => nodeElement(schema, scope, key, context, isRoot))
    byKey.set(key, element)
  }
  return element.value
}

/**
 * The element of a node instance, with its evaluated props and its
 * content, so that its component may read them.
 */
function nodeElement(
  schema: NodeSchema,
  scope: Scope,
  key: string,
  context: RootContext,
  isRoot: boolean,
): ReactElement {
  const node = evaluateNode(schema, scope, slotValue)
  const props: Record<string, unknown> = { ...node.props }
  for (const [name, slot] of Object.entries(node.slots)) {
    if (name !== 'default') props[name] = slotValue(slot)
  }
  let children: ReactNode | undefined
  if (node.slots.default) {
    children = slotValue(node.slots.default) as ReactNode
  } else {
    const elements = nodeElements(node.children, scope, context)
    children = elements.length > 1 ? elements : elements[0]
  }
  if (children == null && context.design?.placeholder && schema.id) {
    children = context.design.placeholder(schema.id, props)
  }
  if (children != null) props.children = children
  if (schema.componentName === 'Fragment') {
    return <Fragment key={key}>{children}</Fragment>
  }
  const meta: NodeMeta = { schema, scope, ref: node.ref, isRoot }
  if (context.design && schema.id) {
    meta.designRef = designRefOf(schema.id, scope, context)
    props.ref = meta.designRef
  }
  return createElement(NodeView, { key, ...props, [NODE]: meta })
}

/** Equal props: the same values, plain objects, arrays and elements alike. */
function same(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false
  if (isValidElement(a) || isValidElement(b)) {
    return (
      isValidElement(a) &&
      isValidElement(b) &&
      a.type === b.type &&
      a.key === b.key &&
      same(a.props, b.props)
    )
  }
  if (Array.isArray(a)) {
    return (
      Array.isArray(b) &&
      a.length === b.length &&
      a.every((item, i) => same(item, b[i]))
    )
  }
  const protoA = Object.getPrototypeOf(a)
  if (protoA !== Object.prototype && protoA !== null) return false
  if (Object.getPrototypeOf(b) !== protoA) return false
  const keys = Object.keys(a)
  if (keys.length !== Object.keys(b).length) return false
  return keys.every(
    (key) =>
      Object.prototype.hasOwnProperty.call(b, key) &&
      same(
        (a as Record<string, unknown>)[key],
        (b as Record<string, unknown>)[key],
      ),
  )
}

/** Its view, so that the canvas has an instance per shown node. */
class NodeMark extends Component<{
  id: string
  design: DesignOptions
  children: ReactNode
}> {
  componentDidMount() {
    this.props.design.onInstance(this.props.id, this, true)
  }

  componentWillUnmount() {
    this.props.design.onInstance(this.props.id, this, false)
  }

  render() {
    return this.props.children
  }
}

interface BoundaryProps {
  root: Root
  fallback?: ReactNode
  children: ReactNode
}

/**
 * Keeps an error to the node it is in: shows `fallback` until the node
 * renders again, and calls `componentDidCatch` of the root.
 */
class Boundary extends Component<
  BoundaryProps,
  { failed: boolean; children?: ReactNode }
> {
  state = { failed: false, children: this.props.children }

  static getDerivedStateFromProps(
    { children }: BoundaryProps,
    state: { children?: ReactNode },
  ) {
    return children === state.children ? null : { failed: false, children }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: unknown, info: unknown) {
    this.props.root.run('componentDidCatch', error, info)
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

/** Calls each ref. */
function composeRefs(refs: Array<Ref<unknown> | undefined>) {
  const set = refs.filter(Boolean) as Ref<unknown>[]
  if (set.length < 2) return set[0]
  return (instance: unknown) => {
    for (const ref of set) {
      if (typeof ref === 'function') ref(instance)
      else (ref as { current: unknown }).current = instance
    }
  }
}

/**
 * The component of a node with its props. It renders again only when its
 * props change.
 */
const NodeView = memo(function NodeView({
  [NODE]: meta,
  ref,
  ...props
}: Record<string, unknown> & { [NODE]: NodeMeta; ref?: Ref<unknown> }) {
  const { root, components, design } = useContext(Context)!
  const { schema, scope, ref: name, isRoot, designRef } = meta
  // A parent which takes the ref of its child passes it on to the child's
  // element, which then is the node's instance on the canvas
  const marked = !!designRef && (ref == null || ref === designRef)
  const passed = marked ? undefined : ref
  const ownRef = useMemo(
    () =>
      name
        ? (instance: unknown) => root.setRef(name, instance, loopPathOf(scope))
        : undefined,
    [root, name, scope],
  )
  const fullRef = useMemo(() => composeRefs([passed, ownRef]), [passed, ownRef])
  const withRef = fullRef ? { ...props, ref: fullRef } : props

  let element: ReactNode
  const component = resolveComponent(
    schema.componentName,
    components,
    design?.overrides,
  )
  if (typeof component === 'string') {
    element = VOID_TAG.test(component)
      ? createElement(component, { ...withRef, children: undefined })
      : createElement(component, withRef)
  } else if (component) {
    element = createElement(component as ComponentType, withRef)
  } else if (isRoot) {
    // A page's other props are settings of the page, not of its element
    const className = [rootClassOf(schema), props.className].filter(Boolean)
    element = createElement(
      'div',
      { ref: fullRef, style: props.style, className: className.join(' ') },
      props.children as ReactNode,
    )
  } else {
    element = (
      <div>
        component not found: {schema.componentName}
        {props.children as ReactNode}
      </div>
    )
  }
  const guarded = (
    <Boundary
      root={root}
      fallback={design && <div>component failed: {schema.componentName}</div>}
    >
      {element}
    </Boundary>
  )
  return marked ? (
    <NodeMark id={schema.id!} design={design!}>
      {guarded}
    </NodeMark>
  ) : (
    guarded
  )
}, same)

/** The root node, evaluated in the root's scope. */
const RootView = observer(function RootView({
  schema,
}: {
  schema: NodeSchema
}) {
  const context = useContext(Context)!
  useUpdated(context)
  const live = liveSchema(schema, context)
  return live
    ? cachedElement(live, context.root.scope, 'root', context, true)
    : null
})

export interface RendererProps {
  /** A page, block or component schema. */
  schema: RootSchema & { children?: unknown; props?: Record<string, unknown> }
  components: Record<string, unknown>
  /** The props of a block or component root. */
  props?: Record<string, unknown>
  app: AppContext
  design?: DesignOptions
}

/**
 * Renders a root schema as its root node, with its lifecycles called around
 * it.
 */
export function Renderer({
  schema,
  components,
  props,
  app,
  design,
}: RendererProps) {
  const [rootProps] = useState(() => shallowReactive({ ...props }))
  const [root] = useState(() =>
    createRoot(schema, { app, reactivity: vueReactivity, props: rootProps }),
  )
  useEffect(() => {
    if (!props) return
    for (const key of Object.keys(rootProps)) {
      if (!(key in props)) Reflect.deleteProperty(rootProps, key)
    }
    Object.assign(rootProps, props)
  }, [props, rootProps])
  const mounted = useRef(false)
  useEffect(() => {
    mounted.current = true
    root.run('componentDidMount')
    return () => {
      mounted.current = false
      root.run('componentWillUnmount')
      root.dispose()
    }
  }, [root])

  // Once for all that rendered again after a change
  const updated = useMemo(() => {
    const job = () => {
      if (mounted.current) root.run('componentDidUpdate')
    }
    return () => queueJob(job)
  }, [root])

  const context = useMemo(
    () => ({ root, components, design, updated }),
    [root, components, design, updated],
  )

  return (
    <Context.Provider value={context}>
      <Boundary root={root}>
        <RootView schema={schema as NodeSchema} />
      </Boundary>
    </Context.Provider>
  )
}

export { buildComponents } from './build-components'
export { elementProps, htmlFrameProps } from './elements'
