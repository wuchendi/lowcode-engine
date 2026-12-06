import { isJSSlot } from '@cdlab996/lowcode-utils'
import { LIBRARIES } from './libraries'

interface IconNode {
  componentName: string
  props: Record<string, unknown>
}

const isEmpty = (children: unknown) =>
  children == null ||
  children === '' ||
  (Array.isArray(children) && children.length === 0)

/** The node of a slot holding one node without content, as an icon is. */
function readNode(value: unknown): IconNode | undefined {
  if (!isJSSlot(value)) return undefined
  const content: unknown = value.value
  const nodes = Array.isArray(content) ? content : [content]
  const node = nodes[0]
  return nodes.length === 1 &&
    node?.componentName &&
    isEmpty(node.children) &&
    isEmpty(node.props?.children)
    ? { componentName: node.componentName, props: node.props ?? {} }
    : undefined
}

/**
 * The icon name of a value: a string or, with `component`, a slot holding
 * that component. `''` without a value, `undefined` for any other content.
 */
export function readIcon(
  value: unknown,
  component: string | undefined,
  nameProp: string,
): string | undefined {
  if (value == null || value === '') return ''
  if (!component) return typeof value === 'string' ? value : undefined
  const node = readNode(value)
  const name = node?.componentName === component && node.props[nameProp]
  return typeof name === 'string' ? name : undefined
}

/** The value of an icon, as `readIcon` reads it. */
export function writeIcon(
  name: string,
  component: string | undefined,
  nameProp: string,
) {
  if (!component) return name
  return {
    type: 'JSSlot',
    value: [{ componentName: component, props: { [nameProp]: name } }],
  }
}

/**
 * Whether the icon setter edits a value, whatever its props: no value, a
 * string, or a slot of one node with an icon name in a prop.
 */
export function isIconValue(value: unknown): boolean {
  if (value == null || typeof value === 'string') return true
  const node = readNode(value)
  return (
    !!node &&
    Object.values(node.props).some(
      (prop) =>
        typeof prop === 'string' &&
        Object.values(LIBRARIES).some(({ icons }) => icons.includes(prop)),
    )
  )
}
