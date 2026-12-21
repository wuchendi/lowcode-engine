import { drag, expect, openDesigner, test } from '../../../e2e/designer'
import {
  addPage,
  bind,
  bindEvent,
  canvas,
  closePanes,
  confirmDialog,
  drop,
  editSchema,
  openEvent,
  openTab,
  preview,
  sample,
  saveSchema,
  select,
  shot,
  writeCode,
} from './steps'

test('pages', async ({ page }) => {
  await openDesigner(page, 'react')
  // The detail page
  await addPage(page, '/detail')
  await drop(page, 'Typography.Title', 100)
  await drop(page, 'Button', 110)
  await writeCode(page, sample('react-detail'))
  await closePanes(page)
  await select(page, 'Button')
  await bindEvent(page, 'onClick', 'back')
  await editSchema(page, '"按钮"', '"返回"')
  await editSchema(
    page,
    '"标题"',
    `{ "type": "JSExpression", "value": "'文章 ' + this.state.id" }`,
  )
  await shot(page, 'pages-schema')
  await saveSchema(page)

  // The list page
  await addPage(page, '/list')
  await drop(page, 'Card', 100)
  await writeCode(page, sample('react-list'))
  await closePanes(page)
  await select(page, 'Card')
  await openTab(page, '高级')
  await bind(page, '循环数据', 'this.state.articles')
  await openTab(page, '属性')
  await bind(page, '卡片标题', 'this.item.title')
  const frame = await canvas(page)
  await expect(frame.getByText('怎样写一个插件')).toBeVisible()
  await shot(page, 'pages-loop')
  await drag(page, 'Button', frame.locator('.ant-card-body').first())
  await closePanes(page)
  await page.waitForTimeout(700)
  await openEvent(page, 'onClick')
  await page.locator('.event-list li', { hasText: 'openDetail' }).click()
  await page.locator('.event-dialog-body .ant-switch').click()
  await page.waitForTimeout(800)
  await page.evaluate(() => {
    ;(window as any).monaco.editor
      .getEditors()
      .find((editor: any) => editor.getDomNode()?.closest('.event-dialog-body'))
      .setValue('{\n  "id": this.item.id\n}')
  })
  await shot(page, 'pages-params')
  await confirmDialog(page)
  const popup = await preview(page)
  await expect(popup.locator('.ant-card')).toHaveCount(3)
  await shot(popup, 'pages-preview')
  await popup.locator('.ant-card .ant-btn').nth(1).click()
  await popup.waitForURL(/page=%2Fdetail/)
  await expect(popup.getByText('文章 2')).toBeVisible()
  await shot(popup, 'pages-preview-detail')
})
