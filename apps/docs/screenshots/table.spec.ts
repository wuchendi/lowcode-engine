import { drag, expect, openDesigner, test } from '../../../e2e/designer'
import {
  bind,
  canvas,
  closePanes,
  confirmDialog,
  field,
  openEvent,
  openPane,
  preview,
  sample,
  select,
  shot,
  writeBinding,
  writeCode,
} from './steps'

const USERS_URL = 'https://jsonplaceholder.typicode.com/users'
const USERS = [
  ['Leanne Graham', 'Sincere@april.biz', 'hildegard.org'],
  ['Ervin Howell', 'Shanna@melissa.tv', 'anastasia.net'],
  ['Clementine Bauch', 'Nathan@yesenia.net', 'ramiro.info'],
  ['Patricia Lebsack', 'Julianne.OConner@kory.org', 'kale.biz'],
  ['Chelsey Dietrich', 'Lucio_Hettinger@annie.ca', 'demarco.info'],
].map(([name, email, website], i) => ({ id: i + 1, name, email, website }))

test('table', async ({ page, context }) => {
  await context.route(USERS_URL, (route) =>
    route.fulfill({
      json: USERS,
      headers: { 'access-control-allow-origin': '*' },
    }),
  )
  await openDesigner(page, 'react')
  await openPane(page, 'pagesPane')
  await page.locator('.lowcode-pages-add-page').click()
  await page.locator('.ant-modal input').fill('/users')
  await shot(page, 'table-page')
  await page.locator('.ant-modal-footer .ant-btn-primary').click()

  // Components
  await drag(page, 'Input')
  await closePanes(page)
  await expect(page.locator('.lc-insertion')).toHaveCount(0)
  const frame = await canvas(page)
  await drag(page, 'Table')
  await closePanes(page)
  await expect(frame.locator('.ant-table')).toBeVisible()
  await shot(page, 'table-drag')

  // Data source
  await openPane(page, 'dataSourcePane')
  await page.getByRole('button', { name: /新\s?建/ }).click()
  await page.locator('.ant-dropdown-menu-item', { hasText: 'fetch' }).click()
  const form = page.locator('.ant-form').last()
  await form
    .locator('.ant-form-item', { hasText: '数据源 ID' })
    .locator('input')
    .fill('users')
  await form
    .locator('.ant-form-item', { hasText: '请求地址' })
    .locator('input')
    .first()
    .fill(USERS_URL)
  await shot(page, 'table-data-source')
  await page.getByText('创建', { exact: true }).click()
  await page.waitForTimeout(600)
  await shot(page, 'table-data-source-list')

  // Code
  await writeCode(page, sample('react-users'))
  await shot(page, 'table-code')
  await closePanes(page)

  // Bindings of the table
  await select(page, 'Table')
  await writeBinding(page, '数据数组', 'this.visibleUsers()')
  await shot(page, 'table-bind')
  await confirmDialog(page)
  await expect(frame.getByText('Leanne Graham')).toBeVisible()

  // Columns: the second one shows the email, a third one the website
  const inputs = field(page, '表格列的配置描述').locator('input')
  await inputs.nth(2).fill('邮箱')
  await inputs.nth(3).fill('email')
  await field(page, '表格列的配置描述').getByText('添加一项 +').click()
  await inputs.nth(4).fill('网站')
  await inputs.nth(5).fill('website')
  await inputs.nth(5).blur()
  await page.waitForTimeout(500)
  await expect(frame.getByText('hildegard.org')).toBeVisible()
  await shot(page, 'table-columns')
  await bind(page, '页面是否加载中', 'this.dataSourceMap.users.loading')

  // Search
  await select(page, 'Input')
  await bind(page, '输入框内容', 'this.state.keyword')
  await openEvent(page, 'onChange')
  await page.locator('.event-list li', { hasText: 'onKeywordChange' }).click()
  await shot(page, 'table-event')
  await confirmDialog(page)

  const popup = await preview(page)
  await expect(popup.getByText('Leanne Graham')).toBeVisible()
  await popup.locator('input.ant-input').fill('cle')
  await expect(popup.getByText('Clementine Bauch')).toBeVisible()
  await expect(popup.getByText('Leanne Graham')).toHaveCount(0)
  await shot(popup, 'table-preview')
})
