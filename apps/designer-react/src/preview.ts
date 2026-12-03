import type { IPublicTypeAssetsJson } from '@cdlab996/lowcode-types'
import { AssetLoader, buildComponents } from '@cdlab996/lowcode-utils'
import { createElement } from 'react'
import { render } from 'react-dom'
import assets from './assets/assets.json'
import sample from './assets/schema.json'
import { loadProject } from './storage'

declare global {
  interface Window {
    AliLowCodeReactRenderer: { default: any }
  }
}

/** The components of the sample page (a saved project has its own map). */
const SAMPLE_COMPONENTS = ['Button', 'Typography.Text'].map((name) => ({
  componentName: name,
  package: '@alifd/next',
  exportName: name.split('.')[0],
  subName: name.split('.')[1],
  destructuring: true,
}))

/** Renders the saved page (or the sample page) with the React renderer. */
void (async () => {
  const { packages } = assets as unknown as IPublicTypeAssetsJson
  const libraryMap: Record<string, string> = {}
  const urls: string[] = []
  for (const pkg of packages ?? []) {
    if (pkg.package && pkg.library) libraryMap[pkg.package] = pkg.library
    // The page already loads React, Fusion, lodash and moment
    if (pkg.package === '@alilc/lowcode-materials')
      urls.push(...(pkg.urls as string[]))
  }
  await new AssetLoader().load(urls)

  const project = loadProject()
  const schema = project?.componentsTree[0] ?? sample
  const componentsMap = Object.fromEntries(
    (project?.componentsMap ?? SAMPLE_COMPONENTS).map((item: any) => [
      item.componentName,
      item,
    ]),
  )
  // Low-code components are not used by this designer
  const components = buildComponents(libraryMap, componentsMap, () => null)
  const Renderer = window.AliLowCodeReactRenderer.default
  render(
    createElement(Renderer, { schema, components }),
    document.getElementById('lce-container'),
  )
})()
