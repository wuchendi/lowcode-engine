import {
  createLocalProjectStorage,
  DEFAULT_LOCALE,
  findPage,
  LOCALES,
  renderPreviewNav,
} from '@cdlab996/lowcode-plugin-project/runtime'
import type { ProjectUtil } from '@cdlab996/lowcode-protocol'
import { AssetLoader, buildUtils } from '@cdlab996/lowcode-protocol'
import type * as LowcodeVue from '@cdlab996/lowcode-vue3'
import { runtime, runtimeFiles } from '../runtime'
import { loadScript } from './load-script'

void (async () => {
  await loadScript(runtimeFiles.vue!)
  await loadScript(runtimeFiles.renderer)
  const { buildComponents, getAdapter, lowCodeComponent, Renderer } = (
    window as unknown as { LCVueRenderer: typeof LowcodeVue }
  ).LCVueRenderer

  const saved = await createLocalProjectStorage(
    window.localStorage,
    runtime,
  ).load()
  const packages = saved?.packages ?? []
  const { componentsMap = [], componentsTree = [] } = saved?.schema ?? {}
  const params = new URLSearchParams(window.location.search)
  const pages = componentsTree.filter(
    (root) => root.componentName !== 'Component',
  )
  const page = findPage(pages, params.get('page'))
  // The project messages in the locale of the canvas (`?locale=`)
  const messages = (saved?.schema?.i18n ?? {}) as Record<
    string,
    Record<string, string>
  >
  const locale = params.get('locale') ?? DEFAULT_LOCALE
  const locales = LOCALES.filter(({ value }) => value in messages)
  renderPreviewNav(pages, page, locales, locale, params)

  const components: Record<string, unknown> = {}
  for (const item of componentsMap) {
    const name = item.componentName
    if (!name) continue
    // Entries without a package: native tags render as such
    const hasPackage = !!(item as { package?: string }).package
    components[name] =
      hasPackage || !/^[a-z][a-z0-9-]*$/.test(name)
        ? item
        : { componentName: name, package: name }
  }
  // Low-code components: the Component roots of the project
  for (const root of componentsTree) {
    if (root.componentName === 'Component' && root.fileName) {
      components[root.fileName] = root
    }
  }
  const libraryMap: Record<string, string> = {}
  const urls: string[][] = []
  for (const pkg of packages) {
    if (pkg.package && pkg.library) libraryMap[pkg.package] = pkg.library
    if (pkg.urls) urls.push(([] as string[]).concat(pkg.urls as string))
  }
  await new AssetLoader().load(urls)

  // The utils and constants of the project (`this.utils`, `this.constants`)
  const scope = {
    utils: buildUtils(
      libraryMap,
      saved?.schema?.utils as ProjectUtil[] | undefined,
    ),
    constants: saved?.schema?.constants ?? {},
  }
  const built: Record<string, unknown> = {}
  Object.assign(
    built,
    buildComponents(libraryMap, components as never, (schema) =>
      lowCodeComponent(schema, () => ({ components: built, scope })),
    ),
  )

  getAdapter().mount(
    Renderer,
    {
      class: 'lowcode-preview',
      schema: page,
      components: built,
      scope,
      locale,
      messages,
    },
    document.getElementById('lce-container')!,
  )
})()
