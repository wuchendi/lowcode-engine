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
