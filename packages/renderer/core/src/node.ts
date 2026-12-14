import {
  fileClassNameOf,
  isI18nData,
  isJSExpression,
  isJSFunction,
  isJSSlot,
  isNodeData,
  isNodeSchemaLike,
  isPlainObject,
  loopArgsOf,
  parseExpression,
  parseSchema,
  parseSlotScope,
  toDisplayString,
} from '@cdlab996/lowcode-protocol'
import type { Scope } from './scope'

/** A node schema as the runtime reads it. */
export interface NodeSchema {
  id?: string
  componentName: string
  props?: Record<string, unknown>
  children?: unknown
  condition?: unknown
  loop?: unknown
  loopArgs?: unknown
  [key: string]: unknown
}

/** A child of a node: text, an expression, an i18n value or a node. */
export type NodeData = unknown

/** Slot content with the scope it renders in. */
export interface Slot {
  params: string[]
  children: NodeData[]
  scope: Scope
  /** The `JSSlot` value it comes from. */
  source: object
}

/** The props and content of a node, evaluated in a scope. */
export interface EvaluatedNode {
  /**
   * Props with their values: expressions evaluated, functions bound to the
   * scope, a slot inside a value made by `makeSlot`.
   */
  props: Record<string, unknown>
  /** Named slots, from the `JSSlot` props with content. */
  slots: Record<string, Slot>
  /** The default content: the `children` prop if it is node data, else the node children. */
  children: NodeData[]
  /** The `ref` name. */
  ref?: string
}

/** One shown instance of a node: once, or per item of its loop. */
export interface NodeInstance {
  key: string
  scope: Scope
}

const LOOP_PATH = Symbol('loopPath')

/** A scope with more variables (loop items, slot arguments). */
export function childScope(
  scope: Scope,
  variables: Record<string, unknown>,
  loopIndex?: number,
): Scope {
  const child = Object.create(scope)
  for (const [key, value] of Object.entries(variables)) {
    Object.defineProperty(child, key, {
      value,
      writable: true,
      enumerable: true,
      configurable: true,
    })
  }
  if (loopIndex !== undefined) {
    child[LOOP_PATH] = [...(loopPathOf(scope) ?? []), loopIndex]
  }
  return child
}

/** The loop indexes of a scope, outermost first; none outside loops. */
export function loopPathOf(scope: Scope): number[] | undefined {
  return (scope as { [LOOP_PATH]?: number[] })[LOOP_PATH]
}

const NATIVE_TAG = /^[a-z][a-z0-9-]*$/

/** Whether a component name is an element of the document (`div`, `x-y`). */
export const isNativeTag = (name: string) => NATIVE_TAG.test(name)

/**
 * The class of the element a root renders without a component for it:
 * `lce-page` and the class of its file name.
 */
export function rootClassOf(schema: {
  componentName?: string
  fileName?: string
}): string {
  return [
    `lce-${(schema.componentName ?? 'page').toLowerCase()}`,
    fileClassNameOf(schema.fileName),
  ]
    .filter(Boolean)
    .join(' ')
}

const toList = (value: unknown): unknown[] =>
  value == null ? [] : Array.isArray(value) ? value : [value]

const itemScopes = new WeakMap<
  Scope,
  WeakMap<NodeSchema, Map<number, [unknown, Scope]>>
>()

/** Functions by their schema value and scope: evaluated once per scope. */
const functions = new WeakMap<object, WeakMap<Scope, unknown>>()

const isShown = (condition: unknown, scope: Scope) =>
  condition == null ||
  (typeof condition === 'boolean' ? condition : !!parseSchema(condition, scope))

/**
 * The instances of a node: one, or one per item of its loop, those whose
 * condition holds. A loop that is no array shows nothing; a falsy literal
 * is no loop.
 */
