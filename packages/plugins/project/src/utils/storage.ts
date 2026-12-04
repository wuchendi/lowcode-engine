import type {
  IPublicTypePackage,
  IPublicTypeProjectSchema,
} from '@cdlab996/lowcode-types'

/** The renderer a project is designed for; projects of two runtimes differ. */
export type ProjectRuntime = 'react' | 'vue2' | 'vue3'

/** Name of a runtime in messages. */
export const RUNTIME_LABELS: Record<ProjectRuntime, string> = {
  react: 'React',
  vue2: 'Vue 2.7',
  vue3: 'Vue 3',
}

/** What the designer saves: the project schema and the packages it uses. */
export interface ProjectRecord {
  schema: IPublicTypeProjectSchema
  packages: IPublicTypePackage[]
  /** `assets.json` URLs of the materials added to the project. */
  materials?: string[]
}

const isStringList = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === 'string')

/**
 * Where the designer keeps the project of one runtime. The designer and the
 * preview use the localStorage one; a backend implements the same methods.
 */
export interface ProjectStorage {
  load(): Promise<ProjectRecord | undefined>
  save(record: ProjectRecord): Promise<void>
  /** Forgets the saved project (the designer then starts from the sample). */
  clear(): Promise<void>
}

type KeyValueStorage = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>

/** The project in `storage` (localStorage), under keys per runtime. */
export function createLocalProjectStorage(
  storage: KeyValueStorage,
  runtime: ProjectRuntime,
): ProjectStorage {
  const schemaKey = `projectSchema:${runtime}`
  const packagesKey = `packages:${runtime}`
  const materialsKey = `materials:${runtime}`
  return {
    async load() {
      const schema = storage.getItem(schemaKey)
      if (!schema) return undefined
      const materials = storage.getItem(materialsKey)
      return {
        schema: JSON.parse(schema),
        packages: JSON.parse(storage.getItem(packagesKey) ?? '[]'),
        ...(materials ? { materials: JSON.parse(materials) } : {}),
      }
    },
    async save(record) {
      storage.setItem(schemaKey, JSON.stringify(record.schema))
      storage.setItem(packagesKey, JSON.stringify(record.packages))
      if (record.materials?.length) {
        storage.setItem(materialsKey, JSON.stringify(record.materials))
      } else {
        storage.removeItem(materialsKey)
      }
    },
    async clear() {
      storage.removeItem(schemaKey)
      storage.removeItem(packagesKey)
      storage.removeItem(materialsKey)
    },
  }
}

const FORMAT = 'lowcode-engine-project'
const VERSION = 1

/** Why a project file cannot be imported. */
export class ProjectFileError extends Error {
  constructor(
    readonly reason: 'invalid' | 'otherRuntime',
    /** The runtime of the file, for `otherRuntime`. */
    readonly runtime?: string,
  ) {
    super(
      reason === 'otherRuntime'
        ? `The project is for ${runtime}`
        : 'Not a project file',
    )
    this.name = 'ProjectFileError'
  }
}

/** The project file (JSON) of a project of `runtime`. */
export function serializeProject(
  record: ProjectRecord,
  runtime: ProjectRuntime,
) {
  return JSON.stringify(
    { format: FORMAT, version: VERSION, runtime, ...record },
    null,
    2,
  )
}

/** The project of a file written by `serializeProject` for `runtime`. */
export function parseProjectFile(
  text: string,
  runtime: ProjectRuntime,
): ProjectRecord {
  let file: Record<string, unknown>
  try {
    file = JSON.parse(text)
  } catch {
    throw new ProjectFileError('invalid')
  }
  const schema = file?.schema as IPublicTypeProjectSchema | undefined
  if (
    file?.format !== FORMAT ||
    file.version !== VERSION ||
    !Array.isArray(schema?.componentsTree) ||
    !Array.isArray(file.packages) ||
    (file.materials !== undefined && !isStringList(file.materials))
  ) {
    throw new ProjectFileError('invalid')
  }
  if (file.runtime !== runtime) {
    throw new ProjectFileError('otherRuntime', String(file.runtime))
  }
  return {
    schema,
    packages: file.packages as IPublicTypePackage[],
    ...(file.materials ? { materials: file.materials as string[] } : {}),
  }
}
