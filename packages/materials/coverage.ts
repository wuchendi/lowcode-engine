import { createRequire } from 'node:module'
import { resolve } from 'node:path'

/** Why a component of a library has no meta; `missing`: it should have one. */
const CLASSES = [
  'service',
  'deprecated',
  'alias',
  'internal',
  'missing',
] as const

/** Reasons by component path, an `alias` also names the covered component. */
export type Classification = {
  [K in Exclude<(typeof CLASSES)[number], 'alias'>]?: Record<string, string>
} & {
  alias?: Record<string, { of: string; reason: string }>
}

const require = createRequire(import.meta.url)
const { MATERIALS } = require('../../scripts/materials/paths.cjs') as {
  MATERIALS: Record<string, string>
}
const coverage = require('../../scripts/materials/coverage.cjs') as Record<
  string,
  Classification
>

const { NO_PLACEHOLDER } = require('../../scripts/materials/recipes.cjs') as {
  NO_PLACEHOLDER: Record<string, Record<string, string>>
}

/** The library of a material directory, a key of paths.cjs. */
export const libraryOf = (dir: string) =>
  Object.keys(MATERIALS).find((key) => MATERIALS[key] === resolve(dir))

/** The containers of a material without a placeholder, and why. */
export const noPlaceholderOf = (dir: string) =>
  NO_PLACEHOLDER[libraryOf(dir) ?? ''] ?? {}

/** The classification of the library of a material directory. */
export function classificationOf(dir: string): Classification {
  const lib = libraryOf(dir)
  if (!lib || !coverage[lib])
    throw new Error(`No section for ${dir} in scripts/materials/coverage.cjs`)
  return coverage[lib]
}

/** Keys of Vue components and plugins, React element types and directives. */
const COMPONENT_KEYS = [
  'render',
  'setup',
  'template',
  'mixins',
  'props',
  'install',
  '$$typeof',
  'mounted',
  'beforeMount',
]
/** Component-like values: whatever is none is classified `service` or `internal`. */
const isComponent = (name: string, value: any) =>
  // `PRESENTED_IMAGE_SIMPLE` is a constant
  /^[A-Z].*[a-z]/.test(name) &&
  (typeof value === 'function' ||
    (!!value &&
      typeof value === 'object' &&
      value.$$typeof !== Symbol.for('react.context') &&
      COMPONENT_KEYS.some((key) => value[key])))

/**
 * The components of a library and their statics, each under one path
 * (`Upload`, `Upload.Dragger`): the top-level export when it has one.
 */
export function libraryComponents(library: Record<string, any>) {
  const paths = new Map<any, string>()
  let level: [string, any][] = Object.entries(library)
  while (level.length) {
    const found: any[] = []
    for (const [name, value] of level) {
      const key = name.slice(name.lastIndexOf('.') + 1)
      if (!isComponent(key, value) || paths.has(value)) continue
      paths.set(value, name)
      found.push(value)
    }
    level = found.flatMap((value) =>
      Object.entries(value).map(([key, sub]): [string, any] => [
        `${paths.get(value)}.${key}`,
        sub,
      ]),
    )
  }
  return paths
}

/**
 * Differences between the components of a library and the ones covered by
 * metas that the classification does not explain, and stale entries of it.
 */
export function auditCoverage(
  library: Record<string, any>,
  covered: Iterable<any>,
  classification: Classification,
): { component: string; issue: string }[] {
  const issues: { component: string; issue: string }[] = []
  const paths = libraryComponents(library)
  const all = new Set(paths.values())
  const done = new Set([...covered].map((value) => paths.get(value)))
  const classified = new Map<string, string>()
  for (const kind of CLASSES)
    for (const [component, entry] of Object.entries(
      classification[kind] ?? {},
    )) {
      const report = (issue: string) => issues.push({ component, issue })
      if (classified.has(component))
        report(`classified twice: ${classified.get(component)} and ${kind}`)
      classified.set(component, kind)
      if (!(typeof entry === 'string' ? entry : entry.reason))
        report(`classified ${kind} without a reason`)
      if (!all.has(component))
        report(`classified ${kind} but not a component of the library`)
      else if (done.has(component))
        report(`classified ${kind} but covered by a meta`)
      if (typeof entry !== 'string' && !done.has(entry.of))
        report(`alias of ${entry.of}, which no meta covers`)
    }
  for (const component of all)
    if (!done.has(component) && !classified.has(component))
      issues.push({
        component,
        issue:
          'neither covered by a meta nor classified in scripts/materials/coverage.cjs',
      })
  return issues
}
