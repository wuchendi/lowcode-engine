import { parseModule, walk } from './expression'
import type { CodegenManifest, MaterialPackage } from './types'
import { pascalCase } from './value'

export interface ComponentsMapItem {
  componentName: string
  package?: string
  exportName?: string
  subName?: string
}

/** How a page reaches a component. */
export interface ResolvedComponent {
  /** Tag in the template. */
  tag: string
  /** Import of the component (none for native tags). */
  importFrom?: { source: string; imported: string; local: string }
  /** `const <tag> = <local>.<sub>` for sub-components. */
  sub?: string
  /** Library whose styles and version the project needs. */
  library?: string
}

interface ComponentNode {
  componentName: string
  props?: Record<string, unknown>
}

const NATIVE_TAG = /^[a-z][a-z0-9-]*$/

/** `@scope/ui/button` -> `@scope/ui`. */
const libraryOf = (source: string) =>
  source
    .split('/')
    .slice(0, source.startsWith('@') ? 2 : 1)
    .join('/')

/** Names the generated file of a root uses: its source code's and its methods'. */
export function identifiersOf(root: {
  methods?: Record<string, unknown>
  meta?: { originCode?: unknown }
}): Set<string> {
  // The React code imports `Fragment`
  const names = new Set(['Fragment', ...Object.keys(root.methods ?? {})])
  const code = root.meta?.originCode
  if (typeof code === 'string') {
    try {
      walk(parseModule(code), (node) => {
        if (node.type === 'Identifier') names.add(node.name)
      })
    } catch {
      // Reported where the code is generated
    }
  }
  return names
}

/** Resolves the components of one generated file. */
export class ComponentResolver {
  private readonly manifests = new Map<string, CodegenManifest>()
  /** Components a prop names (see `named`), by tag. */
  private readonly namedComponents = new Map<string, ResolvedComponent>()

  constructor(
    packages: MaterialPackage[],
    private readonly componentsMap: ComponentsMapItem[],
    /** File names of the Block / Component roots: component name -> file path. */
    private readonly localComponents: Map<string, string>,
    /** Names the file uses for something else (see `identifiersOf`). */
    private readonly identifiers: Set<string> = new Set(),
  ) {
    for (const pkg of packages) {
      if (pkg.codegen) this.manifests.set(pkg.package, pkg.codegen)
    }
  }

  /** Manifest of a material package. */
  manifest(pkg: string) {
    return this.manifests.get(pkg)
  }

  /** A componentsMap entry from the manifest exporting the component. */
  private fromManifests(componentName: string): ComponentsMapItem | undefined {
    const [exportName, ...sub] = componentName.split('.')
    for (const [pkg, manifest] of this.manifests) {
      if (manifest.exports[exportName]) {
        return {
          componentName,
          package: pkg,
          exportName,
          subName: sub.length ? sub.join('.') : undefined,
        }
      }
    }
  }

  /** The componentsMap entry of a component and its source in a library. */
  private find(componentName: string) {
    const mapped = this.componentsMap.find(
      (c) => c.componentName === componentName,
    )
    // Exported schemas list components without a package (native tags too)
    const item =
      (mapped?.package ? mapped : undefined) ??
      this.fromManifests(componentName)
    if (!item) return
    const manifest = item.package ? this.manifests.get(item.package) : undefined
    const exportName = item.exportName ?? componentName.split('.')[0]
    return {
      item,
      manifest,
      exportName,
      source: manifest?.exports[exportName],
    }
  }

