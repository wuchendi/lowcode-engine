import { expect, test } from '@playwright/test'
import { clearPage, collectErrors, openDesigner } from './designer'

test('creates a data source in the data source pane', async ({ page }) => {
  const errors = collectErrors(page)
  await openDesigner(page, 3)
  await clearPage(page)
  await page.evaluate(() =>
    window.AliLowCodeEngine.skeleton.showPanel('dataSourcePane'),
  )
  const pane = page.locator('.lowcode-plugin-datasource-pane-container')
  await pane.getByRole('button', { name: '新建' }).hover()
  await page.getByRole('menuitem', { name: 'jsonp' }).click()

  const detail = page.locator('.lowcode-plugin-datasource-pane-detail')
  await expect(detail).toContainText('创建数据源 jsonp')
  // the jsonp type adds its own options to the base form
  await expect(detail.getByLabel('回调参数名')).toBeVisible()
  await detail.getByLabel('数据源 ID').fill('users')
  await detail.getByLabel('请求地址').fill('/api/users')
  // no request from the canvas
  await detail.getByLabel('是否自动请求').click()
  // the first rows are the params, then the headers
  await detail
    .locator('button', { hasText: /^添加$/ })
    .first()
    .click()
  await detail.getByPlaceholder('name').fill('page')
  await detail
    .locator('.lowcode-plugin-datasource-pane-universal-value-string')
    .fill('1')
  await detail.getByRole('button', { name: /选择添加/ }).hover()
  await page.getByRole('menuitem', { name: '请求成功对结果的处理函数' }).click()
  await detail.getByRole('button', { name: '创建' }).click()

  await expect(detail).toBeHidden()
  await expect(
    pane.locator('.lowcode-plugin-datasource-pane-list-item'),
  ).toContainText(['users'])
  const list = await page.evaluate(
    () =>
      window.AliLowCodeEngine.project.exportSchema().componentsTree[0]
        .dataSource.list,
  )
  expect(list.find((item: { id: string }) => item.id === 'users')).toEqual({
    type: 'jsonp',
    id: 'users',
    isInit: false,
    options: {
      uri: '/api/users',
      params: { page: '1' },
      method: 'GET',
      isCors: true,
      timeout: 5000,
      headers: {},
    },
    dataHandler: {
      type: 'JSFunction',
      value: 'function(res) { return res.data }',
    },
  })

  // an existing id is refused
  await pane.getByRole('button', { name: '新建' }).hover()
  await page.getByRole('menuitem', { name: 'fetch' }).click()
  await detail.getByLabel('数据源 ID').fill('users')
  await detail.getByLabel('请求地址').fill('/api/other')
  await detail.getByRole('button', { name: '创建' }).click()
  await expect(detail).toContainText('该数据源已存在')
  expect(errors).toEqual([])
})

test('styles the components pane', async ({ page }) => {
  await openDesigner(page, 3)
  await page.evaluate(() =>
    window.AliLowCodeEngine.skeleton.showPanel('componentsPane'),
  )
  const card = page.locator('.lowcode-component-panel .snippet').first()
  await expect(card).toBeVisible()
  // the plugin's own CSS is loaded: three cards per row
  const box = await card.boundingBox()
  const pane = await page.locator('.lowcode-component-panel').boundingBox()
  expect(box?.height).toBe(114)
  expect(Math.round((box?.width ?? 0) * 3)).toBeLessThanOrEqual(
    Math.round(pane?.width ?? 0),
  )
})
