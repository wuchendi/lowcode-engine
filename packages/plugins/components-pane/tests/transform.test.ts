import { describe, expect, it, vi } from 'vitest'
import { engineLocale, i18nAssets, plainAssets } from './fixtures'

vi.mock('@cdlab996/lowcode-engine', async () =>
  (await import('./fixtures')).engineMock(),
)

const { default: transform, t } = await import('../src/utils/transform')

const outline = (raw: unknown) =>
  transform(raw).groups.map((group) => ({
    group: t(group.name),
    categories: group.categories.map((category) => ({
      category: t(category.name),
      titles: category.components.map((c) => t(c.title)),
    })),
  }))

const expected = (
  featured: string,
  general: string,
  button: string,
  form: string,
  input: string,
  atomic: string,
  text: string,
) => [
  {
    group: featured,
    categories: [
      { category: general, titles: [button] },
      { category: form, titles: [input] },
    ],
  },
  { group: atomic, categories: [{ category: general, titles: [text] }] },
]

describe('transform', () => {
  it('groups and orders i18n metas by the sort lists in English', () => {
    engineLocale.current = 'en-US'
    expect(outline(i18nAssets())).toEqual(
      expected(
        'Featured',
        'General',
        'Button',
        'Form',
        'Input box',
        'Atomic',
        'Text',
      ),
    )
  })

  it('groups and orders i18n metas by the sort lists in Chinese', () => {
    engineLocale.current = 'zh-CN'
    expect(outline(i18nAssets())).toEqual(
      expected(
        '精选组件',
        '通用',
        '按钮',
        '表单',
        '输入框',
        '原子组件',
        '文本',
      ),
    )
  })

  it('groups and orders plain-string metas as is', () => {
    engineLocale.current = 'en-US'
    expect(outline(plainAssets())).toEqual(
      expected(
        'Featured',
        'General',
        'Button',
        'Form',
        'Input box',
        'Atomic',
        'Text',
      ),
    )
  })

  it('gives snippets unique ids that do not depend on the locale', () => {
    engineLocale.current = 'en-US'
    const en = transform(i18nAssets()).snippets.map((s) => s.id)
    engineLocale.current = 'zh-CN'
    const zh = transform(i18nAssets()).snippets.map((s) => s.id)
    expect(new Set(en).size).toBe(4)
    expect(zh).toEqual(en)
  })
})