  /**
   * The node to generate for `node`. A component standing for the library
   * exports a prop names (`<Icon type="Star" />`) becomes that export
   * (`<Star />`); without one, a `warning` and nothing to generate.
   */
  named<T extends ComponentNode>(
    node: T,
  ): { node: T; warning?: undefined } | { node?: undefined; warning: string } {
    if (this.localComponents.has(node.componentName)) return { node }
    const source = this.find(node.componentName)?.source
    if (!source || !('exportNames' in source)) return { node }
    const { [source.exportProp]: name, ...props } = node.props ?? {}
    if (typeof name !== 'string' || !name) {
      return {
        warning: `${node.componentName} is not exported: its "${source.exportProp}" must be a string, the name of an export of ${source.package}`,
      }
    }
    if (!source.exportNames.includes(name)) {
      return {
        warning: `${node.componentName} is not exported: "${name}" is not an export of ${source.package}`,
      }
    }
    return {
      node: {
        ...node,
        componentName: this.namedTag(source.package, name),
        props,
      },
    }
  }

  /**
   * Tag of a library export a prop names: its name, or `Lc<Name>` (numbered)
   * when the file has another component or identifier of that name.
   */
  private namedTag(source: string, imported: string) {
    const name = pascalCase(imported)
    for (let n = 0; ; n++) {
      const tag = n ? `Lc${name}${n > 1 ? n : ''}` : name
      const known = this.namedComponents.get(tag)
      const from = known?.importFrom ?? this.resolve(tag)?.importFrom
      const other =
        from && (from.source !== source || from.imported !== imported)
      const local = [...this.localComponents.keys()].some(
        (component) => pascalCase(component) === tag,
      )
      if (other || local || this.identifiers.has(tag)) continue
      this.namedComponents.set(tag, {
        tag,
        importFrom: { source, imported, local: tag },
        library: libraryOf(source),
      })
      return tag
    }
  }

  /** `null` when the component cannot be imported. */
  resolve(componentName: string): ResolvedComponent | null {
    const named = this.namedComponents.get(componentName)
    if (named) return named
    const local = this.localComponents.get(componentName)
    if (local) {
      const tag = pascalCase(componentName)
      return {
        tag,
        importFrom: { source: local, imported: 'default', local: tag },
      }
    }
    const found = this.find(componentName)
    if (!found) {
      return NATIVE_TAG.test(componentName) ? { tag: componentName } : null
    }
    const { item, manifest, exportName, source } = found
    // `named` turns the nodes of a named export into their library component
    if (!source || 'exportNames' in source) return null
    const tag = pascalCase(componentName)
    const library = libraryOf(source.package)
    // A sub-component of the manifest (`Select.Option`) reads its library
    // component, imported under the material name of that component
    if (source.subName) {
      const parent = Object.entries(manifest?.exports ?? {}).find(
        ([, s]) =>
          !('exportNames' in s) &&
          s.package === source.package &&
          s.exportName === source.exportName &&
          !s.subName,
      )?.[0]
      const localName = parent ?? pascalCase(source.exportName)
      return {
        tag,
        importFrom: {
          source: source.package,
          imported: source.exportName,
          local: localName,
        },
        sub: `${localName}.${source.subName}`,
        library,
      }
    }
    const sub = item.subName
    const localName = sub ? pascalCase(exportName) : tag
    return {
      tag,
      importFrom: {
        source: source.package,
        imported: source.exportName,
        local: localName,
      },
      sub: sub ? `${localName}.${sub}` : undefined,
      library,
    }
  }
}

/**
 * Versions (from the manifests) and style imports of the libraries the
 * generated components come from.
 */
export function libraryDependencies(
  packages: MaterialPackage[],
  libraries: Set<string>,
) {
  const dependencies: Record<string, string> = {}
  const styles: string[] = []
  for (const { codegen } of packages) {
    if (!codegen) continue
    for (const library of libraries) {
      if (codegen.dependencies[library])
        dependencies[library] = codegen.dependencies[library]
    }
    for (const style of codegen.styles) {
      const owner = style.startsWith('@')
        ? style.split('/').slice(0, 2).join('/')
        : style.split('/')[0]
      if (libraries.has(owner) && !styles.includes(style)) styles.push(style)
    }
  }
  return { dependencies, styles }
}
