import {
  createLocalProjectStorage,
  DEFAULT_LOCALE,
  findPage,
  LOCALES,
  renderPreviewNav,
} from '@cdlab996/lowcode-plugin-project/runtime'
import type {
  IPublicTypeAssetsJson,
  IPublicTypeProjectSchema,
} from '@cdlab996/lowcode-types'
import { AssetLoader, buildComponents } from '@cdlab996/lowcode-utils'
import type { ComponentType } from 'react'
import { createElement } from 'react'
import { createRoot } from 'react-dom/client'
import assets from '../assets/assets-react.json'
import sampleMessages from '../assets/i18n-react.json'
import home from '../assets/schema-react.json'
import about from '../assets/schema-react-about.json'

declare global {
  interface Window {
    AliLowCodeReactRenderer: { default: ComponentType<any> }
  }
}

const ROOT_NAMES = ['Page', 'Block', 'Component']

/** The components of the sample pages (a saved project has its own map). */
const SAMPLE_COMPONENTS = [
  'Button',
  'Typography.Text',
  'Typography.Title',
  'Typography.Paragraph',
].map((name) => ({
  componentName: name,
  package: '@cdlab996/lowcode-materials-antd',
  exportName: name.split('.')[0],
  subName: name.split('.')[1],
  destructuring: true,
}))

/**
 * Renders the page of `?page=` (the first one by default) of the saved
 * project, or of the sample, in the locale of `?locale=`.
 */
void (async () => {
  const saved = await createLocalProjectStorage(
    window.localStorage,
    'react',
  ).load()
  const schema: Partial<IPublicTypeProjectSchema> = saved?.schema ?? {
    componentsTree: [home, about] as never,
    componentsMap: SAMPLE_COMPONENTS as never,
    i18n: sampleMessages,
  }
  const packages =
    saved?.packages ?? (assets as unknown as IPublicTypeAssetsJson).packages
  const libraryMap: Record<string, string> = {}
  const urls: string[] = []
  for (const pkg of packages ?? []) {
    if (pkg.package && pkg.library) libraryMap[pkg.package] = pkg.library
    // The page already loads React and lodash
    if (pkg.urls && pkg.package !== 'lodash') {
      urls.push(...([] as string[]).concat(pkg.urls as string))
    }
  }
  await new AssetLoader().load(urls)

  const { componentsTree = [], componentsMap = [] } = schema
  const params = new URLSearchParams(window.location.search)
  const pages = componentsTree.filter(
    (root) => root.componentName !== 'Component',
  )
  const page = findPage(pages, params.get('page'))
  const messages = (schema.i18n ?? {}) as Record<string, Record<string, string>>
  const locale = params.get('locale') ?? DEFAULT_LOCALE
  const locales = LOCALES.filter(({ value }) => value in messages)
  renderPreviewNav(pages, page, locales, locale, params)

  const Renderer = window.AliLowCodeReactRenderer.default
  const map: Record<string, unknown> = {}
  for (const item of componentsMap) {
    // The map also lists the root names (Page, Component)
    if (item.componentName && !ROOT_NAMES.includes(item.componentName)) {
      map[item.componentName] = item
    }
  }
  // Low-code components: the Component roots of the project
  for (const root of componentsTree) {
    if (root.componentName === 'Component' && root.fileName) {
      map[root.fileName] = root
    }
  }
  const components: Record<string, unknown> = {}
  Object.assign(
    components,
    buildComponents(libraryMap, map as never, (component) => {
      // The renderer needs `props`, which an export leaves out when empty
      const root = { props: {}, ...component.componentsTree[0] }
      const LowCodeComponent = (props: Record<string, unknown>) =>
        createElement(Renderer, {
          ...props,
          schema: root,
          components,
          locale,
          messages,
        })
      return LowCodeComponent as never
    }),
  )
  createRoot(document.getElementById('lce-container')!).render(
    createElement(Renderer, { schema: page, components, locale, messages }),
  )
})()
