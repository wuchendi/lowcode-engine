import { ADDITIONS } from './codegen-app'
import { collectErrors, expect, test } from './designer'

// The generated project of the sample, served by e2e/codegen-app.sh
const url = process.env.CODEGEN_APP_URL

test('runs the generated project of the sample and its additions', async ({
  page,
  runtime,
}) => {
  test.skip(!url, 'CODEGEN_APP_URL is set by e2e/codegen-app.sh')
  const errors = collectErrors(page)
  await page.goto(url as string)
  const counter = page.locator('.ant-card', { hasText: /计数器|Counter/ })
  await expect(counter).toContainText(/按钮已点击 0 次|Clicked 0 times/)
  await counter.locator('button').first().click()
  await expect(counter).toContainText(/按钮已点击 1 次|Clicked 1 times/)
  for (const addition of ADDITIONS[runtime]) await addition.check(page, runtime)
  expect(errors).toEqual([])
})