export function instancesOf(
  schema: NodeSchema,
  scope: Scope,
  key = schema.id ?? '',
): NodeInstance[] {
  if (!schema.loop) {
    return isShown(schema.condition, scope) ? [{ key, scope }] : []
  }
  const items = parseSchema(schema.loop, scope)
  if (!Array.isArray(items)) {
    if (items != null)
      console.warn('[lowcode-renderer] loop must be an array', items)
    return []
  }
  const [item, index] = loopArgsOf(schema)
  const instances: NodeInstance[] = []
  // An item keeps its scope while its value stays, so what is evaluated in
  // it (bound functions) stays the same too
  let byNode = itemScopes.get(scope)
  if (!byNode) itemScopes.set(scope, (byNode = new WeakMap()))
  let cached = byNode.get(schema)
  if (!cached) byNode.set(schema, (cached = new Map()))
  items.forEach((value, i) => {
    let entry = cached.get(i)
    if (!entry || !Object.is(entry[0], value)) {
      entry = [value, childScope(scope, { [item]: value, [index]: i }, i)]
      cached.set(i, entry)
    }
    const itemScope = entry[1]
    if (isShown(schema.condition, itemScope)) {
      instances.push({ key: `${key}-${i}`, scope: itemScope })
    }
  })
  return instances
}

/** The text of a child that is text, an expression or i18n; null for a node. */
export function textOf(child: NodeData, scope: Scope): string | null {
  if (typeof child === 'string') return child
  if (isJSExpression(child) || isI18nData(child)) {
    return toDisplayString(parseSchema(child, scope))
  }
  return null
}

/** The children of a node data value, as a list. */
export const childrenOf = (value: unknown): NodeData[] =>
  toList(value).filter((child) => child != null)

/** Whether a child is a node schema. */
export const isNodeChild = (child: NodeData): child is NodeSchema =>
  isNodeSchemaLike(child)

const slotOf = (value: unknown, scope: Scope): Slot | null => {
  const slot = value as { value?: unknown; params?: string[] }
  const children = childrenOf(slot.value)
  return children.length
    ? { params: slot.params ?? [], children, scope, source: slot }
    : null
}

/** The scope of a slot called with `args`. */
export const slotScope = (slot: Slot, args: unknown[]) =>
  childScope(slot.scope, parseSlotScope(args, slot.params))

/**
 * Evaluates a prop value: expressions and i18n values, functions bound to
 * the scope (the same function for the same value and scope), slots made by `makeSlot`, in arrays and objects (keys with a
 * `__` prefix are left out).
 */
export function evaluateValue(
  value: unknown,
  scope: Scope,
  makeSlot: (slot: Slot) => unknown,
): unknown {
  if (isJSFunction(value)) {
    let byScope = functions.get(value)
    if (!byScope) functions.set(value, (byScope = new WeakMap()))
    if (!byScope.has(scope)) byScope.set(scope, parseExpression(value, scope))
    return byScope.get(scope)
  }
  if (isJSExpression(value)) return parseExpression(value, scope)
  if (isI18nData(value)) return parseSchema(value, scope)
  if (isJSSlot(value)) {
    const slot = slotOf(value, scope)
    return slot ? makeSlot(slot) : undefined
  }
  if (Array.isArray(value)) {
    return value.map((item) => evaluateValue(item, scope, makeSlot))
  }
  if (isPlainObject(value)) {
    const result: Record<string, unknown> = {}
    for (const [key, item] of Object.entries(value)) {
      if (!key.startsWith('__')) {
        result[key] = evaluateValue(item, scope, makeSlot)
      }
    }
    return result
  }
  return value
}

/** Evaluates the props and content of a node in a scope. */
export function evaluateNode(
  schema: NodeSchema,
  scope: Scope,
  makeSlot: (slot: Slot) => unknown,
): EvaluatedNode {
  const props: Record<string, unknown> = {}
  const slots: Record<string, Slot> = {}
  let children = childrenOf(schema.children)
  let ref: string | undefined
  for (const [key, value] of Object.entries(schema.props ?? {})) {
    if (isJSSlot(value)) {
      // A `children` slot is the default slot
      const slot = slotOf(value, scope)
      if (slot) slots[key === 'children' ? 'default' : key] = slot
    } else if (key === 'children') {
      // Node data is the content; another value (a function) stays a prop
      if (isNodeData(value)) children = childrenOf(value)
      else if (value != null)
        props.children = evaluateValue(value, scope, makeSlot)
    } else if (key === 'ref') {
      const name = evaluateValue(value, scope, makeSlot)
      if (typeof name === 'string' && name) ref = name
    } else {
      props[key] = evaluateValue(value, scope, makeSlot)
    }
  }
  if (slots.default) children = []
  // The string text of a Text is its content
  else if (schema.componentName === 'Text' && typeof props.text === 'string')
    children = [props.text]
  return { props, slots, children, ref }
}
