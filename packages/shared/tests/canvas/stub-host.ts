import { effect, shallowReactive, stop } from '@vue/reactivity'
import { vi } from 'vitest'
import type {
  CanvasDocument,
  CanvasHost,
  CanvasNode,
  CanvasState,
} from '../../src/canvas'

export interface StubSchema {
  id: string
  componentName: string
  children?: unknown
  [key: string]: unknown
}

/** What `getNode` adds to a node of the schema. */
export type StubNodeFlags = Partial<
  Pick<CanvasNode, 'isContainer' | 'isLocked' | 'noPlaceholder'>
>

export interface StubDocumentOptions {
  id: string
  fileName: string
  schema?: StubSchema
  flags?: Record<string, StubNodeFlags>
}

export interface StubDocument extends CanvasDocument {
  /** Assigned, it changes as an undo does: the nodes tell nobody. */
  schema: StubSchema
  /** Changes the schema, and the nodes tell their listeners. */
  update(schema: StubSchema): void
}

function find(schema: unknown, id: string): StubSchema | null {
  if (Array.isArray(schema)) {
    for (const item of schema) {
      const found = find(item, id)
      if (found) return found
    }
    return null
  }
  if (typeof schema !== 'object' || !schema) return null
  const node = schema as StubSchema
  return node.id === id ? node : find(node.children, id)
}

/** A document over a schema; like the designer's, it has one node per id. */
export function createStubDocument({
  id,
  fileName,
  schema = { componentName: 'Page', id: 'page' },
  flags = {},
}: StubDocumentOptions): StubDocument {
  const listeners = new Set<() => void>()
  const listen = (listener: () => void) => {
    listeners.add(listener)
    return () => void listeners.delete(listener)
  }
  const nodes = new Map<string, CanvasNode>()
  const document: StubDocument = {
    id,
    fileName,
    schema,
    get root() {
      return document.getNode(document.schema.id)
    },
    getNode(nodeId) {
      if (!find(document.schema, nodeId)) return null
      let node = nodes.get(nodeId)
      if (!node) {
        node = {
          id: nodeId,
          isContainer: false,
          isLocked: false,
          noPlaceholder: false,
          ...flags[nodeId],
          // A node leaving the page may still be asked
          export: () =>
            find(document.schema, nodeId) ?? { id: nodeId, componentName: '' },
          onPropChange: listen,
          onChildrenChange: listen,
        }
        nodes.set(nodeId, node)
      }
      return node
    },
    update(next) {
      document.schema = next
      for (const listener of [...listeners]) listener()
    },
  }
  return document
}

type Mutable<T> = { -readonly [K in keyof T]: T[K] }

/** A designer for a canvas: assign to its `state` to change it. */
export function createStubHost(initial: Partial<CanvasState> = {}) {
  const host = {
    state: shallowReactive<Mutable<CanvasState>>({
      documents: [],
      currentDocument: null,
      designMode: 'design',
      device: 'default',
      locale: 'zh-CN',
      designerLocale: 'zh-CN',
      layout: undefined,
      libraryMap: {},
      componentsMap: {},
      messages: {},
      appHelper: undefined,
      utils: undefined,
      constants: undefined,
      requestHandlers: undefined,
      ...initial,
    }),
    effect: vi.fn((fn: () => void) => {
      const runner = effect(fn)
      return () => stop(runner)
    }),
    openDocument: vi.fn<CanvasHost['openDocument']>(),
    setInstances: vi.fn<CanvasHost['setInstances']>(),
    connect: vi.fn<CanvasHost['connect']>((create) => void create(host)),
  }
  return host
}
