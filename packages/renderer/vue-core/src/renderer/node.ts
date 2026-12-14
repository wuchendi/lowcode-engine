import type { Node } from '@cdlab996/lowcode-designer'
import {
  ensureArray,
  HTML_CONTENT,
  htmlContentProps,
  isEventKey,
  isJSExpression,
  isJSFunction,
  modelOf,
  normalizeEventKey,
} from '@cdlab996/lowcode-protocol'
import type {
  DesignStore,
  NodeData,
  NodeSchema,
  Root,
  Slot as SchemaSlot,
  Scope,
} from '@cdlab996/lowcode-renderer-core'
import {
  evaluateNode,
  instancesOf,
  isNodeChild,
  loopPathOf,
  rootClassOf,
  slotScope,
  textOf,
} from '@cdlab996/lowcode-renderer-core'
import type {
  ComponentInstance,
  Slot,
  Slots,
  VNode,
  VueComponent,
} from '../adapter'
import { getAdapter, markScopedSlot } from '../adapter'
import { createIntl } from '../simulator/locale'
import { nativeTag } from './build-components'

/** What the canvas adds to a renderer: live node schemas and instances. */
export interface DesignOptions {
  store: DesignStore
  /** The designer node of a schema node. */
  nodeOf(id: string): Node | null
  /** An instance of a node is mounted (`null`: one of them is gone). */
  onInstance(id: string, instance: ComponentInstance | null): void
}

/** What every node of a root renders with. */
export interface NodeContext {
  root: Root
  components: Record<string, VueComponent>
  design?: DesignOptions
  /** The props reporting the instances of a node, by vnode key. */
  instanceProps: Map<string, Record<string, unknown>>
}

/** The current schema of a node; null for a node hidden on the canvas. */
function liveSchema(schema: NodeSchema, { design }: NodeContext) {
  const node = design && schema.id ? design.nodeOf(schema.id) : null
  if (!design || !node) return schema
  const live = design.store.schemaOf(node)
  return live.hidden ? null : live
}

/** The vnodes of node children: texts, and the vnodes of each instance. */
export function renderChildren(
  children: NodeData[],
  scope: Scope,
  ctx: NodeContext,
  keySuffix = '',
): VNode[] {
  const adapter = getAdapter()
  return children.flatMap((child, i): VNode[] => {
    const text = textOf(child, scope)
    if (text !== null) return [adapter.text(text)]
    if (!isNodeChild(child)) return []
    const schema = liveSchema(child, ctx)
    if (!schema) return []
    const key = `${child.id ?? i}${keySuffix}`
    return instancesOf(schema, scope, key).flatMap((instance) =>
      renderNode(schema, instance.scope, instance.key, ctx),
    )
  })
}

const prepared = new WeakMap<object, Map<unknown, NodeSchema>>()

/**
 * The schema with its Vue props written out: `v-model` as the value prop
 * and its update handler, `onUpdateXxx` as `onUpdate:xxx`, handlers of one
 * event as an array. Cached, so the handlers stay the same objects.
 */
function vueSchemaOf(schema: NodeSchema, component: unknown): NodeSchema {
  let byComponent = prepared.get(schema)
  if (!byComponent) prepared.set(schema, (byComponent = new Map()))
  let result = byComponent.get(component)
  if (result) return result
  const adapter = getAdapter()
  const props: Record<string, unknown> = {}
  const addHandler = (key: string, handler: unknown) => {
    props[key] =
      key in props ? ensureArray(props[key]).concat(handler) : handler
  }
  for (const [key, value] of Object.entries(schema.props ?? {})) {
    const model = modelOf(key)
    if (model) {
      const { prop, event } = model.arg
        ? { prop: model.arg, event: `update:${model.arg}` }
        : adapter.modelOf(component)
      if (isJSExpression(value)) {
        addHandler(`on${event[0].toUpperCase()}${event.slice(1)}`, {
          type: 'JSFunction',
          value: `function ($event) { ${value.value} = $event }`,
        })
      }
      props[prop] = value
    } else if (isEventKey(key) && isJSFunction(value)) {
      addHandler(normalizeEventKey(key), value)
    } else {
      props[key === 'className' ? 'class' : key] = value
    }
  }
  result = { ...schema, props }
  byComponent.set(component, result)
  return result
}

/** Whether a designer node or one of its ancestors is locked. */
function isLocked(node: Node | null): boolean {
  for (let cur = node; cur; cur = cur.parent as Node | null) {
    if (cur.isLocked) return true
  }
  return false
}

/** Whether the meta of a container says it takes no placeholder. */
const optsOutOfPlaceholder = (node: Node | null) =>
  !!node?.isContainer() &&
  !!node.componentMeta?.getMetadata().configure.component?.noPlaceholder

