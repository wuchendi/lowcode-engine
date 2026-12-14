import type {
  IPublicTypeCompositeValue,
  IPublicTypeNodeData,
  IPublicTypeNodeSchema,
  IPublicTypeRootSchema,
} from '@cdlab996/lowcode-types'
import { isJSSlot, isNodeSchema } from '@cdlab996/lowcode-utils'
import type { IDocumentModel } from './document-model'
import type { INode } from './node/node'
import type { IProp } from './node/props/prop'
import { getConvertedExtraKey } from './node/props/props'

/**
 * Deep equality of serialized data, as their JSON would compare: a key with
 * an undefined value counts as missing. Shared objects are not walked.
 */
export function same(a: unknown, b: unknown): boolean {
  if (a === b) return true
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false
  if (Array.isArray(a) !== Array.isArray(b)) return false
  if (Array.isArray(a)) {
    const list = b as unknown[]
    return a.length === list.length && a.every((v, i) => same(v, list[i]))
  }
  const x = a as Record<string, unknown>
  const y = b as Record<string, unknown>
  for (const k in x) {
    if (x[k] !== undefined && !same(x[k], y[k])) return false
  }
  for (const k in y) {
    if (y[k] !== undefined && x[k] === undefined) return false
  }
  return true
}

/** A target children list: kept nodes, and schemas to create */
interface ListPlan {
  children: INode['children'] & {}
  entries: (INode | IPublicTypeNodeData)[]
}

class Fallback extends Error {}

const OWN_KEYS = new Set(['componentName', 'id', 'children', 'props'])

function ids(data: unknown, out: string[]) {
  if (!data || typeof data !== 'object') return
  if (Array.isArray(data)) {
    data.forEach((d) => ids(d, out))
    return
  }
  const { id } = data as { id?: unknown }
  if (typeof id === 'string' && (isNodeSchema(data) || isJSSlot(data))) {
    out.push(id)
  }
  Object.values(data).forEach((v) => ids(v, out))
}

/**
 * Brings the document from its current snapshots to the target, keeping
 * every node whose id and component stay. Returns false when the target
 * cannot be reached that way; the document is then left untouched.
 */
export function applySnapshot(
  doc: IDocumentModel,
  target: IPublicTypeRootSchema,
): boolean {
  const root = doc.rootNode
  if (
    !root ||
    root.id !== target.id ||
    root.componentName !== target.componentName
  ) {
    return false
  }

  const lists: ListPlan[] = []
  const updates: (() => void)[] = []
  const kept = new Set<INode>()

  const diffList = (owner: INode, cur: unknown, next: unknown) => {
    if (cur === next) return
    const curList = (cur ?? []) as IPublicTypeNodeSchema[]
    const nextList = (next ?? []) as IPublicTypeNodeData[]
    const entries = nextList.map((item) => {
      const id = isNodeSchema(item) ? item.id : undefined
      const node = id ? doc.getNode(id) : null
      if (!node) return item
      if (
        node.componentName !== (item as IPublicTypeNodeSchema).componentName
      ) {
        throw new Fallback()
      }
      kept.add(node)
      diffNode(node, node.snapshot, item as IPublicTypeNodeSchema)
      return node
    })
    const reordered =
      curList.length !== entries.length ||
      entries.some((e, i) => !isNode(e) || e.id !== curList[i]?.id)
    if (reordered) {
      lists.push({ children: owner.children!, entries })
    }
  }

  const diffNode = (
    node: INode,
    cur: IPublicTypeNodeSchema,
    next: IPublicTypeNodeSchema,
  ) => {
    if (cur === next) return
    if (node.isLeaf()) {
      if (!same(cur.children, next.children))
        updates.push(() => node.import(next))
      return
    }

    const curProps = cur.props as Record<string, any> | undefined
    const nextProps = next.props as Record<string, any> | undefined
    if (Array.isArray(curProps) || Array.isArray(nextProps)) {
      if (!same(curProps, nextProps)) throw new Fallback()
    } else {
      const keys = new Set([
        ...Object.keys(curProps ?? {}),
        ...Object.keys(nextProps ?? {}),
      ])
      for (const key of keys) {
        diffProp(node, key, curProps?.[key], nextProps?.[key])
      }
    }

    const extras = new Set([...Object.keys(cur), ...Object.keys(next)])
    for (const key of extras) {
      if (OWN_KEYS.has(key)) continue
      const value = (next as any)[key]
      if (!same((cur as any)[key], value)) {
        updates.push(() => setProp(node, getConvertedExtraKey(key), value))
      }
    }

    diffList(node, cur.children, next.children)
  }

  const diffProp = (node: INode, key: string, cur: any, next: any) => {
    if (same(cur, next)) return
    const slotNode = findProp(node, key)?.slotNode
    if (
      isJSSlot(cur) &&
      isJSSlot(next) &&
      slotNode &&
      slotNode.id === (next as any).id &&
      same({ ...cur, value: null }, { ...next, value: null })
    ) {
      diffList(slotNode, cur.value, next.value)
      return
    }
    updates.push(() => setProp(node, key, next))
  }

  try {
    diffNode(root, root.snapshot, target)
  } catch (e) {
    if (e instanceof Fallback) return false
    throw e
  }

  // New nodes are created from their schemas: their ids must be free once
  // the dropped nodes are purged
  const dropped = new Set<INode>()
  for (const { children } of lists) {
    children.forEach((child) => {
      if (!kept.has(child)) dropped.add(child)
    })
  }
  const created: string[] = []
  for (const { entries } of lists) {
    entries.forEach((e) => isNode(e) || ids(e, created))
  }
  for (const id of created) {
    const node = doc.getNode(id)
    if (node && !isPurged(node, dropped, kept)) return false
  }

  // Kept nodes leave their old parents first, so purging those spares them
  for (const { children, entries } of lists) {
    for (const e of entries) {
      if (isNode(e) && e.parent && e.parent !== children.owner) {
        e.internalSetParent(null)
      }
    }
  }
  dropped.forEach((node) => {
    node.remove(false, true, { suppressRemoveEvent: true })
  })
  for (const { children, entries } of lists) {
    children.internalSetChildren(
      entries.map((e) => (isNode(e) ? e : doc.createNode(e))),
    )
  }
  updates.forEach((update) => update())
  return true
}

function isNode(e: unknown): e is INode {
  return !!(e as INode)?.isNode
}

/** Whether purging the dropped nodes purges the node too */
function isPurged(node: INode, dropped: Set<INode>, kept: Set<INode>) {
  for (let n: INode | null = node; n; n = n.parent) {
    if (kept.has(n)) return false
    if (dropped.has(n)) return true
  }
  return false
}

function findProp(node: INode, key: string) {
  return node.props.filter((p) => p.key === key)[0]
}

function setProp(node: INode, key: string, value: IPublicTypeCompositeValue) {
  if (value === undefined) {
    node.props.deleteKey(key)
  } else {
    let prop: IProp | null | undefined = findProp(node, key)
    if (!prop) {
      // A dotted key would be taken as a path
      if (key.includes('.')) throw new Error(`Cannot restore the prop ${key}`)
      prop = node.props.get(key, true)
    }
    prop?.setValue(value)
  }
}
