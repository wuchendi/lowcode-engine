import type { Node, Prop } from '@cdlab996/lowcode-designer'
import type {
  BlockScope,
  JSFunction,
  MaybeArray,
} from '@cdlab996/lowcode-protocol'
import {
  ensureArray,
  HTML_CONTENT,
  htmlContentProps,
  isEventKey,
  isFunction,
  isI18nData,
  isJSExpression,
  isJSFunction,
  isJSSlot,
  isNil,
  isObject,
  isNodeData as isSchemaNodeData,
  isString,
  modelOf,
  normalizeEventKey,
  parseExpression,
  parseSchema,
  parseSlotScope,
  toDisplayString,
} from '@cdlab996/lowcode-protocol'
import type {
  IPublicTypeNodeData,
  IPublicTypeNodeSchema,
  IPublicTypeSlotSchema,
} from '@cdlab996/lowcode-types'
import { IPublicEnumTransformStage } from '@cdlab996/lowcode-types'
import type { Ref } from 'vue'
import { computed, provide, reactive, toRaw } from 'vue'
import type { Slot, Slots, VNode, VueComponent } from '../adapter'
import { getAdapter, markScopedSlot } from '../adapter'
import type { RendererContext } from '../context'
import { getRendererContextKey, useRendererContext } from '../context'
import { createIntl } from '../simulator/locale'
import type { LeafProps, RendererProps } from './base'
import { nativeTag } from './build-components'
import type { LeafState } from './leaf'
import { createLeafState, useLeafStore } from './leaf'
import { useRootScope, useScopeVersion } from './root-scope'
import type { RuntimeScope } from './scope'
import { mergeScope } from './scope'

const loopRefs = new WeakMap<object, Map<number, unknown>>()

/**
 * Sets the instance of a loop item in the refs of the loop, which hold the
 * shown items in order, without holes.
 */
function setLoopRef(
  target: unknown[],
  index: number,
  inst: unknown,
  lastInst: unknown,
) {
  const raw = toRaw(target)
  const instances = loopRefs.get(raw) ?? new Map<number, unknown>()
  loopRefs.set(raw, instances)
  if (!isNil(inst)) instances.set(index, inst)
  else if (instances.get(index) === lastInst) instances.delete(index)
  const items = [...instances].sort(([a], [b]) => a - b)
  items.forEach(([, item], i) => {
    if (toRaw(raw[i]) !== toRaw(item)) target[i] = item
  })
  if (target.length > items.length) target.splice(items.length)
}

export type { Slot, Slots }

export type SlotSchemaMap = {
  [x: string]: IPublicTypeSlotSchema | IPublicTypeNodeData[] | undefined
}

export type PropSchemaMap = {
  [x: string]: unknown
}

export const isNodeData = isSchemaNodeData as (
  val: unknown,
) => val is IPublicTypeNodeData | IPublicTypeNodeData[]

/** What a node renders with: its scope, designer node and component. */
interface NodeContext {
  scope: RuntimeScope
  node: Node | null
  comp: VueComponent | null
}

/**
 * Renders schema nodes as their component vnodes (no wrapper component), so
 * a component sees its children's vnodes and instances. A node's state is
 * read where its vnode is created: in design mode a change re-renders the
 * component rendering the node (its container).
 */
