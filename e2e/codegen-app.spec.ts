import { collectErrors, expect, test } from './designer'

// The generated project of the sample, served by e2e/react-codegen-app.sh
const url = process.env.CODEGEN_APP_URL

test('runs the generated React project of the sample and icons', {
  tag: '@react',
}, async ({ page }) => {
  test.skip(!url, 'CODEGEN_APP_URL is set by e2e/react-codegen-app.sh')
  const errors = collectErrors(page)
  await page.goto(url as string)
  const counter = page.locator('.ant-card', { hasText: /计数器|Counter/ })
  await expect(counter).toContainText(/按钮已点击 0 次|Clicked 0 times/)
  await counter.locator('button').first().click()
  await expect(counter).toContainText(/按钮已点击 1 次|Clicked 1 times/)
  // The icons e2e/codegen.spec.ts adds to the sample
  const icon = page.locator('svg[data-icon="search"]')
  await expect(icon).toHaveCount(2)
  await expect(
    page.locator('button', { hasText: 'Button with an icon' }).locator(icon),
  ).toBeVisible()
  await expect(
    page.locator('.anticon:not(button *)').locator(icon),
  ).toBeVisible()
  expect(errors).toEqual([])
})
