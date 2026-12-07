import { createRequire } from 'node:module'

const { CONTAINERS, NOT_CONTAINERS } = createRequire(import.meta.url)(
  '../../scripts/materials/containers.cjs',
) as {
  /** Component names by class, by library (a key of paths.cjs). */
  CONTAINERS: Record<string, Record<string, string[]>>
  /** The classes of the components that take no children. */
  NOT_CONTAINERS: string[]
}

/** The container classification of a library. */
export const containersOf = (lib: string | undefined) => {
  if (!lib || !CONTAINERS[lib])
    throw new Error(`No section for ${lib} in scripts/materials/containers.cjs`)
  return CONTAINERS[lib]
}

/**
 * Differences between the components of a material (whether their meta makes
 * them containers) and the classification, and stale entries of it.
 */
export function auditContainers(
  components: Map<string, boolean>,
  classes: Record<string, string[]>,
): { component: string; issue: string }[] {
  const issues: { component: string; issue: string }[] = []
  const classified = new Map<string, string>()
  for (const [kind, names] of Object.entries(classes)) {
    const known = kind === 'container' || NOT_CONTAINERS.includes(kind)
    for (const component of names) {
      const report = (issue: string) => issues.push({ component, issue })
      if (!known) report(`unknown class ${kind}`)
      if (classified.has(component))
        report(`classified twice: ${classified.get(component)} and ${kind}`)
      classified.set(component, kind)
      if (!components.has(component))
        report(`classified ${kind} without a meta`)
    }
  }
  for (const [component, isContainer] of components) {
    const kind = classified.get(component)
    if (!kind)
      issues.push({
        component,
        issue:
          'neither a container nor not one in scripts/materials/containers.cjs',
      })
    else if (isContainer !== (kind === 'container'))
      issues.push({
        component,
        issue: `${isContainer ? 'a' : 'no'} container but classified ${kind}`,
      })
  }
  return issues
}
