import type { Frame, Page } from '@playwright/test'
import { expect, test } from '@playwright/test'
import { collectErrors, openDesigner } from './designer'

const MARK = 'Vue 3 page button'

/** Clicks a runtime of the top bar switch and waits for the canvas. */
async function switchTo(page: Page, label: string, pageSelector: string) {
  await Promise.all([
    page.waitForURL(/runtime=/),
    page
      .locator('.lowcode-runtime-switch')
      .getByText(label, { exact: true })
      .click(),
  ])
  const element = await page.waitForSelector(
    'iframe.lc-simulator-content-frame',
  )
  const frame = (await element.contentFrame()) as Frame
  await frame.waitForSelector(pageSelector)
  return frame
}

test('switches between the runtimes, each with its own project', async ({
  page,
}) => {
  const errors = collectErrors(page)
  const vue = await openDesigner(page, 3)
  await page.evaluate((text) => {
    const doc = window.AliLowCodeEngine.project.currentDocument
    doc.insertNode(doc.root, { componentName: 'VanButton', props: { text } })
  }, MARK)
  await expect(vue.locator('.lc-page')).toContainText(MARK)

  // The switch saves the Vue 3 project
  const react = await switchTo(page, 'React', '.lce-page')
  expect(new URL(page.url()).searchParams.get('runtime')).toBe('react')
  await expect(react.locator('.lce-page')).not.toContainText(MARK)
  expect(
    await react.evaluate(
      () => typeof (window as never as { Vue?: unknown }).Vue,
    ),
  ).toBe('undefined')

  const vue2 = await switchTo(page, 'Vue 2.7', '.lc-page')
  expect(await vue2.evaluate(() => window.Vue?.version)).toMatch(/^2\./)

  const back = await switchTo(page, 'Vue 3', '.lc-page')
  await expect(back.locator('.lc-page')).toContainText(MARK)
  expect(errors).toEqual([])
})
