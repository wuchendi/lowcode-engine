import { isJSSlot } from '@cdlab996/lowcode-protocol'
import { LIBRARIES } from './libraries'

/** How an icon is kept: a name or, with `component`, a slot. */
export interface IconForm {
  /** Component drawing the icon. */
  component?: string
  /** Prop of `component` taking the name (`type` by default). */
  nameProp?: string
  /** Component around `component`. */
  wrapper?: string
}

interface IconNode {
  componentName: string
  props?: Record<string, unknown>
  children?: unknown
}

const isEmpty = (children: unknown) =>
  children == null ||
  children === '' ||
  (Array.isArray(children) && children.length === 0)

/** The node of a content that is one node. */
function onlyNode(content: unknown): IconNode | undefined {
  const nodes = Array.isArray(content) ? content : [content]
  return nodes.length === 1 && nodes[0]?.componentName ? nodes[0] : undefined
}

/** The node of a slot holding one node without content, as an icon is. */
function readNode(value: unknown): IconNode | undefined {
  if (!isJSSlot(value)) return undefined
  const node = onlyNode(value.value)
  return node && isEmpty(node.children) && isEmpty(node.props?.children)
    ? node
    : undefined
}

/** The node of the icon in a value of the element form, and its wrapper. */
function readNodes(value: unknown, { component, wrapper }: IconForm) {
  const node = wrapper && isJSSlot(value) ? onlyNode(value.value) : undefined
  const outer =
    node?.componentName === wrapper && isEmpty(node?.props?.children)
      ? node
      : undefined
  const icon = readNode(
    outer ? { type: 'JSSlot', value: outer.children } : value,
  )
  return icon?.componentName === component ? { icon, outer } : undefined
}

/**
 * The icon name of a value: a string or, with `component`, a slot holding
 * that component, in a `wrapper` or not. `''` without a value, `undefined`
 * for any other content.
 */
export function readIcon(value: unknown, form: IconForm): string | undefined {
  if (value == null || value === '') return ''
  if (!form.component) return typeof value === 'string' ? value : undefined
  const name = readNodes(value, form)?.icon?.props?.[form.nameProp ?? 'type']
  return typeof name === 'string' ? name : undefined
}

/**
 * The value of an icon, as `readIcon` reads it. With a `wrapper`, the props of
 * the icon it replaces (`previous`) and of its wrapper are kept.
 */
export function writeIcon(name: string, form: IconForm, previous?: unknown) {
  const { component, nameProp = 'type', wrapper } = form
  if (!component) return name
  if (!wrapper) {
    return {
      type: 'JSSlot',
      value: [{ componentName: component, props: { [nameProp]: name } }],
    }
  }
  const { icon, outer } = readNodes(previous, form) ?? {}
  const props = outer?.props
  return {
    type: 'JSSlot',
    value: [
      {
        componentName: wrapper,
        ...(props && Object.keys(props).length > 0 ? { props } : undefined),
        children: [
          {
            componentName: component,
            props: { ...icon?.props, [nameProp]: name },
          },
        ],
      },
    ],
  }
}

/**
 * Whether the icon setter edits a value: no value, a string, or a slot of one
 * node with an icon name in a prop, whatever the props of the setter. The
 * names of Element Plus are common words (`Search`) and its icons wrapped:
 * with a `wrapper` in the form, the value has to be of that form, or empty.
 */
export function isIconValue(value: unknown, form: IconForm = {}): boolean {
  if (form.wrapper) return readIcon(value, form) !== undefined
  if (value == null || typeof value === 'string') return true
  const node = readNode(value)
  const { 'element-plus': _, ...libraries } = LIBRARIES
  return (
    !!node &&
    Object.values(node.props ?? {}).some(
      (prop) =>
        typeof prop === 'string' &&
        Object.values(libraries).some(({ icons }) => icons.includes(prop)),
    )
  )
}
