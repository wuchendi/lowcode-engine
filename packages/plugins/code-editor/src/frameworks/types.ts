import type { IPublicTypeRootSchema } from '@cdlab996/lowcode-types'
import type { ExtraLib } from '../components/JsEditor/types'

/** An event handler the designer adds to the page code. */
export interface FunctionEventParams {
  functionName: string
  /** Function source, as method shorthand (`name(args) {}`). */
  template?: string
}

/** What the code of a page saves into its root schema. */
export interface SourceResult {
  state: NonNullable<IPublicTypeRootSchema['state']>
  methods: NonNullable<IPublicTypeRootSchema['methods']>
  lifeCycles: NonNullable<IPublicTypeRootSchema['lifeCycles']>
  /** Computed values and watchers (Vue). */
  computed?: NonNullable<IPublicTypeRootSchema['computed']>
  watch?: NonNullable<IPublicTypeRootSchema['watch']>
  /** Extra `meta` entries (`undefined` removes one). */
  meta?: Record<string, unknown>
}

/** The page code a block brings, owned by its name. */
export interface BlockCode {
  /** Initial value of the block's one state entry, an object literal. */
  state: string
  /** Function declarations; their names start with the block's name. */
  functions: string[]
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
  /**
   * Adds the code of a block, its state as `name`; the rest of the code stays
   * as it is. Throws an `Error` with a message for the user when the code
   * cannot be extended.
   */
  insertBlock(code: string, name: string, block: BlockCode): string
  /** Declarations of the framework for the editor. */
  loadTypes(): Promise<ExtraLib[]>
  /** Page globals of the framework's packages, by package name. */
  globals: Record<string, string>
}

export type FrameworkName = 'react' | 'vue2' | 'vue3'
