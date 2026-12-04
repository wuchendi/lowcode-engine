import type { Page } from '@playwright/test'
import type { Runtime } from './designer'
import { collectErrors, expect, openDesigner, test } from './designer'

/** Opens the style tab of the sample button. */
async function openStyle(page: Page, runtime: Runtime) {
  await openDesigner(page, runtime)
  await page.evaluate(() =>
    window.LowCodeEngine.project.currentDocument
      .getNodeById('node_button')
      .select(),
  )
  await page
    .locator('.lc-right-area .ant-tabs-tab', { hasText: '样式' })
    .click()
}

/** The style of the sample button. */
function style(page: Page) {
  return page.evaluate(
    () =>
      window.LowCodeEngine.project.currentDocument
        .getNodeById('node_button')
        .getPropValue('style') ?? {},
  )
}

/** A labelled row of a style section. */
function row(page: Page, section: string, label: string) {
  return page
    .locator('.ext-style-section', {
      has: page.locator('.ant-collapse-header', { hasText: section }),
    })
    .locator('.row-container', {
      has: page.locator('.row-title', { hasText: label }),
    })
}

/** Types a number into an input and leaves it. */
async function typeNumber(
  page: Page,
  input: ReturnType<Page['locator']>,
  value: string,
) {
  await input.click()
  await input.fill(value)
  await page.keyboard.press('Tab')
}

test.describe('React style setter', { tag: '@react' }, () => {
  test('writes sizes, font and alignment to the style', async ({
    page,
    runtime,
  }) => {
    const errors = collectErrors(page)
    await openStyle(page, runtime)

    await typeNumber(
      page,
      row(page, '布局', '宽度').locator('input').first(),
      '120',
    )
    await typeNumber(
      page,
      row(page, '文字', '字号').locator('input').first(),
      '16',
    )
    await row(page, '文字', '对齐')
      .locator('.ant-radio-button-wrapper')
      .nth(1)
      .click()
    await typeNumber(
      page,
      row(page, '文字', '透明度').locator('.ant-input-number input'),
      '50',
    )

    await expect
      .poll(() => style(page))
      .toMatchObject({
        width: '120px',
        fontSize: '16px',
        textAlign: 'center',
        opacity: 0.5,
      })
    expect(errors).toEqual([])
  })

  test('picks and clears colors with the antd color picker', async ({
    page,
    runtime,
  }) => {
    await openStyle(page, runtime)
    const color = row(page, '文字', '文字颜色')
    await color.locator('.ant-color-picker-trigger').click()
    const hex = page.locator('.ant-color-picker-hex-input input')
    await hex.fill('ff0000')
    await hex.press('Enter')
    await expect.poll(() => style(page)).toMatchObject({ color: '#ff0000' })

    // cleared: the key leaves the style
    await page.keyboard.press('Escape')
    await color.locator('.ant-input-clear-icon').click()
    await expect.poll(async () => 'color' in (await style(page))).toBe(false)
  })

  test('edits the margin box and the background color', async ({
    page,
    runtime,
  }) => {
    await openStyle(page, runtime)
    await typeNumber(page, page.locator('.margin-top-div input'), '8')
    await row(page, '背景', '背景')
      .locator('.ant-radio-button-wrapper')
      .first()
      .click()
    const color = row(page, '背景', '背景色')
    await color.locator('.ant-color-picker-trigger').click()
    const hex = page.locator('.ant-color-picker-hex-input input')
    await hex.fill('00ff00')
    await hex.press('Enter')
    await expect
      .poll(() => style(page))
      .toMatchObject({
        marginTop: '8px',
        backgroundColor: '#00ff00',
      })
  })
})
