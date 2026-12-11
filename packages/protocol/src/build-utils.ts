import { isString } from './check'
import { evaluateExpression } from './expression'

/** A util of the project schema (`utils`), as the code generator reads it. */
export interface ProjectUtil {
  name: string
  type: string
  content?: {
    type?: string
    value?: unknown
    package?: string
    exportName?: string
    subName?: string
    destructuring?: boolean
  }
}

/**
 * The project utils by name. An `npm` util is the `exportName` (default: its
 * name) of the package's library, or the library itself when
 * `destructuring` is `false`, then its `subName` path; a `JSFunction` or
 * `JSExpression` content is evaluated.
 */
export function buildUtils(
  libraryMap: Record<string, string>,
  utils: readonly ProjectUtil[] | undefined,
): Record<string, unknown> {
  const result: Record<string, unknown> = {}
  if (!Array.isArray(utils)) return result
  for (const util of utils) {
    const content = util?.content
    if (!util?.name || !content || typeof content !== 'object') continue
    if (util.type === 'npm' || util.type === 'tnpm') {
      const global = content.package && libraryMap[content.package]
      let value = global
        ? (window as unknown as Record<string, unknown>)[global]
        : undefined
      if (value && content.destructuring !== false) {
        value = (value as Record<string, unknown>)[
          content.exportName ?? util.name
        ]
      }
      for (const key of content.subName?.split('.') ?? []) {
        value = (value as Record<string, unknown> | undefined)?.[key]
      }
      if (value !== undefined) result[util.name] = value
    } else if (
      (content.type === 'JSFunction' || content.type === 'JSExpression') &&
      isString(content.value)
    ) {
      result[util.name] = evaluateExpression(content.value)
    }
  }
  return result
}
