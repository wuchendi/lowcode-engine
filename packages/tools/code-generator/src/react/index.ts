import {
  ComponentResolver,
  identifiersOf,
  libraryDependencies,
} from '../components'
import type { FrameworkInput } from '../framework'
import type { PageEntry } from '../project'
import { projectContextSource } from '../project'
import { reactRuntimeFiles } from '../runtime'
import { pascalCase } from '../value'
import { reactPage } from './page'
import { reactProjectFiles } from './project'

/**
 * Vite + React project: a function component per root
 * (`src/pages/<name>.jsx`, `src/components/<name>.jsx`), the routes in
 * `src/main.jsx` and the page context in `src/lowcode`.
 */
export function reactProject(input: FrameworkInput): Record<string, string> {
  const { schema, roots, fileNames, componentsMap, packages, warn } = input
  const blocks = roots
    .map((root, index) =>
      root.componentName === 'Page' ? null : fileNames[index],
    )
    .filter((name): name is string => !!name)
  const files: Record<string, string> = {}
  const pages: PageEntry[] = []
  const libraries = new Set<string>()

  roots.forEach((root, index) => {
    const name = fileNames[index]
    const isPage = root.componentName === 'Page'
    const dir = `src/${isPage ? 'pages' : 'components'}`
    const path = `${dir}/${name}.jsx`
    const local = new Map(
      blocks
        .filter((block) => block !== name)
        .map((block) => [
          block,
          `${isPage ? '../components/' : './'}${block}.jsx`,
        ]),
    )
    const css = root.css?.trim()
    if (css) files[`${dir}/${name}.css`] = `${css}\n`
    const component = pascalCase(name)
    const page = reactPage({
      root,
      component,
      resolver: new ComponentResolver(
        packages,
        componentsMap,
        local,
        identifiersOf(root),
      ),
      contextImport: '../lowcode',
      css: css ? `./${name}.css` : undefined,
      warn: (message) => warn(`${path}: ${message}`),
    })
    for (const { library } of page.components.values()) {
      if (library) libraries.add(library)
    }
    files[path] = page.code
    if (isPage) pages.push({ name, component })
  })

  const { dependencies, styles } = libraryDependencies(packages, libraries)
  Object.assign(files, reactRuntimeFiles)
  files['src/lowcode/project.js'] = projectContextSource(
    schema as never,
    dependencies,
    warn,
  )
  if (pages.length === 0) warn('The project has no page')
  else {
    Object.assign(
      files,
      reactProjectFiles({ name: input.name, pages, dependencies, styles }),
    )
  }
  return files
}
