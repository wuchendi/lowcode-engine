import type { IPublicTypeRootSchema } from '@cdlab996/lowcode-types'
import type { FunctionEventParams } from '../components/JsEditor/insert'
import type { ExtraLib } from '../components/JsEditor/types'

/** What the code of a page saves into its root schema. */
export interface SourceResult {
  state: NonNullable<IPublicTypeRootSchema['state']>
  methods: NonNullable<IPublicTypeRootSchema['methods']>
  lifeCycles: NonNullable<IPublicTypeRootSchema['lifeCycles']>
  /** Extra `meta` entries (`undefined` removes one). */
  meta?: Record<string, unknown>
}

/** How a framework's page code maps to the root schema. */
export interface Framework {
  /** Code of a page saved without source (or a new page). */
  initialCode(schema: IPublicTypeRootSchema): string
  /** Reads the code; throws an `Error` with a message for the user. */
  transform(
    id: string,
    code: string,
    libraryMap: Record<string, string>,
  ): SourceResult
  /** Adds an event handler created by the designer. */
  insertFunction(code: string, params: FunctionEventParams): string
  /** Declarations of the framework for the editor. */
  loadTypes(): Promise<ExtraLib[]>
  /** Page globals of the framework's packages, by package name. */
  globals: Record<string, string>
}

export type FrameworkName = 'react' | 'vue2' | 'vue3'
