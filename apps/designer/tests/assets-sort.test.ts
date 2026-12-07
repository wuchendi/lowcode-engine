import { describe, expect, it, vi } from 'vitest'
import react from '../src/assets/assets-react.json'
import vue2 from '../src/assets/assets-vue2.json'
import vue3 from '../src/assets/assets-vue3.json'
import { withBaseElements } from '../src/assets/base-elements'

type Json = Record<string, any>
type Locale = 'zh-CN' | 'en-US'

const LOCALES: Locale[] = ['zh-CN', 'en-US']
const engine = vi.hoisted(() => ({ locale: 'zh-CN' }))

vi.mock('@cdlab996/lowcode-engine', () => ({
  common: {
    utils: {
      intl: (text: any) => (text?.type === 'i18n' ? text[engine.locale] : text),
    },
  },
}))

const { default: transform, t } = await import(
  '../../../packages/plugins/components-pane/src/utils/transform'
)

const metas = import.meta.glob<Json>(
  '../../../packages/materials/*/src/lowcode/*/meta.ts',
  { eager: true, import: 'default' },
)

/** The components a material shows in the pane. */
const materialOf = (name: string) =>
  Object.entries(metas)
    .filter(([path]) => path.includes(`/materials/${name}/`))
    .map(([, meta]) => meta)
    .filter((meta) => !meta.hidden && meta.snippets?.length)

const runtimes = Object.entries({ react, vue2, vue3 }).map(([name, json]) => {
  const assets: Json = withBaseElements(json as never)
  return {
    name,
    sort: assets.sort,
    elements: assets.components.filter((item: Json) => item.snippets?.length),
    materials: assets.packages
      .map((item: Json) => item.package.split('lowcode-materials-')[1])
      .filter(Boolean)
      .map(materialOf) as Json[][],
  }
})

/** The groups and categories the pane shows. */
function shown(locale: Locale, sort: Json, components: Json[]) {
  engine.locale = locale
  return transform(structuredClone({ sort, components })).groups.map(
    (group) => [t(group.name), group.categories.map((item) => t(item.name))],
  )
}

/** The texts of the listed entries that are `used`, in a language. */
function listed(locale: Locale, list: Json[], used: Json[]) {
  const keys = new Set(used.map((text) => JSON.stringify(text)))
  const texts = list.filter((text) => keys.has(JSON.stringify(text)))
  return [...new Set(texts.map((text) => text[locale]))]
}

describe.each(runtimes)('components pane order: $name', (runtime) => {
  const { sort, elements, materials } = runtime
  const all = [...elements, ...materials.flat()]

  it('has materials', () => {
    expect(materials.length).toBeGreaterThan(0)
    for (const material of materials) {
      expect(material.length).toBeGreaterThan(0)
    }
  })

  it('lists every group and category', () => {
    for (const { group, category } of all) {
      expect(sort.groupList).toContainEqual(group)
      expect(sort.categoryList).toContainEqual(category)
    }
  })

  it.each(LOCALES)('is the listed one in %s', (locale) => {
    const expected = listed(
      locale,
      sort.groupList,
      all.map((item) => item.group),
    ).map((group) => [
      group,
      listed(
        locale,
        sort.categoryList,
        all
          .filter((item) => item.group[locale] === group)
          .map((item) => item.category),
      ),
    ])
    expect(shown(locale, sort, all)).toEqual(expected)
    // The metas load in parallel: their order may be any
    expect(
      shown(locale, sort, [
        ...elements,
        ...[...materials].reverse().flatMap((item) => [...item].reverse()),
      ]),
    ).toEqual(expected)
  })
})
