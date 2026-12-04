import { expect, test } from '@playwright/test'
import { openDesigner } from './designer'

declare global {
  interface Window {
    // Whether Monaco's styles applied when the first editor appeared
    monacoStyled?: boolean
  }
}

test('creates the source editor after its styles have loaded', async ({
  page,
}) => {
  await page.addInitScript(() => {
    const observer = new MutationObserver(() => {
      const editor = document.querySelector('.monaco-editor')
      if (!editor) return
      // A custom property only Monaco's stylesheet sets
      window.monacoStyled = !!getComputedStyle(editor)
        .getPropertyValue('--monaco-monospace-font')
        .trim()
      observer.disconnect()
    })
    observer.observe(document, { childList: true, subtree: true })
  })
  await openDesigner(page, 3)
  await page.evaluate(() =>
    window.LowCodeEngine.skeleton.showPanel('codeEditor'),
  )
  await page.waitForFunction(() => window.monacoStyled !== undefined)
  expect(await page.evaluate(() => window.monacoStyled)).toBe(true)
})
