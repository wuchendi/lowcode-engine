import { drag, expect, openDesigner, test } from '../../../e2e/designer'
import {
  addPage,
  bind,
  bindEvent,
  canvas,
  closePanes,
  drop,
  editSchema,
  field,
  openPane,
  openTab,
  preview,
  sample,
  saveSchema,
  select,
  shot,
  writeCode,
} from './steps'

test('dialog', async ({ page }) => {
  await openDesigner(page, 'react')
  await addPage(page, '/members')
  await drop(page, 'Button', 100)
  await drop(page, 'Table', 100)
  await editSchema(page, '"按钮"', '"新增成员"')
  await shot(page, 'dialog-schema')
  await saveSchema(page)
  const frame = await canvas(page)
  await expect(frame.getByText('新增成员')).toBeVisible()

  await writeCode(page, sample('react-dialog'))
  await closePanes(page)
  await select(page, 'Button')
  await bindEvent(page, 'onClick', 'openDialog')
  await select(page, 'Table')
  const inputs = field(page, '表格列的配置描述').locator('input')
  await inputs.nth(2).fill('邮箱')
  await inputs.nth(3).fill('email')
  await inputs.nth(3).blur()
  await bind(page, '数据数组', 'this.state.users')

  // The dialog, shown while it is designed
  await drop(page, 'Modal', 450)
  await openPane(page, 'outlinePane')
  await shot(page, 'dialog-outline')
  await closePanes(page)
  await field(page, '标题').locator('input').fill('新增成员')
  await field(page, '对话框是否可见').locator('.ant-switch').click()
  await page.waitForTimeout(800)
  await shot(page, 'dialog-visible')

  // The form
  await drag(page, 'Form', frame.locator('.ant-modal-body'))
  await closePanes(page)
  await page.waitForTimeout(700)
  await openTab(page, '高级')
  await field(page, 'refId').locator('input').fill('userForm')
  await field(page, 'refId').locator('input').blur()
  await shot(page, 'dialog-ref')
  await bindEvent(page, 'onFinish', 'onFinish')

  await select(page, 'Form.Item')
  await openTab(page, '属性')
  await field(page, 'label 标签的文本').locator('input').fill('姓名')
  await field(page, '校验规则').getByText('添加一项 +').click()
  await field(page, '校验规则').locator('input').first().fill('请输入姓名')
  await field(page, '校验规则').scrollIntoViewIfNeeded()
  await shot(page, 'dialog-rules')

  // The second item is a copy of the first
  await page.locator('.lc-borders-action').nth(1).click()
  await page.waitForTimeout(700)
  await field(page, 'label 标签的文本').locator('input').fill('邮箱')
  await field(page, '字段名').locator('input').fill('email')
  await field(page, '校验规则').locator('input').first().fill('请输入邮箱')
  await field(page, '校验规则').locator('input').first().blur()
  await page.waitForTimeout(500)
  await shot(page, 'dialog-items')

  await select(page, 'Modal')
  await openTab(page, '属性')
  await bind(page, '对话框是否可见', 'this.state.open')
  await bindEvent(page, 'onOk', 'submit')
  await bindEvent(page, 'onCancel', 'closeDialog')
  await shot(page, 'dialog-events')

  const popup = await preview(page)
  await popup.getByText('新增成员').click()
  await popup.getByRole('button', { name: 'OK' }).click()
  await expect(popup.getByText('请输入姓名')).toBeVisible()
  await shot(popup, 'dialog-validate')
  await popup.locator('.ant-modal input').nth(0).fill('王芳')
  await popup.locator('.ant-modal input').nth(1).fill('wangfang@example.com')
  await popup.getByRole('button', { name: 'OK' }).click()
  await expect(
    popup.locator('.ant-table').getByText('wangfang@example.com'),
  ).toBeVisible()
  await expect(popup.locator('.ant-modal')).toBeHidden()
  await shot(popup, 'dialog-done')
})
