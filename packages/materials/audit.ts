import { existsSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { readCodegenManifest } from '../tools/material-builder/src/codegen'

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
      // page data the snippet drops into the user's page: not a designer text
      pageData || (key === 'schema' && /^snippets\[\d+\]$/.test(path)),
    )
}

/** The fields of a component meta the audit reads. */
interface Meta {
  componentName: string
  docUrl?: string
  configure?: unknown
  snippets?: { screenshot?: string }[]
}

export interface AuditInput {
  /** Material directory (`import.meta.dirname` of the test, `..`). */
  dir: string
  metas: Record<string, { default: Meta }>
  library: Record<string, any>
  /** Vue version of the library; none for React (its prop names are type-checked). */
  vue?: 2 | 3
  /** Prefix every docUrl starts with. */
  docs: string
}

export interface AuditIssue {
  component: string
  issue: string
}

/** Checks the metas against the library components; returns the issues. */
export function auditMetas({
  dir,
  metas,
  library,
  vue,
  docs,
}: AuditInput): AuditIssue[] {
  const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'))
  const manifest = readCodegenManifest(
    readFileSync(join(dir, 'src/index.ts'), 'utf8'),
    pkg,
  )
  const issues: AuditIssue[] = []
  if (readFileSync(join(dir, 'README.md'), 'utf8') !== renderDir(dir))
    issues.push({
      component: 'README.md',
      issue: 'out of date: run node scripts/materials/readme.cjs',
    })
  for (const { default: meta } of Object.values(metas)) {
    const component = meta.componentName
    const report = (issue: string) => issues.push({ component, issue })
    auditTexts(meta, '', report)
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
    let comp: Component | undefined = library[source.exportName]
    for (const sub of source.subName?.split('.') ?? []) comp = comp?.[sub]
    if (!comp) {
      report(
        `${source.exportName}${source.subName ? `.${source.subName}` : ''} is not in ${source.package}`,
      )
      continue
    }
    if (!meta.docUrl?.startsWith(docs))
      report(`docUrl ${meta.docUrl ?? '(none)'}`)
    for (const snippet of meta.snippets ?? []) {
      const shot = snippet.screenshot
      if (!shot) report('snippet without screenshot')
      else if (shot.startsWith('./') && !existsSync(join(dir, shot)))
        report(`screenshot ${shot} is missing`)
    }
    const declared = vue ? propsOf(comp) : undefined
    const configure = meta.configure as {
      props?: any[]
      supports?: { events?: any[] }
    }
    for (const prop of configure.props ?? []) {
      const name = String(prop.name)
      if (!/^[\w:-]+$/.test(name)) report(`prop name ${name}`)
      const setter = prop.setter
      const isSlot = setter?.componentName === 'SlotSetter'
      if (isSlot) continue
      const target =
        name === 'v-model'
          ? vue === 2
            ? (comp.model?.prop ?? 'value')
            : 'modelValue'
          : name.startsWith('v-model:')
            ? camel(name.slice(8))
            : name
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
  return issues
}
