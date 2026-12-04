import { expect, test } from '@playwright/test'
import {
  collectErrors,
  dialogButton,
  openReactDesigner as openDesigner,
} from '../designer'

test('generates the React project of the page', async ({ page }) => {
  const errors = collectErrors(page)
  await openDesigner(page)
  await page.locator('.lc-top-area button', { hasText: '出码' }).click()
  await expect(page.locator('.ant-modal-title')).toHaveText('出码（React）')
  const files = page.locator('.lowcode-code-generator-files li')
  await expect(files).toContainText([
    'package.json',
    'src/main.jsx',
    'src/pages/index.jsx',
  ])
  // Every file in the preview: its Monaco language must be served
  for (const file of await files.all()) {
    await file.click()
    await page.waitForTimeout(300)
  }
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    dialogButton(page, '下载 zip').click(),
  ])
  expect(download.suggestedFilename()).toMatch(/\.zip$/)
  // e2e/react-codegen-app.sh builds and runs the downloaded project
  if (process.env.CODEGEN_ZIP) await download.saveAs(process.env.CODEGEN_ZIP)
  expect(errors).toEqual([])
})
