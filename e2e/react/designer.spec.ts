import { expect, test } from '@playwright/test'
import { collectErrors, openReactDesigner as openDesigner } from '../designer'

test.describe('React designer', () => {
  test('loads the designer and renders the sample page', async ({ page }) => {
    const errors = collectErrors(page)
    const frame = await openDesigner(page)
    // The sample welcome page: its title, its counter state, its buttons
    await expect(frame.locator('.lce-page button')).toHaveText([
      '点我 +1',
      /重\s?置/,
    ])
    await expect(frame.locator('.lce-page')).toContainText('欢迎使用低代码引擎')
    await expect(frame.locator('.lce-page')).toContainText('按钮已点击 0 次')
    const css = await page.request.get('/runtime/react/simulator.css')
    expect(css.status()).toBe(200)
    expect(errors).toEqual([])
  })

  test('sets the style of the page', async ({ page }) => {
    await openDesigner(page)
    await page.evaluate(() =>
      window.AliLowCodeEngine.project.currentDocument.root.select(),
    )
    const tabs = page.locator('.lc-right-area .ant-tabs-tab')
    await expect(tabs).toHaveText(['属性', '样式'])
    await tabs.nth(1).click()
    await expect(page.locator('.lc-right-area')).toContainText('行内样式')
    // the inline style can be bound to a variable from its group header
    await expect(
      page.locator('.lc-right-area .lc-block-field .lc-setter-actions').first(),
    ).toBeInViewport({ ratio: 1 })
  })

  test('fits the settings pane without a horizontal scrollbar', async ({
    page,
  }) => {
    await openDesigner(page)
    await page.evaluate(() =>
      window.AliLowCodeEngine.project.currentDocument
        .getNodeById('node_button')
        .select(),
    )
    const tabs = page.locator('.lc-right-area .ant-tabs-tab')
    for (let i = 0; i < 4; i++) {
      await tabs.nth(i).click()
      await page.waitForTimeout(300)
      // Any scroll container of the pane wider than its box
      const overflow = await page.locator('.lc-right-area').evaluate((area) =>
        [area, ...area.querySelectorAll('*')]
          .filter((el) => {
            const { overflowX } = getComputedStyle(el)
            return (
              el.getBoundingClientRect().width > 0 &&
              (overflowX === 'auto' || overflowX === 'scroll')
            )
          })
          .map((el) => el.scrollWidth - el.clientWidth)
          .reduce((max, value) => Math.max(max, value), 0),
      )
      expect(overflow, await tabs.nth(i).innerText()).toBeLessThanOrEqual(0)
    }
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

  test('scrolls the components pane', async ({ page }) => {
    await openDesigner(page)
    await page.evaluate(() =>
      window.AliLowCodeEngine.skeleton.showPanel('componentsPane'),
    )
    const pane = page.locator('.lowcode-component-panel')
    const last = pane.locator('.snippet').last()
    await expect(last).toBeAttached()
    await expect(last).not.toBeInViewport()
    await pane.locator('.snippet').first().hover()
    await page.mouse.wheel(0, 20000)
    await expect(last).toBeInViewport()

    // the search results scroll too
    await pane.getByPlaceholder('搜索组件').fill('a')
    const found = pane.locator('.snippet').last()
    await expect(found).not.toBeInViewport()
    await pane.locator('.snippet').first().hover()
    await page.mouse.wheel(0, 20000)
    await expect(found).toBeInViewport()
  })

  test('lists the antd materials in the components pane', async ({ page }) => {
    await openDesigner(page)
    await page.evaluate(() =>
      window.AliLowCodeEngine.skeleton.showPanel('componentsPane'),
    )
    const snippets = page.locator('.snippet')
    await expect(snippets.first()).toBeVisible()
    expect(await snippets.count()).toBeGreaterThan(80)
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
    // The sample page runs its React code: the counter's state and methods
    await preview.getByRole('button', { name: '点我 +1' }).click()
    await expect(preview.getByText('按钮已点击 1 次')).toBeVisible()
  })
})
