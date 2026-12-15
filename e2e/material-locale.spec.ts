import type { Page } from '@playwright/test'
import type { Runtime } from './designer'
import {
  clearPage,
  expect,
  expectNoChinese,
  insert,
  isVue,
  openDesigner,
  settingsTab,
  showPanel,
  TOOLTIP,
  test,
  textNode,
} from './designer'

/**
 * The designer in English shows the material texts (titles, groups,
 * categories, prop labels and tips, event descriptions) in English: i18n
 * texts in their en-US value, plain strings as they are.
 */

type Text = string | { type: 'i18n'; 'zh-CN': string; 'en-US': string }

const i18n = (zh: string, en: string): Text => ({
  type: 'i18n',
  'zh-CN': zh,
  'en-US': en,
})

interface SampleTexts {
  title: Text
  group: Text
  category: Text
  snippet: Text
  label: Text
  tip: Text
  event: Text
}

/** The en-US value of a text. */
const english = (text: Text) =>
  typeof text === 'string' ? text : text['en-US']

/** Texts of the sample component: i18n texts, then plain strings. */
const variants: { name: string; word: string; texts: SampleTexts }[] = [
  {
    name: 'i18n texts',
    word: 'zephyr',
    texts: {
      title: i18n('样例按钮', 'Zephyr button'),
      group: i18n('样例组件', 'Zephyr components'),
      category: i18n('样例分类', 'Zephyr category'),
      snippet: i18n('样例片段', 'Zephyr snippet'),
      label: i18n('样例属性', 'Zephyr prop'),
      tip: i18n('样例提示', 'Zephyr tip'),
      event: i18n('样例事件', 'Zephyr event'),
    },
  },
  {
    name: 'plain strings',
    word: 'quokka',
    texts: {
      title: 'Quokka button',
      group: 'Quokka components',
      category: 'Quokka category',
      snippet: 'Quokka snippet',
      label: 'Quokka prop',
      tip: 'Quokka tip',
      event: 'Quokka event',
    },
  },
]

/**
 * Gives the sample component the texts: its title, group, category and
 * snippets in the assets (a first snippet with its own title, a second one
 * showing the component title), its prop and event in its metadata.
 */
async function setSampleTexts(page: Page, name: string, texts: SampleTexts) {
  await page.evaluate(
    async ({ name, texts }) => {
      const { material } = window.LowCodeEngine
      // Before the props are combined: setting the assets rebuilds the metas
      material.registerMetadataTransducer(
        (metadata: any) => {
          if (metadata.componentName !== name) return metadata
          const { configure } = metadata
          configure.props = [
            {
              name: 'sampleText',
              title: { label: texts.label, tip: texts.tip },
              setter: 'StringSetter',
            },
            ...configure.props.filter(
              (item: any) => item.name !== 'sampleText',
            ),
          ]
          configure.supports = {
            ...configure.supports,
            events: [{ name: 'onSample', description: texts.event }],
          }
          return metadata
        },
        9,
        'material-locale-spec',
      )

      const assets = material.getAssets()
      const component = assets.components.find(
        (item: any) => item.componentName === name,
      )
      const [snippet] = component.snippets
      Object.assign(component, {
        title: texts.title,
        group: texts.group,
        category: texts.category,
        snippets: [
          { ...snippet, title: texts.snippet },
          { ...snippet, title: undefined },
        ],
      })
      await material.setAssets(assets)
    },
    { name, texts },
  )
}

/** Inserts a node of the sample component, selects it and returns its id. */
async function insertSample(page: Page, runtime: Runtime): Promise<string> {
  await clearPage(page)
  await insert(page, textNode(runtime, 'Text'))
  return page.evaluate(() => {
    const node =
      window.LowCodeEngine.project.currentDocument.root.children.get(0)
    node.select()
    return node.id
  })
}

/** Opens the event menu of the selected node's events setter. */
async function openEventMenu(page: Page) {
  await settingsTab(page, 'Events')
  await page.locator('.lc-settings-main').getByText('Component events').click()
  const menu = page.locator('.event-menu')
  await expect(menu).toBeVisible()
  return menu
}

const COMPONENTS = '.lowcode-component-panel'
const OUTLINE_ROW = '.lc-outline-tree .ant-tree-treenode:not([aria-hidden])'

