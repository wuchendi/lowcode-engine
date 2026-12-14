import type {
  BuiltinSimulatorHost,
  DocumentModel,
} from '@cdlab996/lowcode-designer'
import type { Mock } from 'vitest'
import { vi } from 'vitest'

export interface StubDocumentOptions {
  id: string
  fileName: string
  schema?: unknown
}

export interface StubDocument {
  id: string
  fileName: string
  /** The root node, exporting the schema. */
  rootNode: {
    id: string
    export: Mock<() => unknown>
    onPropChange(): () => void
    onChildrenChange(): () => void
  }
  getNode: Mock<(id: string) => unknown>
}

/** A document with the members the simulator reads. */
export function createStubDocument({
  id,
  fileName,
  schema,
}: StubDocumentOptions): StubDocument & DocumentModel {
  const doc: StubDocument = {
    id,
    fileName,
    rootNode: {
      id: 'page',
      export: vi.fn(() => schema ?? { componentName: 'Page', id: 'page' }),
      onPropChange: () => () => {},
      onChildrenChange: () => () => {},
    },
    getNode: vi.fn<(id: string) => unknown>(),
  }
  return doc as StubDocument & DocumentModel
}

export interface StubHostOptions {
  documents?: StubDocument[]
  currentDocument?: StubDocument | null
  locale?: string
}

export function createStubHost(options: StubHostOptions = {}) {
  const effects: Array<() => void> = []
  const host = {
    autoRender: true,
    libraryMap: {} as Record<string, string>,
    locale: options.locale ?? 'zh-CN',
    device: 'default',
    designMode: 'design',
    requestHandlersMap: {},
    designer: { componentsMap: {} as Record<string, object> },
    project: {
      documents: options.documents ?? [],
      currentDocument: options.currentDocument ?? null,
      get: (key: string) => (key === 'config' ? { layout: {} } : undefined),
      setRendererReady: vi.fn<(renderer: unknown) => void>(),
    },
    setInstance: vi.fn<(...args: unknown[]) => void>(),
    connect: vi.fn((_simulator: unknown, fn: () => void) => {
      fn()
      return () => {}
    }),
    effect: vi.fn((fn: () => void) => {
      effects.push(fn)
      fn()
      return () => {
        const i = effects.indexOf(fn)
        if (i > -1) effects.splice(i, 1)
      }
    }),
    runEffects: () => {
      for (const fn of [...effects]) fn()
    },
    componentsConsumer: {
      consume: vi.fn<(fn: (data: never) => void) => void>(),
    },
    injectionConsumer: {
      consume: vi.fn<(fn: (data: never) => void) => void>(),
    },
    // The project messages (`project.i18n`)
    i18nConsumer: {
      consume: vi.fn<(fn: (data: never) => void) => void>(),
    },
  }
  return host as typeof host & BuiltinSimulatorHost
}
