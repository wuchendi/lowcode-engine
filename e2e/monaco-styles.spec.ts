import { expect, test } from '@playwright/test'
import { openDesigner } from './designer'

declare global {
  interface Window {
    // Whether editor.main.css had loaded when the first editor appeared
    monacoStyled?: boolean
  }
}

test('creates the source editor after its stylesheet has loaded', async ({
  page,
}) => {
  await page.addInitScript(() => {
    const observer = new MutationObserver(() => {
      if (!document.querySelector('.monaco-editor')) return
      const link = document.querySelector<HTMLLinkElement>(
        'link[href*="editor.main.css"]',
      )
      window.monacoStyled = !!link?.sheet
      observer.disconnect()
    })
    observer.observe(document, { childList: true, subtree: true })
  })
  await openDesigner(page, 3)
  await page.evaluate(() =>
    window.AliLowCodeEngine.skeleton.showPanel('codeEditor'),
  )
  await page.waitForFunction(() => window.monacoStyled !== undefined)
  expect(await page.evaluate(() => window.monacoStyled)).toBe(true)
})