test.describe('material texts in English', () => {
  test.beforeEach(async ({ page, runtime }) => {
    await openDesigner(page, runtime, 'en-US')
  })

  for (const { name, word, texts } of variants) {
    test(`a component with ${name}`, async ({ page, runtime }) => {
      const sample = textNode(runtime, '').componentName
      await setSampleTexts(page, sample, texts)
      const [title, group, category, snippet, label, tip, event] = [
        texts.title,
        texts.group,
        texts.category,
        texts.snippet,
        texts.label,
        texts.tip,
        texts.event,
      ].map(english)

      // The components pane: the group tab, the category, the cards
      await showPanel(page, 'componentsPane')
      const pane = page.locator(COMPONENTS)
      const tab = pane.getByRole('tab', { name: group })
      await tab.click()
      await expectNoChinese(tab)
      const content = pane.getByRole('tabpanel')
      await expect(content.locator('.lowcode-component-category')).toHaveCount(
        1,
      )
      await expect(content.locator('.ant-collapse-header')).toHaveText(category)
      await expect(content.locator('.snippet')).toHaveText([snippet, title])
      await expectNoChinese(content)

      // Searching an English word of the texts finds the component
      await pane.getByPlaceholder('Search components').fill(word)
      const results = pane.locator('.lowcode-component-category')
      await expect(results).toHaveCount(1)
      await expect(results.locator('.snippet')).toHaveText([snippet, title])
      await expect(results.locator('.ant-collapse-header')).toHaveText(category)
      await expectNoChinese(results)

      // The settings pane: the component title, the field title, its tip
      const id = await insertSample(page, runtime)
      const settings = page.locator('.lc-settings-main')
      // A plain-string component title names the component by its
      // componentName in English (the metas' titles are Chinese strings)
      const nodeTitle = typeof texts.title === 'string' ? sample : title
      const crumb = settings.locator('.lc-settings-breadcrumb-item').last()
      await expect(crumb).toHaveText(nodeTitle)
      await expectNoChinese(crumb)
      const field = settings.locator('.lc-field', {
        has: page.locator('.lc-field-title', { hasText: label }),
      })
      await expectNoChinese(field)
      await page.mouse.move(0, 0)
      await field.locator('.lc-field-title .lc-title.has-tip').hover()
      // a title that is cut shows in full above the tip
      await expect(page.locator(TOOLTIP)).toContainText(tip)
      await expectNoChinese(page.locator(TOOLTIP))
      await page.mouse.move(0, 0)

      // The event menu of the events setter
      const menu = await openEventMenu(page)
      await expect(menu.locator('.event-menu-helper')).toHaveText([event])
      await expectNoChinese(menu)

      // The outline pane
      await page.locator('.lc-left-area .lc-dock').first().click()
      const row = page.locator(OUTLINE_ROW, {
        has: page.locator(`[data-id="${id}"]`),
      })
      await expect(row).toContainText(nodeTitle)
      await expectNoChinese(row)
    })
  }

  test('the material metas', async ({ page, runtime }) => {
    const groups = isVue(runtime)
      ? ['Element 组件', 'Vant 组件', 'Ant Design 组件']
      : ['Ant Design 组件']
    // Two components of each material, insertable on their own
    const samples: {
      title: Text
      group: Text
      events: boolean
      schema: object
    }[] = await page.evaluate((groups) => {
      const zh = (text: any) =>
        typeof text === 'string' ? text : text?.['zh-CN']
      return groups.flatMap((group) =>
        window.LowCodeEngine.material
          .getAssets()
          .components.filter(
            (item: any) =>
              zh(item.group) === group &&
              item.snippets?.length &&
              !item.hidden &&
              !item.configure?.component?.isModal &&
              !item.configure?.component?.nestingRule?.parentWhitelist,
          )
          .slice(0, 2)
          .map((item: any) => ({
            title: item.title,
            group: item.group,
            events: !!item.configure?.supports?.events?.length,
            schema: item.snippets[0].schema,
          })),
      )
    }, groups)
    expect(samples).toHaveLength(groups.length * 2)
    // The generated metas carry i18n texts
    for (const sample of samples) {
      expect(sample.title).toMatchObject({ type: 'i18n' })
      expect(sample.group).toMatchObject({ type: 'i18n' })
    }

    await showPanel(page, 'componentsPane')
    const pane = page.locator(COMPONENTS)
    // The tabs of the materials (the built-in components are not theirs)
    for (const group of new Set(
      samples.map((sample) => english(sample.group)),
    )) {
      await expectNoChinese(pane.getByRole('tab', { name: group }))
    }
    for (const sample of samples) {
      // Selecting a node closes the components pane
      await showPanel(page, 'componentsPane')
      // The components pane entries of the component, found by its title
      const title = english(sample.title)
      await pane.getByPlaceholder('Search components').fill(title)
      const entries = pane.locator('.lowcode-component-category', {
        has: page.locator('.snippet', { hasText: title }),
      })
      await expect(entries.first()).toBeVisible()
      await expectNoChinese(entries)
      await pane.getByPlaceholder('Search components').fill('')

      // The settings pane and the event menu
      await clearPage(page)
      await insert(page, sample.schema)
      await page.evaluate(() =>
        window.LowCodeEngine.project.currentDocument.root.children
          .get(0)
          .select(),
      )
      await settingsTab(page, 'Props')
      const settings = page.locator('.lc-settings-main')
      await expect(settings.locator('.lc-field').first()).toBeVisible()
      await expectNoChinese(settings)
      if (sample.events) await expectNoChinese(await openEventMenu(page))
    }
  })
})