/** An empty container's placeholder on the canvas, to drop into it. */
function placeholder(node: Node, scope: Scope): VNode {
  const adapter = getAdapter()
  const locked = isLocked(node)
  const text = createIntl(scope.currentLocale)(
    locked
      ? 'Locked elements and child elements cannot be edited'
      : 'Drag and drop components or templates here',
  )
  return adapter.h(
    'div',
    {
      class: {
        'lc-container-locked': locked,
        'lc-container-placeholder': true,
      },
    },
    { default: () => [adapter.text(text)] },
  )
}

/** A slot of the schema as a Vue slot. */
function slotOf(slot: SchemaSlot, ctx: NodeContext): Slot {
  const render: Slot = (...args: unknown[]) =>
    renderChildren(slot.children, slotScope(slot, args), ctx)
  return slot.params.length ? markScopedSlot(render) : render
}

/** The props of a node vnode reporting its instance to the canvas. */
function instancePropsOf(id: string, key: string, ctx: NodeContext) {
  const cacheKey = `${id}\n${key}`
  let props = ctx.instanceProps.get(cacheKey)
  if (!props) {
    const design = ctx.design!
    props = getAdapter().instanceProps(
      (instance) => design.onInstance(id, instance),
      () => {
        ctx.instanceProps.delete(cacheKey)
        design.onInstance(id, null)
      },
    )
    ctx.instanceProps.set(cacheKey, props)
  }
  return props
}

/** Calls both refs of a vnode. */
function mergeRefs(a: unknown, b: unknown) {
  if (typeof a !== 'function') return b
  if (typeof b !== 'function') return a
  return (...args: unknown[]) => {
    a(...args)
    b(...args)
  }
}

/**
 * The vnodes of a node instance: its component with its evaluated props and
 * slots; a Fragment renders its children in its place.
 */
export function renderNode(
  schema: NodeSchema,
  scope: Scope,
  key: string,
  ctx: NodeContext,
  isRoot = false,
): VNode[] {
  const adapter = getAdapter()
  const { componentName } = schema
  if (componentName === 'Fragment' && !ctx.components.Fragment) {
    const node = evaluateNode(schema, scope, (slot) => slotOf(slot, ctx))
    return renderChildren(node.children, scope, ctx, `-${key}`)
  }
  const component = ctx.components[componentName] ?? nativeTag(componentName)
  const node = evaluateNode(vueSchemaOf(schema, component), scope, (slot) =>
    slotOf(slot, ctx),
  )
  if (!component && !isRoot) {
    const content = node.children
    return [
      adapter.h('div', null, {
        default: () => [
          adapter.text(`component not found: ${componentName}`),
          ...renderChildren(content, scope, ctx),
        ],
      }),
    ]
  }
  const props: Record<string, unknown> = !component
    ? // A root without a component: its other props are page settings
      {
        style: node.props.style,
        class: [rootClassOf(schema), node.props.class],
      }
    : componentName === HTML_CONTENT
      ? {
          ...htmlContentProps(node.props),
          ...('html' in node.props && { html: node.props.html }),
        }
      : { ...node.props }
  if (node.ref) {
    const name = node.ref
    props.ref = (instance: unknown) =>
      ctx.root.setRef(name, instance, loopPathOf(scope))
  }

  const designNode =
    ctx.design && schema.id ? ctx.design.nodeOf(schema.id) : null
  if (ctx.design && schema.id) {
    const reporting = instancePropsOf(schema.id, key, ctx)
    for (const [name, value] of Object.entries(reporting)) {
      props[name] = name === 'ref' ? mergeRefs(props.ref, value) : value
    }
  }

  const slots: Slots = {}
  if (componentName !== HTML_CONTENT) {
    for (const [name, slot] of Object.entries(node.slots)) {
      slots[name] = slotOf(slot, ctx)
    }
    if (!slots.default && node.children.length) {
      const content = node.children
      slots.default = () => renderChildren(content, scope, ctx)
    }
    if (designNode?.isContainer() && !optsOutOfPlaceholder(designNode)) {
      const content = slots.default
      slots.default = (...args: unknown[]) => {
        const vnodes = content?.(...args) ?? []
        return vnodes.length ? vnodes : [placeholder(designNode, scope)]
      }
    }
  }
  // The canvas gives it a size to select it and drop into it
  if (!slots.default && optsOutOfPlaceholder(designNode)) {
    props.class = [props.class, 'lc-container-empty']
  }
  return [
    adapter.h(
      // A component, which the canvas gets as the instance of the root
      component ?? nativeTag('div')!,
      { ...props, key },
      Object.keys(slots).length ? slots : undefined,
    ),
  ]
}
