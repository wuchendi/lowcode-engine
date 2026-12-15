import type { IPublicTypeProjectSchema } from '@cdlab996/lowcode-types'
import type { ComponentsMapItem } from './components'
import {
  ComponentResolver,
  identifiersOf,
  libraryDependencies,
} from './components'
import { formatFiles } from './format'
import type { FrameworkInput, Root } from './framework'
import type { PageEntry } from './project'
import { projectContextSource, projectFiles } from './project'
import { reactProject } from './react'
import { runtimeFiles } from './runtime'
import { pageScript } from './script'
import { TemplateBuilder } from './template'
import type { GeneratedProject, GenerateOptions, VueVersion } from './types'
import { pascalCase } from './value'

export { type AssetPackage, materialPackages } from './materials'
export { reactInitialCode } from './react/initial-code'
export type {
  CodegenManifest,
  FrameworkOptions,
  GeneratedProject,
  GenerateOptions,
  MaterialPackage,
  VueVersion,
} from './types'
export { vueInitialCode } from './vue/initial-code'
export { toZip } from './zip'

/**
 * Generates a Vite project from a project schema: Vue (`framework: 'vue'`,
 * Vue 2.7 or 3) or React (`framework: 'react'`). One component per Page
 * (`src/pages`) and Block / Component (`src/components`) root, the router,
 * the entry and the page context (`src/lowcode`: data sources, utils,
 * constants, i18n).
 */
export async function generateProject(
  schema: IPublicTypeProjectSchema,
  options: GenerateOptions,
): Promise<GeneratedProject> {
  const warnings: string[] = []
  const warn = (message: string) => {
    if (!warnings.includes(message)) warnings.push(message)
  }
  const roots = (schema.componentsTree ?? []) as unknown as Root[]
  const input: FrameworkInput = {
    schema,
    roots,
    fileNames: rootFileNames(roots),
    componentsMap: (schema.componentsMap ?? []) as ComponentsMapItem[],
    packages: options.packages,
    name: options.name ?? 'lowcode-app',
    warn,
  }
  const files =
    options.framework === 'react'
      ? reactProject(input)
      : vueProject(input, options.vue)
  return {
    files: options.format ? await formatFiles(files, warn) : files,
    warnings,
  }
}

/** File names of the roots: route paths (`/`, `/user/list`) made file names. */
function rootFileNames(roots: Root[]) {
  const taken = new Set<string>()
  return roots.map((root, index) => {
    const base = (root.fileName ?? '')
      .replace(/^\/+|\/+$/g, '')
      .replace(/[^\w-]/g, '-')
    let name =
      base ||
      (root.fileName ? 'index' : `${root.componentName.toLowerCase()}${index}`)
    while (taken.has(name)) name = `${name}-${index}`
    taken.add(name)
    return name
  })
}

/** Vue single-file components, `src/lowcode` when a page uses it. */
function vueProject(input: FrameworkInput, vue: VueVersion) {
  const { schema, roots, fileNames, componentsMap, packages, warn } = input
  const blockNames = roots
    .map((root, index) =>
      root.componentName === 'Page' ? null : fileNames[index],
    )
    .filter((name): name is string => !!name)

  const files: Record<string, string> = {}
  const pages: PageEntry[] = []
  const libraries = new Set<string>()
  let usesContext = false
  const directives = new Set<string>()

  roots.forEach((root, index) => {
    const name = fileNames[index]
    const isPage = root.componentName === 'Page'
    const path = `src/${isPage ? 'pages' : 'components'}/${name}.vue`
    const fileWarn = (message: string) => warn(`${path}: ${message}`)
    const local = new Map(
      blockNames
        .filter((block) => block !== name)
        .map((block) => [
          block,
          `${isPage ? '../components/' : './'}${block}.vue`,
        ]),
    )
    const resolver = new ComponentResolver(
      packages,
      componentsMap,
      local,
      identifiersOf(root),
    )
    const template = new TemplateBuilder(resolver, vue, fileWarn).root(
      root as never,
    )
    const { script, usesContext: pageUsesContext } = pageScript({
      root,
      components: template.components,
      template: template.template,
      contextImport: '../lowcode',
      warn: fileWarn,
    })
    usesContext ||= pageUsesContext || template.components.has('LcSlots')
    for (const directive of template.directives) directives.add(directive)
    for (const component of template.components.values()) {
      if (component.library) libraries.add(component.library)
    }
    const style = root.css?.trim()
      ? `\n\n<style>\n${root.css.trim()}\n</style>\n`
      : '\n'
    files[path] =
      `${template.template}\n\n<script>\n${script.trimEnd()}\n</script>${style}`
    if (isPage) pages.push({ name, component: pascalCase(name) })
  })

  const { dependencies, styles } = libraryDependencies(packages, libraries)

  if (usesContext) {
    Object.assign(files, runtimeFiles)
    files['src/lowcode/project.js'] = projectContextSource(
      schema as never,
      dependencies,
      warn,
    )
  }
  if (pages.length === 0) warn('The project has no page')
  else {
    Object.assign(
      files,
      projectFiles({
        vue,
        name: input.name,
        pages,
        dependencies,
        styles,
        directives: [...directives],
      }),
    )
  }
  return files
}
