// Values of the `type` field an injected item may carry, per resource type
const typeMap: Record<string, string[]> = {
  vc: ['prototype', 'view'],
  vs: ['setter'],
  vp: ['plugin'],
  ve: ['pane'],
  vu: ['utils'],
  plugin: ['designerPlugin'],
  component: ['meta', 'view'],
}

const SCOPE_PREFIX = '@cdlab996/lowcode-'

// Name prefix of an injected resource of the given type, e.g. `@cdlab996/lowcode-plugin-`
export function resourcePrefix(type: string): string {
  return `${SCOPE_PREFIX}${type}-`
}

// Whether an inject list item (URL string or `{ type, url }` object) is of the resource type
export function matchesInjectUrl(item: any, resourceType?: string): boolean {
  if (!resourceType) {
    return true
  }
  if (typeof item === 'string') {
    return item.indexOf(`name=${resourcePrefix(resourceType)}`) >= 0
  }
  if (item.type) {
    return typeMap[resourceType].indexOf(item.type) >= 0
  }
  return false
}

// Whether a resource registered by an injected script is of the given type
export function matchesInjectedResource(
  item: { name?: string; type?: string },
  type?: string,
): boolean {
  if (!type) {
    return true
  }
  if (item.type) {
    return typeMap[type].indexOf(item.type) >= 0
  }
  if (item.name) {
    return item.name.startsWith(resourcePrefix(type))
  }
  return true
}
