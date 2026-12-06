import { existsSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { materialManifest } from '../tools/material-builder/src/codegen'
import { auditContainers, containersOf } from './containers'
import {
  auditCoverage,
  classificationOf,
  libraryOf,
  noPlaceholderOf,
} from './coverage'
import { auditSetters, listOf } from './setters'

const { renderDir } = createRequire(import.meta.url)(
  '../../scripts/materials/readme.cjs',
) as { renderDir(dir: string): string }

/** Native attributes the docs list and the components forward to an inner element. */
const NATIVE_ATTRS = new Set([
  'placeholder',
  'maxlength',
  'minlength',
  'readonly',
  'disabled',
  'autofocus',
  'autocomplete',
  'name',
  'rows',
  'max',
  'min',
  'step',
  'multiple',
  'capture',
  'accept',
  'alt',
  'referrerpolicy',
  'referrerPolicy',
  'inputmode',
  'inputAlign',
  'tabindex',
  'form',
  'resize',
  'id',
  'href',
  'target',
])

type Component = Record<string, any>
const camel = (s: string) =>
  s.replace(/-(\w)/g, (_, c: string) => c.toUpperCase())

function propsOf(
  comp: Component | undefined,
  seen = new Set<Component>(),
): Set<string> {
  const out = new Set<string>()
  if (!comp || seen.has(comp)) return out
  seen.add(comp)
  for (const mixin of comp.mixins ?? [])
    for (const p of propsOf(mixin, seen)) out.add(p)
  if (comp.extends) for (const p of propsOf(comp.extends, seen)) out.add(p)
  const props = comp.props
  if (Array.isArray(props)) for (const p of props) out.add(camel(p))
  else if (props) for (const p of Object.keys(props)) out.add(camel(p))
  return out
}

/** The types a component declares for its props, `[]` for any. */
function typesOf(comp: Component | undefined, out: Record<string, any[]> = {}) {
  if (!comp) return out
  for (const base of [...(comp.mixins ?? []), comp.extends]) typesOf(base, out)
  if (comp.props && !Array.isArray(comp.props))
    for (const [name, prop] of Object.entries<any>(comp.props))
      out[camel(name)] = [
        prop?.type ?? (typeof prop === 'object' ? [] : (prop ?? [])),
      ].flat()
  return out
}

const CJK = /[\u4e00-\u9fff]/

/**
 * Designer-visible texts of a meta are i18n objects with both locales: Chinese
 * appears only inside `{ type: 'i18n', ... }` objects, and every i18n object
 * has a non-empty `zh-CN` and an `en-US` without Chinese. `snippets[].schema` is
 * page data copied into the user's page, not designer text, so its plain strings
 * may be Chinese; its i18n objects follow the same rule.
 */
function auditTexts(
  value: unknown,
  path: string,
  report: (issue: string) => void,
  pageData = false,
) {
  if (typeof value === 'string') {
    if (!pageData && CJK.test(value))
      report(
        `${path}: Chinese text outside an i18n object (only snippets[].schema may hold plain Chinese)`,
      )
    return
  }
  if (!value || typeof value !== 'object') return
  if (Array.isArray(value)) {
    value.forEach((item, i) => {
      auditTexts(item, `${path}[${i}]`, report, pageData)
    })
    return
  }
  const record = value as Record<string, unknown>
  if (record.type === 'i18n') {
    for (const locale of ['zh-CN', 'en-US'])
      if (typeof record[locale] !== 'string' || !record[locale])
        report(`${path}: i18n object without ${locale}`)
    if (typeof record['en-US'] === 'string' && CJK.test(record['en-US']))
      report(`${path}: Chinese text in en-US: ${record['en-US']}`)
    return
  }
  for (const [key, item] of Object.entries(record))
    auditTexts(
      item,
      path ? `${path}.${key}` : key,
      report,
      // page data the snippet drops, or a list setter adds, into the user's
      // page: not a designer text
      pageData ||
        key === 'initialValue' ||
        (key === 'schema' && /^snippets\[\d+\]$/.test(path)),
    )
}

/** The fields of a component meta the audit reads. */
interface Meta {
  componentName: string
  docUrl?: string
  configure?: unknown
  snippets?: {
    screenshot?: string
    schema?: { props?: Record<string, unknown> }
  }[]
}

interface MetaComponent {
  isContainer?: boolean
  noPlaceholder?: boolean
  nestingRule?: { parentWhitelist?: string[] }
}

export interface AuditInput {
  /** Material directory (`import.meta.dirname` of the test, `..`). */
  dir: string
  metas: Record<string, { default: Meta }>
  library: Record<string, any>
  /**
   * Libraries whose exports a prop names (`exportNames` of the manifest), by
   * package, with the component that declares the props of those exports (Vue).
   */
  named?: Record<string, { library: Record<string, any>; base?: Component }>
  /** Vue version of the library; none for React (its prop names are type-checked). */
  vue?: 2 | 3
  /** Prefix every docUrl starts with. */
  docs: string
}

export interface AuditIssue {
  component: string
  issue: string
}

/**
 * Checks the metas against the library components, and that every library
 * component has a meta or a classification, and that the containers are the
 * ones classified as such; returns the issues.
 */
export function auditMetas({
  dir,
  metas,
  library,
  named = {},
  vue,
  docs,
}: AuditInput): AuditIssue[] {
  const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'))
  const manifest = materialManifest(join(dir, 'src/index.ts'), pkg)
  const issues: AuditIssue[] = []
  if (readFileSync(join(dir, 'README.md'), 'utf8') !== renderDir(dir))
    issues.push({
      component: 'README.md',
      issue: 'out of date: run node scripts/materials/readme.cjs',
    })
  const covered: Component[] = []
  const componentOf = (name: string) =>
    Object.values(metas).find(
      ({ default: meta }) => meta.componentName === name,
    )?.default.configure as { component?: MetaComponent } | undefined
  // The placeholder of an empty container breaks these
  for (const component of Object.keys(noPlaceholderOf(dir))) {
    const config = componentOf(component)?.component
    if (!config?.isContainer || !config.noPlaceholder)
      issues.push({
        component,
        issue: 'in NO_PLACEHOLDER but not a container without a placeholder',
      })
  }
  for (const { default: meta } of Object.values(metas)) {
    const component = meta.componentName
    const report = (issue: string) => issues.push({ component, issue })
    auditTexts(meta, '', report)
    // Children are dropped into containers only
    for (const parent of componentOf(component)?.component?.nestingRule
      ?.parentWhitelist ?? []) {
      const config = componentOf(parent)
      if (config && !config.component?.isContainer)
        report(`parent ${parent} is not a container`)
    }
    // React: `Typography.Text` is the `Text` static of the `Typography` export
    const [top, ...statics] = component.split('.')
    const source =
      manifest.exports[component] ??
      (statics.length && manifest.exports[top]
        ? { ...manifest.exports[top], subName: statics.join('.') }
        : undefined)
    if (!source) {
      report('not exported by the material entry')
      continue
    }
    let comp: Component | undefined
    if ('exportNames' in source) {
      const { package: pkgName, exportProp, exportNames } = source
      const exports = named[pkgName]
      if (!exports) {
        report(`${pkgName} is not audited`)
        continue
      }
      if (!manifest.dependencies[pkgName])
        report(`${pkgName} is not a dependency of the material`)
      for (const name of exportNames)
        if (!exports.library[name]) report(`${name} is not in ${pkgName}`)
      const props = (meta.configure as { props?: { name: string }[] }).props
      if (!props?.some((prop) => prop.name === exportProp))
        report(`no prop ${exportProp}`)
      for (const snippet of meta.snippets ?? []) {
        const name = snippet.schema?.props?.[exportProp]
        if (!exportNames.includes(String(name)))
          report(`snippet ${exportProp} ${name} is not in ${pkgName}`)
      }
      comp = { extends: exports.base, props: [exportProp] }
    } else {
      comp = library[source.exportName]
      for (const sub of source.subName?.split('.') ?? []) comp = comp?.[sub]
      if (!comp) {
        report(
          `${source.exportName}${source.subName ? `.${source.subName}` : ''} is not in ${source.package}`,
        )
        continue
      }
    }
    covered.push(comp)
    if (!meta.docUrl?.startsWith(docs))
      report(`docUrl ${meta.docUrl ?? '(none)'}`)
    for (const snippet of meta.snippets ?? []) {
      const shot = snippet.screenshot
      if (!shot) report('snippet without screenshot')
      else if (shot.startsWith('./') && !existsSync(join(dir, shot)))
        report(`screenshot ${shot} is missing`)
    }
    const declared = vue ? propsOf(comp) : undefined
    const types = vue ? typesOf(comp) : {}
    const configure = meta.configure as {
      props?: any[]
      supports?: { events?: any[] }
    }
    for (const prop of configure.props ?? []) {
      const name = String(prop.name)
      if (!/^[\w:-]+$/.test(name)) report(`prop name ${name}`)
      const setter = prop.setter
      const target =
        name === 'v-model'
          ? vue === 2
            ? (comp.model?.prop ?? 'value')
            : 'modelValue'
          : name.startsWith('v-model:')
            ? camel(name.slice(8))
            : name
      auditSetters(prop, report, types[target])
      // a slot, or an icon in a slot
      if (
        setter?.componentName === 'SlotSetter' ||
        (listOf(setter)[0] as any)?.props?.component
      )
        continue
      if (declared && !declared.has(target) && !NATIVE_ATTRS.has(target))
        report(`prop ${name} is not declared`)
    }
    for (const event of configure.supports?.events ?? []) {
      const name = String(event.name ?? event)
      // Vue 3 only calls camelCase handlers of camelCase emits (`onExpandChange`);
      // wrappers forward undeclared events to the component they render
      const valid = vue === 2 ? /^on[A-Z][\w-]*$/ : /^on[A-Z][A-Za-z0-9]*$/
      if (!valid.test(name)) report(`event ${name} is not a handler name`)
    }
  }
  issues.push(
    ...auditCoverage(library, covered, classificationOf(dir)),
    ...auditContainers(
      new Map(
        Object.values(metas).map(({ default: { componentName } }) => [
          componentName,
          !!componentOf(componentName)?.component?.isContainer,
        ]),
      ),
      containersOf(libraryOf(dir)),
    ),
  )
  return issues
}
