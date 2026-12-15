import type {
  IPublicModelDocumentModel,
  IPublicTypeNodeSchema,
  IPublicTypeRootSchema,
} from '@cdlab996/lowcode-types'
import { IPublicEnumTransformStage } from '@cdlab996/lowcode-types'
import type { ProjectApis } from '../options'
import { withoutIds } from './blocks'

/** The page code a preset block brings. */
export interface BlockCode {
  /**
   * Source of an object literal: the initial value of the block's one state
   * entry, called like the block (React: `state.<name>` of the page, Vue:
   * `const <name> = reactive({ ... })`).
   */
  state: string
  /**
   * Sources of function declarations, their names starting with the block's.
   * React: written against `state` and `setState`.
   */
  functions: string[]
}

/** A block of the designer, offered next to the user's own. */
export interface PresetBlock {
  id: string
  title: { 'zh-CN': string; 'en-US': string }
  /** What an insertion is called, numbered when the page uses the name. */
  name: string
  /** The nodes and the code of one insertion, under its name. */
  build(name: string): { schema: IPublicTypeNodeSchema; code?: BlockCode }
}

export interface BlocksOptions {
  /** The component library of the presets, named in the pane. */
  library: string
  presets: PresetBlock[]
  /**
   * The page with the code of a block added to its own; throws an `Error`
   * with a message for the user when its source cannot be extended.
   */
  insertCode(
    engine: ProjectApis,
    root: IPublicTypeRootSchema,
    name: string,
    code: BlockCode,
  ): IPublicTypeRootSchema
  /** Code of the page that is being edited and not saved yet. */
  unsavedCode?(engine: ProjectApis): string | undefined
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === 'object'

/** The code of a schema: expressions, functions, loop arguments and refs. */
function codeOf(value: unknown, found: string[] = []): string[] {
  if (Array.isArray(value)) {
    for (const item of value) codeOf(item, found)
  } else if (isObject(value)) {
    if (
      (value.type === 'JSExpression' || value.type === 'JSFunction') &&
      typeof value.value === 'string'
    ) {
      found.push(value.value)
    }
    for (const [key, child] of Object.entries(value)) {
      if (key === 'ref' && typeof child === 'string') found.push(child)
      else if (key === 'loopArgs' && Array.isArray(child)) {
        found.push(child.join(' '))
      } else codeOf(child, found)
    }
  }
  return found
}

/**
 * `name`, `name2`, `name3`, ...: the first one that no identifier of the page
 * starts with (a number after it makes another name), so that a block can
 * call everything it brings `<name>...`.
 */
export function uniqueName(
  name: string,
  root: IPublicTypeRootSchema,
  unsavedCode = '',
) {
  const dataSources = (root.dataSource?.list ?? []) as { id?: string }[]
  const code = [
    root.meta?.originCode,
    unsavedCode,
    ...Object.keys(root.state ?? {}),
    ...Object.keys(root.methods ?? {}),
    ...dataSources.map((item) => item.id),
    ...codeOf(root),
  ].join('\n')
  const isFree = (name: string) =>
    !new RegExp(
      `(?<![\\p{ID_Continue}$])${name.replace(/\$/g, '\\$&')}(?!\\d)`,
      'u',
    ).test(code)
  let unique = name
  for (let i = 2; !isFree(unique); i++) unique = `${name}${i}`
  return unique
}

export interface PresetInsertion {
  name: string
  code?: BlockCode
  /** The nodes, with an id of their own on the topmost one. */
  schema: IPublicTypeNodeSchema
  /** Writes the block's code into the page: in the history step of its nodes when called right after them. */
  writeCode(): void
}

/**
 * Builds an insertion of a preset into a page. Throws, with nothing changed,
 * when the page's code cannot be extended.
 */
export function preparePreset(
  options: BlocksOptions,
  engine: ProjectApis,
  doc: IPublicModelDocumentModel,
  preset: PresetBlock,
): PresetInsertion | null {
  const root = doc.exportSchema(IPublicEnumTransformStage.Save)
  if (!root) return null
  const name = uniqueName(preset.name, root, options.unsavedCode?.(engine))
  const { schema, code } = preset.build(name)
  const next = code && options.insertCode(engine, root, name, code)
  return {
    name,
    code,
    schema: {
      ...withoutIds(schema),
      id: `node_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`,
    },
    writeCode() {
      if (!next) return
      for (const key of ['state', 'methods', 'lifeCycles', 'meta'] as const) {
        if (next[key]) doc.root?.setExtraPropValue(key, next[key] as never)
        else if (root[key]) doc.root?.getExtraProp(key, false)?.remove()
      }
    },
  }
}
