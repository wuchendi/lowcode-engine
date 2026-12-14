/**
 * The React adapter of `@cdlab996/lowcode-renderer-core`. Each schema node
 * renders as its own observer component, which evaluates the node's props
 * while it renders: a state change re-renders the components that read it.
 */
import type {
  AppContext,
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
  isNativeTag,
  isNodeChild,
  loopPathOf,
  rootClassOf,
  slotScope,
  textOf,
  vueReactivity,
} from '@cdlab996/lowcode-renderer-core'
import { observer } from '@cdlab996/lowcode-shared/react'
import { shallowReactive } from '@vue/reactivity'
import type { ComponentType, ReactNode } from 'react'
import {
  Component,
  createContext,
  createElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'

/** What every node of a root renders with. */
interface RootContext {
  root: Root
  components: Record<string, unknown>
}

const Context = createContext<RootContext | null>(null)

const VOID_TAG =
  /^(?:area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/

/** The React value of a slot: a render function when it takes arguments. */
function slotValue(slot: Slot): unknown {
  if (!slot.params.length) return <SlotView slot={slot} args={[]} />
  return (...args: unknown[]) => <SlotView slot={slot} args={args} />
}

/** Slot content, rendered as its own observer where the component puts it. */
const SlotView = observer(function SlotView({
  slot,
  args,
}: {
  slot: Slot
  args: unknown[]
}) {
  return <>{renderChildren(slot.children, slotScope(slot, args))}</>
})

/** The elements of node children: texts, and a node view per instance. */
function renderChildren(children: NodeData[], scope: Scope): ReactNode[] {
  return children.flatMap((child, i): ReactNode[] => {
    const text = textOf(child, scope)
    if (text !== null) return [text]
    if (!isNodeChild(child)) return []
    return instancesOf(child, scope, child.id ?? String(i)).map((instance) => (
      <NodeView key={instance.key} schema={child} scope={instance.scope} />
    ))
  })
}

const NodeView = observer(function NodeView({
  schema,
  scope,
  isRoot = false,
}: {
  schema: NodeSchema
  scope: Scope
  /** The root of the schema: a `div` when no component is given for it. */
  isRoot?: boolean
}) {
  const { root, components } = useContext(Context)!
  const node = evaluateNode(schema, scope, slotValue)
  const ref = node.ref
  const setRef = useCallback(
    (instance: unknown) => {
      if (ref) root.setRef(ref, instance, loopPathOf(scope))
    },
    [root, ref, scope],
  )
  const children = renderChildren(node.children, scope)
  if (schema.componentName === 'Fragment') return <>{children}</>

  const props: Record<string, unknown> = { ...node.props }
  for (const [name, slot] of Object.entries(node.slots)) {
    if (name === 'default') children.push(slotValue(slot) as ReactNode)
    else props[name] = slotValue(slot)
  }
  if (ref) props.ref = setRef

  const component = components[schema.componentName]
  if (component) {
    return createElement(
      component as ComponentType,
      props,
      ...(children.length ? children : []),
    )
  }
  if (isRoot) {
    const className = [rootClassOf(schema), props.className].filter(Boolean)
    return createElement(
      'div',
      { ...props, className: className.join(' ') },
      ...children,
    )
  }
  if (isNativeTag(schema.componentName)) {
    return VOID_TAG.test(schema.componentName)
      ? createElement(schema.componentName, props)
      : createElement(schema.componentName, props, ...children)
  }
  return <div>component not found: {schema.componentName}</div>
})

/** Calls `componentDidCatch` of the root for an error below it. */
class Boundary extends Component<{
  root: Root
  children: ReactNode
}> {
  componentDidCatch(error: unknown, info: unknown) {
    this.props.root.run('componentDidCatch', error, info)
  }

  render() {
    return this.props.children
  }
}

export interface RendererProps {
  /** A page, block or component schema. */
  schema: RootSchema & { children?: unknown; props?: Record<string, unknown> }
  components: Record<string, unknown>
  /** The props of a block or component root. */
  props?: Record<string, unknown>
  app: AppContext
}

/**
 * Renders a root schema: its children in the root's scope, with its
 * lifecycles called around them.
 */
export function Renderer({ schema, components, props, app }: RendererProps) {
  const [rootProps] = useState(() => shallowReactive({ ...props }))
  const [root] = useState(() =>
    createRoot(schema, { app, reactivity: vueReactivity, props: rootProps }),
  )
  useEffect(() => {
    if (!props) return
    for (const key of Object.keys(rootProps)) {
      if (!(key in props)) delete rootProps[key]
    }
    Object.assign(rootProps, props)
  }, [props, rootProps])
  useEffect(() => {
    root.run('componentDidMount')
    return () => {
      root.run('componentWillUnmount')
      root.dispose()
    }
  }, [root])

  const context = useMemo(() => ({ root, components }), [root, components])

  return (
    <Context.Provider value={context}>
      <Boundary root={root}>
        <NodeView schema={schema as NodeSchema} scope={root.scope} isRoot />
      </Boundary>
    </Context.Provider>
  )
}
