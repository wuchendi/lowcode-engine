import { expect, test } from '@playwright/test'
import { collectErrors } from '../designer'

// The generated project of the sample, served by e2e/react-codegen-app.sh
const url = process.env.CODEGEN_APP_URL

test('runs the generated React project of the sample', async ({ page }) => {
  test.skip(!url, 'CODEGEN_APP_URL is set by e2e/react-codegen-app.sh')
  const errors = collectErrors(page)
  await page.goto(url as string)
  const counter = page.locator('.ant-card', { hasText: /计数器|Counter/ })
  await expect(counter).toContainText(/按钮已点击 0 次|Clicked 0 times/)
  await counter.locator('button').first().click()
  await expect(counter).toContainText(/按钮已点击 1 次|Clicked 1 times/)
  expect(errors).toEqual([])
})
