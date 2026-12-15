import type { I18nMessages, ProjectUtil } from '@cdlab996/lowcode-protocol'
import { AssetLoader, buildUtils } from '@cdlab996/lowcode-protocol'
import type { AppContext, RootSchema } from './scope'

/** The parts of a project schema an app reads. */
export interface AppSchema {
  componentsMap?: { componentName?: string; [key: string]: unknown }[]
  componentsTree?: RootSchema[]
  utils?: readonly ProjectUtil[]
  constants?: Record<string, unknown>
  i18n?: I18nMessages
}

/** A package of the assets: its global name and the files that load it. */
export interface AppPackage {
  package?: string
  library?: string
  urls?: string | string[] | null
}

/** What a framework gives an app. */
export interface AppAdapter<Component = unknown> {
  /**
   * The components of `map` (component name to its `componentsMap` item, or
   * to a `Component` root), found in the libraries; a `Component` root is
   * made a component by `lowCode`.
   */
  buildComponents(
    libraryMap: Record<string, string>,
    map: Record<string, unknown>,
    lowCode: (schema: unknown) => Component,
  ): Record<string, Component>
  /** A low-code component of what `buildComponents` gives `lowCode`. */
  lowCodeComponent(
    schema: unknown,
    context: () => { components: Record<string, Component>; app: AppContext },
  ): Component
  /** Renders a root into `el`; returns the unmount. */
  mount(
    el: Element,
    props: {
      schema: RootSchema
      components: Record<string, Component>
      app: AppContext
    },
  ): () => void
}

export interface AppOptions {
  schema: AppSchema
  /** The packages to load before the first mount. */
  packages?: readonly AppPackage[]
  /** Default: `zh-CN`. */
  locale?: string
  requestHandlers?: AppContext['requestHandlers']
}

export interface App {
  /** The pages and blocks of the project (its roots but components). */
  readonly pages: RootSchema[]
  /** Loads the packages and renders `page` (a `fileName`, or the first one). */
  mount(el: Element, options?: { page?: string | null }): Promise<void>
  setPage(page: string): void
  setLocale(locale: string): void
  unmount(): void
}

/** Roots, not components of the map. */
const ROOT_NAMES = ['Page', 'Block', 'Component']

/**
 * An app of a project schema: it loads the packages, builds the utils and
 * the components, and renders one page in one locale. Routing is the
 * host's: it calls `setPage` from its router.
 */
export function createApp<Component>(
  adapter: AppAdapter<Component>,
  options: AppOptions,
): App {
  const { schema } = options
  const tree = schema.componentsTree ?? []
  const pages = tree.filter((root) => root.componentName !== 'Component')
  let locale = options.locale ?? 'zh-CN'
  let pageName: string | null | undefined
  let el: Element | null = null
  let unmountRoot: (() => void) | null = null
  let built: { components: Record<string, Component>; app: AppContext } | null =
    null

  async function build() {
    const libraryMap: Record<string, string> = {}
    const urls: string[][] = []
    for (const pkg of options.packages ?? []) {
      if (pkg.package && pkg.library) libraryMap[pkg.package] = pkg.library
      if (pkg.urls) urls.push(([] as string[]).concat(pkg.urls))
    }
    await new AssetLoader().load(urls)

    const app: AppContext = {
      utils: buildUtils(libraryMap, schema.utils),
      constants: schema.constants ?? {},
      messages: schema.i18n ?? {},
      locale: () => locale,
      requestHandlers: options.requestHandlers,
    }
    const map: Record<string, unknown> = {}
    for (const item of schema.componentsMap ?? []) {
      const name = item.componentName
      if (name && !ROOT_NAMES.includes(name)) map[name] = item
    }
    for (const root of tree) {
      if (root.componentName === 'Component' && root.fileName) {
        map[root.fileName] = root
      }
    }
    const components: Record<string, Component> = {}
    Object.assign(
      components,
      adapter.buildComponents(libraryMap, map, (component) =>
        adapter.lowCodeComponent(component, () => ({ components, app })),
      ),
    )
    return { components, app }
  }

  function render() {
    if (!el || !built) return
    unmountRoot?.()
    const page =
      pages.find((root) => root.fileName === pageName) ?? pages[0] ?? null
    unmountRoot = page ? adapter.mount(el, { schema: page, ...built }) : null
  }

  return {
    pages,
    async mount(target, { page } = {}) {
      built ??= await build()
      el = target
      pageName = page
      render()
    },
    setPage(page) {
      pageName = page
      render()
    },
    setLocale(next) {
      locale = next
      render()
    },
    unmount() {
      unmountRoot?.()
      unmountRoot = null
      el = null
    },
  }
}
