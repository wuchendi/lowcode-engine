import { expect, openDesigner, showPanel, test } from './designer'

/**
 * The groups and categories of the components pane are in the order of the
 * assets' sort lists, in Chinese and in English.
 */
for (const locale of ['zh-CN', 'en-US'] as const) {
  test(`the components pane order in ${locale}`, async ({ page, runtime }) => {
    await openDesigner(page, runtime, locale)
    const { groupList, categoryList } = await page.evaluate((locale) => {
      const { sort } = window.LowCodeEngine.material.getAssets()
      const texts = (list: any[]): string[] => [
        ...new Set(list.map((item) => item[locale])),
      ]
      return {
        groupList: texts(sort.groupList),
        categoryList: texts(sort.categoryList),
      }
    }, locale)

    await showPanel(page, 'componentsPane')
    const pane = page.locator('.lowcode-component-panel')
    const tabs = pane.getByRole('tab')
    await expect(tabs).toHaveText(groupList)
    for (const tab of await tabs.all()) {
      await tab.click()
      const headers = pane
        .getByRole('tabpanel')
        .locator('.lowcode-component-category .ant-collapse-header')
      await expect(headers.first()).toBeVisible()
      const shown = await headers.allInnerTexts()
      expect(shown.length).toBeGreaterThan(1)
      expect(shown).toEqual(categoryList.filter((text) => shown.includes(text)))
    }
  })
}
