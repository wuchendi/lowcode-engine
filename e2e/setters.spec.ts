import type { Page } from '@playwright/test'
import {
  clearPage,
  collectErrors,
  dialogButton,
  expect,
  openDesigner,
  test,
} from './designer'

/** Inserts a Vant button and selects it. */
async function selectButton(page: Page) {
  await clearPage(page)
  await page.evaluate(() => {
    const doc = window.LowCodeEngine.project.currentDocument
    doc
      .insertNode(doc.root, {
        componentName: 'VanButton',
        props: { text: 'Bind' },
      })
      .select()
  })
}

/** A prop of the selected node, as saved in the schema. */
function selectedProp(page: Page, name: string) {
  return page.evaluate(
    (name) =>
      window.LowCodeEngine.project.currentDocument.selection
        .getNodes()[0]
        .exportSchema().props?.[name],
    name,
  )
}

function settingsTab(page: Page, name: string) {
  return page
    .locator('.lc-settings-main .ant-tabs-tab', { hasText: name })
    .first()
    .click()
}

test.describe('Vue 3 setters', { tag: '@vue3' }, () => {
  test('binds a component event to a new method', async ({ page, runtime }) => {
    const errors = collectErrors(page)
    await openDesigner(page, runtime)
    await selectButton(page)
    await settingsTab(page, '事件')

    const settings = page.locator('.lc-settings-main')
    await settings.getByText('组件自带事件').click()
    await page
      .locator('.event-menu .ant-menu-item', { hasText: 'onClick' })
      .first()
      .click()

    const dialog = page.locator('.ant-modal', { hasText: '事件绑定' })
    await expect(dialog).toBeVisible()
    await dialogButton(page, '确定').click()
    await expect(dialog).toBeHidden()

    await expect(settings.locator('.event-table')).toContainText('onClick')
    await expect
      .poll(() => selectedProp(page, '__events'))
      .toMatchObject({ eventDataList: [{ name: 'onClick' }] })
    expect(errors).toEqual([])
  })

  test('binds a prop to a variable', async ({ page, runtime }) => {
    const errors = collectErrors(page)
    await openDesigner(page, runtime)
    await selectButton(page)

    // The {/} action of the text field opens the variable binding dialog
    const field = page
      .locator('.lc-settings-main .lc-field', { hasText: '按钮文字' })
      .first()
    await field.locator('.lc-setter-actions .lc-title').click()

    const dialog = page.locator('.ant-modal', { hasText: '变量绑定' })
    await expect(dialog).toBeVisible()
    await dialog.locator('.monaco-editor').click()
    await page.keyboard.type('this.title')
    await dialog.getByRole('button', { name: '确定' }).click()
    await expect(dialog).toBeHidden()

    await expect
      .poll(() => selectedProp(page, 'text'))
      .toMatchObject({ type: 'JSExpression', value: 'this.title' })
    expect(errors).toEqual([])
  })

  test('sets a style with the style setter', async ({ page, runtime }) => {
    const frame = await openDesigner(page, runtime)
    await selectButton(page)
    await settingsTab(page, '样式')

    const width = page
      .locator('.lc-settings-main .layout-style-container .row-container', {
        has: page.locator('.row-title', { hasText: '宽度' }),
      })
      .locator('.ant-input-number-input')
    await width.fill('120')
    await width.press('Tab')
    await expect
      .poll(() => selectedProp(page, 'style'))
      .toMatchObject({
        width: '120px',
      })
    await expect
      .poll(() =>
        frame.locator('.lc-page .van-button').evaluate((el) => el.clientWidth),
      )
      .toBeGreaterThanOrEqual(118)
  })
})
