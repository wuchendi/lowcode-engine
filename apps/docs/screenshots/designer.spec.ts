import { expect, openDesigner, test, topButton } from '../../../e2e/designer'
import {
  canvas,
  closePanes,
  field,
  openPane,
  openTab,
  preview,
  select,
  shot,
  writeCode,
} from './steps'

test('overview', async ({ page }) => {
  const frame = await openDesigner(page, 'react')
  await select(page, 'Button')
  await shot(page, 'overview')
  for (const [tab, name] of [
    ['样式', 'settings-style'],
    ['事件', 'settings-events'],
    ['高级', 'settings-advanced'],
  ]) {
    await openTab(page, tab)
    await shot(page, name)
  }
  await frame.getByText('重 置').click({ button: 'right' })
  await page.waitForTimeout(500)
  await shot(page, 'context-menu')
})

test('panes', async ({ page }) => {
  await openDesigner(page, 'react')
  for (const [pane, name] of [
    ['componentsPane', 'components'],
    ['outlinePane', 'outline'],
    ['pagesPane', 'pages'],
    ['blocksPane', 'blocks'],
    ['codeEditor', 'code'],
  ]) {
    await openPane(page, pane)
    if (pane === 'outlinePane') {
      await page.locator('.ant-tree-switcher_close').last().click()
    }
    if (pane === 'codeEditor' || pane === 'LowcodePluginSchema') {
      await page.waitForTimeout(1500)
    }
    await shot(page, name)
  }
})

test('blocks', async ({ page }) => {
  await openDesigner(page, 'react')
  await openPane(page, 'pagesPane')
  await page.locator('.lowcode-pages-add-page').click()
  await page.locator('.ant-modal input').fill('/crud')
  await page.locator('.ant-modal-footer .ant-btn-primary').click()
  await page.waitForTimeout(1000)
  await openPane(page, 'blocksPane')
  await page.getByText('增删改查表格').first().click()
  await page.waitForTimeout(1200)
  await closePanes(page)
  const frame = await canvas(page)
  await expect(frame.getByText('用户管理')).toBeVisible()
  await shot(page, 'block-crud')
})

test('component', async ({ page }) => {
  await openDesigner(page, 'react')
  await openPane(page, 'pagesPane')
  await page.locator('.lowcode-pages-add-component').click()
  await page.locator('.ant-modal input').fill('UserCard')
  await shot(page, 'component-new')
  await page.locator('.ant-modal-footer .ant-btn-primary').click()
})

test('codegen and preview', async ({ page }) => {
  await openDesigner(page, 'react')
  const popup = await preview(page)
  await popup.waitForTimeout(1500)
  await shot(popup, 'preview')
  await topButton(page, '出码').click()
  await expect(
    page.locator('.lowcode-code-generator .view-line').first(),
  ).toBeVisible()
  await page.waitForTimeout(1000)
  await shot(page, 'codegen')
})

test('first page', async ({ page }) => {
  const frame = await openDesigner(page, 'react')
  await writeCode(
    page,
    `import { useState } from 'react';

export default function Page(props) {
  const [state, setState] = useState({ count: 0 });

  function increase() {
    setState({ count: state.count + 2 });
  }

  function reset() {
    setState({ count: 0 });
  }
}
`,
  )
  // A press on the canvas closes the pane
  await frame.locator('body').click({ position: { x: 700, y: 500 } })
  await expect(page.locator('.code-editor-pane')).toBeHidden()
  await frame.getByText('点我 +1').click()
  await expect(frame.getByText('按钮已点击 2 次')).toBeVisible()
  await field(page, '按钮大小').getByText('large').click()
  await expect(frame.locator('.ant-btn-lg')).toBeVisible()
})
