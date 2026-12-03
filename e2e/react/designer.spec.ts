import type { Frame, Page } from '@playwright/test'
import { expect, test } from '@playwright/test'
import { collectErrors } from '../designer'

/** Opens the React designer in Chinese and waits for the canvas to render. */
async function openDesigner(page: Page, path = '/'): Promise<Frame> {
  await page.addInitScript(() =>
    localStorage.setItem(
      'ali-lowcode-config',
      JSON.stringify({ locale: 'zh-CN' }),
    ),
  )
  await page.goto(path)
  const element = await page.waitForSelector(
    'iframe.lc-simulator-content-frame',
  )
  const frame = await element.contentFrame()
  if (!frame) throw new Error('No simulator frame')
  await frame.waitForSelector('.lce-page')
  await page.waitForFunction(
    () => window.AliLowCodeEngine?.project.currentDocument?.root,
  )
  return frame
}

test.describe('React designer', () => {
  test('loads the designer and renders the sample page', async ({ page }) => {
    const errors = collectErrors(page)
    const frame = await openDesigner(page)
    await expect(frame.locator('.lce-page button')).toHaveText('Button')
    await expect(frame.locator('.lce-page')).toContainText(
      'Hello, LowCode Engine',
    )
    const css = await page.request.get('/runtime/react/simulator.css')
    expect(css.status()).toBe(200)
    expect(errors).toEqual([])
  })

  test('loads nothing from third-party hosts', async ({ page, baseURL }) => {
    const external = new Set<string>()
    const { origin } = new URL(baseURL ?? '')
    page.on('request', (request) => {
      const url = new URL(request.url())
      if (/^https?:$/.test(url.protocol) && url.origin !== origin) {
        external.add(`${url.origin}${url.pathname}`)
      }
    })
    await openDesigner(page)
    for (const panel of ['componentsPane', 'dataSourcePane']) {
      await page.evaluate(
        (name) => window.AliLowCodeEngine.skeleton.showPanel(name),
        panel,
      )
      await page.waitForTimeout(2000)
    }
    expect([...external]).toEqual([])
  })

  test('lists the Fusion materials in the components pane', async ({
    page,
  }) => {
    await openDesigner(page)
    await page.evaluate(() =>
      window.AliLowCodeEngine.skeleton.showPanel('componentsPane'),
    )
    const snippets = page.locator('.snippet')
    await expect(snippets.first()).toBeVisible()
    expect(await snippets.count()).toBeGreaterThan(20)
  })

  test('renders an inserted component and edits it in the settings pane', async ({
    page,
  }) => {
    const frame = await openDesigner(page)
    await page.evaluate(() => {
      const doc = window.AliLowCodeEngine.project.currentDocument
      const node = doc.insertNode(doc.root, {
        componentName: 'Input',
        props: { placeholder: 'e2e input' },
      })
      node.select()
    })
    const input = frame.locator('input[placeholder="e2e input"]')
    await expect(input).toBeVisible()
    // The settings pane shows the props of the selected node
    const settings = page.locator('.lc-settings-main')
    await expect(settings).toContainText('输入框')
    await expect(settings).toContainText('placeholder')
    await page.evaluate(() => {
      const [node] =
        window.AliLowCodeEngine.project.currentDocument.selection.getNodes()
      node.setPropValue('placeholder', 'edited')
    })
    await expect(frame.locator('input[placeholder="edited"]')).toBeVisible()
  })

  test('saves the page and restores it on reload, then previews it', async ({
    page,
    context,
  }) => {
    await openDesigner(page)
    await page.evaluate(() => {
      const doc = window.AliLowCodeEngine.project.currentDocument
      doc.insertNode(doc.root, {
        componentName: 'Button',
        props: { children: 'Saved button' },
      })
    })
    await page.getByRole('button', { name: '保存到本地' }).click()
    const frame = await openDesigner(page)
    await expect(frame.getByText('Saved button')).toBeVisible()

    const [preview] = await Promise.all([
      context.waitForEvent('page'),
      page.getByRole('button', { name: '预览' }).click(),
    ])
    await expect(preview.getByText('Saved button')).toBeVisible()
    await expect(preview.getByText('Hello, LowCode Engine')).toBeVisible()
  })
})