export function useLeaf(
  props: LeafProps,
  // The renderer passes what it provides: inject does not see it
  context: RendererContext = useRendererContext(),
  scopeVersion: Ref<number> = useScopeVersion(),
) {
  const adapter = getAdapter()
  const { getNode, designMode } = context
  const store = useLeafStore()

  const isDesignMode = designMode === 'design'

  /**
   * Get the render state of a node: in design mode a store subscribes to node changes, otherwise it is derived from the schema
   * @param schema - node schema
   */
  const resolveState = (schema: IPublicTypeNodeSchema): LeafState => {
    const target = isDesignMode && schema.id ? getNode(schema.id) : null
    return target
      ? store.get(target)
      : createLeafState(schema, null, isDesignMode)
  }

  /** Render state of the current node, re-derived when the schema is replaced */
  const state = computed(() => resolveState(props.schema))

  /** Whether a designer node or one of its ancestors is locked. */
  const isLocked = (node: Node | null) => {
    for (let cur: Node | null = node; cur; cur = cur.parent as Node | null) {
      if (store.get(cur).locked) return true
    }
    return false
  }

  /**
   * Props reporting a node's instances to the simulator, one per vnode key:
   * stable functions (a new one would count as a prop change and re-render
   * the component).
   */
  const instanceProps = new Map<
    string,
    { schema: IPublicTypeNodeSchema; props: Record<string, unknown> }
  >()
  const instancePropsOf = (key: string, schema: IPublicTypeNodeSchema) => {
    let entry = instanceProps.get(key)
    if (!entry) {
      const created = {
        schema,
        props: adapter.instanceProps(
          (inst) => context.triggerCompGetCtx(created.schema, inst),
          () => {
            instanceProps.delete(key)
            context.triggerCompGetCtx(created.schema, null)
          },
        ),
      }
      instanceProps.set(key, created)
      entry = created
    }
    entry.schema = schema
    return entry.props
  }

  /**
   * Render the node vnode; each item of a loop node renders as a sibling
   * @param schema - node schema
   * @param blockScope - block scope of the node
   * @param comp - component to render; inferred from the node's componentName if omitted
   * @param parentScope - scope of the node (defaults to the renderer scope)
   */
  const renderComp = (
    schema: IPublicTypeNodeData,
    blockScope?: MaybeArray<BlockScope | undefined | null>,
    comp?: VueComponent,
    parentScope: RuntimeScope = props.scope,
  ): VNode | VNode[] | null => {
    const mergedScope = mergeScope(parentScope, blockScope)

    // If the schema is not an IPublicTypeNodeSchema, render it directly
    if (isString(schema)) {
      return adapter.text(schema as unknown as string)
    } else if (isJSExpression(schema) || isI18nData(schema)) {
      const result = parseSchema(schema, mergedScope)
      return adapter.text(toDisplayString(result))
    }

    const nodeSchema = schema as IPublicTypeNodeSchema
    const state = resolveState(nodeSchema)

    // A Fragment with children renders them inline, without a component
    const fragment =
      !comp &&
      nodeSchema.componentName === 'Fragment' &&
      Array.isArray(state.slots.default) &&
      state.slots.default.length
        ? state.slots.default
        : null

    // Without comp, infer it from the node's componentName
    if (!comp && !fragment) {
      // read at render time: the component map may be replaced
      comp =
        context.components[nodeSchema.componentName] ??
        nativeTag(nodeSchema.componentName)
    }

    if (!comp && !fragment) {
      return adapter.h('div', null, {
        default: () => [
          adapter.text(`component not found: ${nodeSchema.componentName}`),
        ],
      })
    }

    const target = isDesignMode && nodeSchema.id ? getNode(nodeSchema.id) : null
    const keySuffix =
      (mergedScope as { __keySuffix?: string }).__keySuffix ?? ''
    const nodeKey =
      target && nodeSchema.id
        ? store.keyOf(nodeSchema.id, target)
        : nodeSchema.id
    const baseKey = nodeKey && nodeKey + keySuffix
    const { hidden, condition, loop, loopArgs } = state
    if (hidden) return null
    const isShown = (scope: RuntimeScope) =>
      typeof condition === 'boolean'
        ? condition
        : !!parseSchema(condition, scope)
    if (!loop && !isShown(mergedScope)) return null

    const nodeComp = comp ?? null
    const renderNode = (
      key: string | undefined,
      scope: RuntimeScope,
    ): VNode | VNode[] => {
      // A scope change (new bindings) renders the node again
      void scopeVersion.value
      if (fragment) {
        return fragment.flatMap((child) =>
          ensureArray(renderComp(child, null, undefined, scope)),
        )
      }
      const ctx: NodeContext = { scope, node: target, comp: nodeComp }
      const extraProps =
        isDesignMode && key !== undefined
          ? instancePropsOf(key, nodeSchema)
          : undefined
      const isHtml = nodeSchema.componentName === HTML_CONTENT
      const ownProps = isHtml
        ? {
            ...htmlContentProps(state.props),
            ...('html' in state.props && { html: state.props.html }),
          }
        : state.props
      const slots = isHtml ? {} : buildSlots(state.slots, ctx)
      const nodeProps = buildProps(ownProps, ctx, extraProps)
      // The canvas gives it a size to select it and drop into it
      if (!slots.default && optsOutOfPlaceholder(target)) {
        nodeProps.class = [nodeProps.class, 'lc-container-empty']
      }
      return adapter.h(
        nodeComp!,
        { ...nodeProps, key },
        // Passed slots make Vue update the component on every parent render
        Object.keys(slots).length ? slots : undefined,
      )
    }

    if (!loop) return renderNode(baseKey, mergedScope)

    const items = parseSchema(loop, mergedScope)
    if (!Array.isArray(items)) {
      !isNil(items) && console.warn('[vue-renderer]: loop must be array', items)
      return null
    }

    const offset = mergedScope.__loopRefOffset ?? 0
    const [itemKey, indexKey] = loopArgs
    const vnodes: VNode[] = []
    items.forEach((item, index) => {
      const itemScope = mergeScope(mergedScope, {
        [itemKey]: item,
        [indexKey]: index,
        __loopScope: true,
        __loopRefIndex: offset + index,
        __loopRefOffset: items.length * index,
        // The children of a looped Fragment repeat in one parent: keep
        // their keys apart
        ...(fragment && { __keySuffix: `${keySuffix}-${index}` }),
      })
      if (!isShown(itemScope)) return
      vnodes.push(...ensureArray(renderNode(`${baseKey}-${index}`, itemScope)))
    })
    return vnodes
  }

  /**
   * Convert a single prop schema into its real value
   *
   * @param schema - prop schema
   * @param scope - current scope
   * @param prop - prop object, only set in design mode
   */
  const buildProp = (
    schema: unknown,
    scope: RuntimeScope,
    prop?: Prop | null,
  ): unknown => {
    if (isJSExpression(schema) || isJSFunction(schema)) {
      // Handle expressions and functions
      return parseExpression(schema, scope)
    } else if (isI18nData(schema)) {
      // The message of the current locale
      return parseSchema(schema, scope)
    } else if (isJSSlot(schema)) {
      // Handle prop slots
      let slotParams: string[]
      let slotSchema: IPublicTypeNodeData[] | IPublicTypeSlotSchema
      if (prop?.slotNode) {
        // Design mode: export the schema from the prop
        slotSchema = prop.slotNode.export<IPublicTypeSlotSchema>(
          IPublicEnumTransformStage.Render,
        )
        slotParams = slotSchema.params ?? []
      } else {
        // Live mode: use the schema value directly
        slotSchema = ensureArray(
          schema.value as IPublicTypeNodeData | IPublicTypeNodeData[],
        )
        slotParams = schema.params ?? []
      }

      // Return a slot function
      return (...args: unknown[]) => {
        const slotScope = parseSlotScope(args, slotParams)
        const vnodes: VNode[] = []
        ensureArray(slotSchema).forEach((item) => {
          vnodes.push(
            ...ensureArray(renderComp(item, slotScope, undefined, scope)),
          )
        })
        return vnodes
      }
    } else if (Array.isArray(schema)) {
      // Array value: process each item recursively
      return schema.map((item, idx) =>
        buildProp(item, scope, prop?.get(idx) as Prop | null),
      )
    } else if (schema && isObject(schema)) {
      // Object value: process each entry recursively
      const res: Record<string, unknown> = {}
      Object.keys(schema).forEach((key) => {
        if (key.startsWith('__')) return
        const val = schema[key]
        const childProp = prop?.get(key) as Prop | null
        res[key] = buildProp(val, scope, childProp)
      })
      return res
    }

    return schema
  }

  /**
   * Build the ref prop, converting a string ref into a function
   *
   * @param schema - prop schema
   * @param scope - current scope
   * @param prop - prop object, only set in design mode
   */
  const buildRefProp = (
    schema: unknown,
    scope: RuntimeScope,
    prop?: Prop | null,
  ): unknown => {
    if (isString(schema)) {
      const field = schema as string
      let lastInst: unknown = null
      return (inst: unknown): void => {
        const refs = adapter.refsOf(scope)
        if (isNil(scope.__loopRefIndex)) {
          refs[field] = inst
          if (field in scope) {
            scope[field] = inst
          }
        } else {
          let target = refs[field] as unknown[]
          if (!Array.isArray(target)) {
            target = refs[field] = []
            if (field in scope) {
              target = scope[field] = target
            }
          } else if (field in scope) {
            const scopeTarget = scope[field]
            if (!Array.isArray(scopeTarget) || toRaw(scopeTarget) !== target) {
              target = scope[field] = target
            } else {
              target = scopeTarget
            }
          }
          setLoopRef(target, scope.__loopRefIndex!, inst, lastInst)
        }
        lastInst = inst
      }
    } else {
      const propValue = buildProp(schema, scope, prop)
      return isString(propValue)
        ? buildRefProp(propValue, scope, prop)
        : propValue
    }
  }

  /**
   * Process a prop schema, mainly:
   * - ref logic (merge ref functions)
   * - event binding (duplicate handlers become an array)
   * - two-way binding (v-model)
   * @param target - target props object
   * @param key - prop name
   * @param val - prop value
   * @param comp - the node component (default model for v-model)
   */
  const processProp = (
    target: Record<string, unknown>,
    key: string,
    val: unknown,
    comp: VueComponent | null,
  ) => {
    const model = modelOf(key)
    if (key.startsWith('v-model')) {
      // Two-way binding
      if (!model) return target

      let valueProp: string
      let eventProp: string
      if (model.arg) {
        valueProp = model.arg
        eventProp = `onUpdate:${valueProp}`
      } else {
        const compModel = adapter.modelOf(comp)
        valueProp = compModel.prop
        eventProp = `on${compModel.event[0].toUpperCase()}${compModel.event.slice(1)}`
      }

      // If the value is an expression, register an onUpdate handler automatically for two-way binding
      if (isJSExpression(val)) {
        const updateEventFn: JSFunction = {
          type: 'JSFunction',
          value: `function ($event) {${val.value} = $event}`,
        }
        target[eventProp] =
          eventProp in target
            ? ensureArray(target[eventProp]).concat(updateEventFn)
            : updateEventFn
      }
      target[valueProp] = val
    } else if (isEventKey(key) && isJSFunction(val)) {
      // Event binding: onUpdateXxx => onUpdate:xxx
      key = normalizeEventKey(key)

      // Duplicate event names become an array
      target[key] = key in target ? ensureArray(target[key]).concat(val) : val
    } else if (key === 'ref' && 'ref' in target) {
      // Merge refs
      const sourceRef = val
      const targetRef = target.ref
      if (isFunction(targetRef) && isFunction(sourceRef)) {
        target.ref = (...args: unknown[]) => {
          sourceRef(...args)
          targetRef(...args)
        }
      } else {
        target.ref = [targetRef, sourceRef].filter(isFunction).pop()
      }
    } else {
      target[key] = val
    }
  }

  /**
   * Build props, converting the whole props schema into real values
   * @param propsSchema - props schema
   * @param ctx - scope, designer node and component of the node
   * @param extraProps - extra runtime props
   */
  const buildProps = (
    propsSchema: Record<string, unknown>,
    ctx: NodeContext,
    extraProps?: Record<string, unknown>,
  ): Record<string, unknown> => {
    // Preprocess props
    const processed: Record<string, unknown> = {}
    Object.keys(propsSchema).forEach((propKey) => {
      processProp(processed, propKey, propsSchema[propKey], ctx.comp)
    })

    // Convert the props schema into real values
    const parsedProps: Record<string, unknown> = {}
    Object.keys(processed).forEach((propName) => {
      const schema = processed[propName]
      const prop = ctx.node?.getProp(propName) as Prop | null
      parsedProps[propName] =
        propName === 'ref'
          ? buildRefProp(schema, ctx.scope, prop)
          : buildProp(schema, ctx.scope, prop)
    })

    // Apply the extra runtime props
    if (extraProps) {
      Object.keys(extraProps).forEach((propKey) => {
        processProp(parsedProps, propKey, extraProps[propKey], ctx.comp)
      })
    }
    return parsedProps
  }

  /** Whether a designer node is a container and takes the placeholder. */
  const takesPlaceholder = (node: Node | null): node is Node =>
    !!node?.isContainer() && !optsOutOfPlaceholder(node)

  /** Whether the meta of a container says it takes no placeholder. */
  const optsOutOfPlaceholder = (node: Node | null): boolean =>
    !!node?.isContainer() &&
    !!node.componentMeta?.getMetadata().configure.component?.noPlaceholder

  /**
   * Decorate the default slot: render a placeholder when it is empty to ease dragging
   *
   * @param slot - slot render function
   * @param node - designer node
   * @param scope - current scope, its `currentLocale` picks the placeholder language
   */
  const decorateDefaultSlot = (
    slot: Slot,
    node: Node,
    scope: RuntimeScope,
  ): Slot => {
    return (...args: unknown[]) => {
      const vnodes = slot(...args)
      if (!vnodes.length) {
        const locked = isLocked(node)
        const className = {
          'lc-container-locked': locked,
          'lc-container-placeholder': true,
        }
        const intl = createIntl(scope.currentLocale)
        const placeholder = intl(
          locked
            ? 'Locked elements and child elements cannot be edited'
            : 'Drag and drop components or templates here',
        )
        vnodes.push(
          adapter.h(
            'div',
            { class: className },
            { default: () => [adapter.text(placeholder)] },
          ),
        )
      }
      return vnodes
    }
  }

  /**
   * Build all slot schemas into slot functions
   * @param slots - slot schemas
   * @param ctx - scope, designer node and component of the node
   */
  const buildSlots = (slots: SlotSchemaMap, ctx: NodeContext): Slots => {
    const { node, scope } = ctx
    return Object.keys(slots).reduce(
      (prev, next) => {
        const slotSchema = slots[next]
        const isDefaultSlot = next === 'default'

        // Skip slots whose data is null or undefined
        if (isNil(slotSchema)) return prev

        // Skip an empty default slot when it shows no placeholder
        if (
          isDefaultSlot &&
          !takesPlaceholder(node) &&
          Array.isArray(slotSchema) &&
          slotSchema.length === 0
        )
          return prev

        let renderSlot: Slot

        if (Array.isArray(slotSchema)) {
          // An array slot is not drag-editable; render its content directly
          renderSlot = () => {
            return slotSchema.flatMap((item) =>
              ensureArray(renderComp(item, null, undefined, scope)),
            )
          }
        } else if (slotSchema!.id) {
          // With a slot id the slot is drag-editable
          renderSlot = (...args: unknown[]) => {
            return ensureArray(
              renderComp(
                slotSchema!,
                parseSlotScope(args, slotSchema!.params ?? []),
                undefined,
                scope,
              ),
            )
          }
        } else {
          // Without a slot id the slot is not drag-editable; render its content directly
          renderSlot = (...args: unknown[]) => {
            const slotScope = parseSlotScope(args, slotSchema!.params ?? [])
            return ensureArray(slotSchema!.children).flatMap((item) =>
              ensureArray(renderComp(item, slotScope, undefined, scope)),
            )
          }
        }

        const params = Array.isArray(slotSchema) ? [] : slotSchema!.params
        if (params?.length) markScopedSlot(renderSlot)

        prev[next] =
          isDefaultSlot && isDesignMode && takesPlaceholder(node)
            ? decorateDefaultSlot(renderSlot, node, scope) // Decorate the default slot for container nodes in design mode
            : renderSlot

        return prev
      },
      {} as Record<string, Slot>,
    )
  }

  return {
    state,
    renderComp,
    buildProps,
    buildSlots,
  }
}

export function useRenderer(
  props: RendererProps,
  context: { attrs: Record<string, unknown> },
) {
  const { scope, bindings, ready, scopeVersion } = useRootScope(props, context)
  const leafProps: LeafProps = {
    comp: null,
    scope,
    get schema() {
      return props.__schema
    },
  }

  const contextKey = getRendererContextKey()

  const designModeRef = computed(() => props.__designMode ?? 'live')
  const componentsRef = computed(() => props.__components)

  const rendererContext = reactive({
    designMode: designModeRef,
    components: componentsRef,
    getNode: (id: string) => props.__getNode?.(id) ?? null,
    triggerCompGetCtx: computed(() => props.__triggerCompGetCtx),
  }) as unknown as RendererContext
  provide(contextKey, rendererContext)

  return {
    scope,
    bindings,
    ready,
    scopeVersion,
    designModeRef,
    componentsRef,
    ...useLeaf(leafProps, rendererContext, scopeVersion),
  }
}
