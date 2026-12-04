import {
  createLocalProjectStorage,
  DEFAULT_LOCALE,
  findPage,
  LOCALES,
  renderPreviewNav,
} from '@cdlab996/lowcode-plugin-project/runtime'
import type * as LowcodeVue from '@cdlab996/lowcode-vue3'
import { runtime, vueVersion } from './version'

function loadScript(src: string) {
  return new Promise<void>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = src
    script.onload = () => resolve()
    script.onerror = () => reject(new Error(`failed to load ${src}`))
    document.head.appendChild(script)
  })
}

void (async () => {
  await loadScript(runtime.vue)
  await loadScript(runtime.renderer)
  const {
    AssetLoader,
    buildComponents,
    getAdapter,
    lowCodeComponent,
    Renderer,
  } = (window as unknown as { LCVueRenderer: typeof LowcodeVue }).LCVueRenderer

  const saved = await createLocalProjectStorage(
    window.localStorage,
    vueVersion === 2 ? 'vue2' : 'vue3',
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

  const built: Record<string, unknown> = {}
  Object.assign(
    built,
    buildComponents(libraryMap, components as never, (schema) =>
      lowCodeComponent(schema, () => ({ components: built })),
    ),
  )

  getAdapter().mount(
    Renderer,
    {
      class: 'lowcode-preview',
      schema: page,
      components: built,
      locale,
      messages,
    },
    document.getElementById('lce-container')!,
  )
})()
